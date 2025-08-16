import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
  FlatList,
  Image,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Audio } from 'expo-av';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  interpolate,
} from 'react-native-reanimated';

import { Colors } from '@/shared/constants/Colors';
import { useTheme } from '@/shared/contexts/ThemeContext';
import { useAuth } from '@/shared/contexts/AuthContext';
import { Message, SendMessageRequest } from '@/shared/types';
import { supabaseCommunityService } from '@/shared/services/supabase-community.service';
import MessageDetailModal from './MessageDetailModal';

// Message cache to avoid reloading recently viewed conversations
const messageCache = new Map<string, { messages: Message[], timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Clean up old cache entries
const cleanupCache = () => {
  const now = Date.now();
  for (const [key, value] of messageCache.entries()) {
    if (now - value.timestamp > CACHE_DURATION) {
      messageCache.delete(key);
    }
  }
};

// Clean up cache every 10 minutes
setInterval(cleanupCache, 10 * 60 * 1000);

interface EnhancedChatScreenProps {
  conversationId: string;
  participantName: string;
  onClose: () => void;
  isGroup?: boolean;
  memberCount?: number;
}

const { width: screenWidth } = Dimensions.get('window');

export default function EnhancedChatScreen({ 
  conversationId, 
  participantName, 
  onClose,
  isGroup = false,
  memberCount
}: EnhancedChatScreenProps) {
  console.log('💬 EnhancedChatScreen opened with:', { conversationId, participantName });
  
  const { isDark } = useTheme();
  const colors = Colors[isDark ? 'dark' : 'light'];
  const { user } = useAuth();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialLoading, setIsInitialLoading] = useState(true); // New state for initial loading
  const [isSending, setIsSending] = useState(false);
  const [showMediaOptions, setShowMediaOptions] = useState(false);
  const [replyToMessage, setReplyToMessage] = useState<Message | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showMessageDetail, setShowMessageDetail] = useState(false);
  const [participantOnlineStatus, setParticipantOnlineStatus] = useState<'online' | 'offline' | 'last-seen'>('offline');
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  
  // Voice recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const recordingTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Animation values for skeleton loading
  const skeletonOpacity = useSharedValue(0.3);

  // Start skeleton animation
  useEffect(() => {
    if (isInitialLoading) {
      skeletonOpacity.value = withRepeat(
        withTiming(0.7, { duration: 1000 }),
        -1,
        true
      );
    } else {
      skeletonOpacity.value = withTiming(0.3, { duration: 300 });
    }
  }, [isInitialLoading]);

  const animatedSkeletonStyle = useAnimatedStyle(() => {
    return {
      opacity: skeletonOpacity.value,
    };
  });

  // Check cache first and load messages
  useEffect(() => {
    const loadInitialData = async () => {
      // Check cache first
      const cached = messageCache.get(conversationId);
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        console.log('📦 Loading messages from cache');
        setMessages(cached.messages);
        setIsLoading(false);
        setIsInitialLoading(false);
        setTimeout(() => scrollToBottom(false), 200);
      } else {
        // Clear old cache entry
        if (cached) {
          messageCache.delete(conversationId);
        }
        await loadMessages();
      }
    };

    // Run critical operations first
    loadInitialData();
    getCurrentDatabaseUserId();
    
    // Run non-critical operations in parallel
    Promise.all([
      setupAudio(),
      !isGroup ? checkParticipantOnlineStatus() : Promise.resolve(),
      supabaseCommunityService.setUserOnline()
    ]).catch(error => {
      console.error('Error in parallel operations:', error);
    });
    
    // Update activity periodically
    const activityInterval = setInterval(() => {
      supabaseCommunityService.updateUserActivity();
    }, 15000); // Update every 15 seconds
    
    // Check participant status periodically (only for 1-on-1 conversations)
    const statusInterval = setInterval(() => {
      if (!isGroup) {
        checkParticipantOnlineStatus();
      }
    }, 5000); // Check every 5 seconds for faster updates
    
    // Subscribe to real-time online status changes
    const subscription = supabaseCommunityService.getSupabaseClient()
      .channel('online_status_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'online_status',
        },
        (payload) => {
          console.log('🔄 Online status change detected:', payload);
          // Refresh participant status when online status changes (only for 1-on-1 conversations)
          if (!isGroup) {
            checkParticipantOnlineStatus();
          }
        }
      )
      .subscribe();
    
    return () => {
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }
      clearInterval(activityInterval);
      clearInterval(statusInterval);
      
      // Unsubscribe from real-time updates
      subscription.unsubscribe();
      
      // Set user as offline when leaving chat
      supabaseCommunityService.setUserOffline();
    };
  }, []);

  // Reload messages when currentUserId is available to properly set reply sender names
  useEffect(() => {
    if (currentUserId && messages.length > 0) {
      loadMessages();
    }
  }, [currentUserId, conversationId]);

  const getCurrentDatabaseUserId = async () => {
    try {
      const userId = await supabaseCommunityService.getCurrentDatabaseUserId();
      setCurrentUserId(userId);
      console.log('✅ Current database user ID:', userId);
    } catch (error) {
      console.error('Error getting current database user ID:', error);
    }
  };

  const checkParticipantOnlineStatus = async () => {
    try {
      const response = await supabaseCommunityService.getConversationParticipantStatus(conversationId);
      if (response.success && response.data && response.data.length > 0) {
        const participant = response.data[0]; // Get the first (and only) other participant
        
        console.log('🔍 Checking participant status:', {
          participant_id: participant.participant_id,
          is_online: participant.is_online,
          last_activity: participant.last_activity,
          last_seen: participant.last_seen
        });
        
        if (participant.is_online) {
          setParticipantOnlineStatus('online');
        } else {
          // Check if they were active recently (within 2 minutes for faster updates)
          const lastActivity = new Date(participant.last_activity);
          const now = new Date();
          const timeDiff = now.getTime() - lastActivity.getTime();
          const twoMinutes = 2 * 60 * 1000; // 2 minutes in milliseconds
          
          if (timeDiff < twoMinutes) {
            setParticipantOnlineStatus('online');
          } else {
            setParticipantOnlineStatus('last-seen');
          }
        }
      } else {
        setParticipantOnlineStatus('offline');
      }
    } catch (error) {
      console.error('Error checking participant online status:', error);
      setParticipantOnlineStatus('offline');
    }
  };

  const setupAudio = async () => {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
    } catch (error) {
      console.error('Error setting up audio:', error);
    }
  };

  const loadMessages = async () => {
    try {
      setIsLoading(true);
      const response = await supabaseCommunityService.getMessages(conversationId);
      if (response.success && response.data) {
        // Process messages to add reply information
        const processedMessages = response.data.map(message => {
          // If the message has a replyToMessageId, we need to find the original message
          if (message.replyToMessageId) {
            console.log('🔍 Processing reply message:', message.id, 'replying to:', message.replyToMessageId);
            const originalMessage = response.data!.find(m => m.id === message.replyToMessageId);
            if (originalMessage) {
              console.log('✅ Found original message:', originalMessage.content);
              return {
                ...message,
                replyToMessage: {
                  id: originalMessage.id,
                  content: originalMessage.content,
                  senderName: originalMessage.senderId === currentUserId ? 'You' : participantName,
                  messageType: originalMessage.messageType,
                }
              };
            } else {
              console.log('❌ Original message not found for reply:', message.replyToMessageId);
            }
          }
          return message;
        });
        
        setMessages(processedMessages);
        
        // Cache the messages
        messageCache.set(conversationId, {
          messages: processedMessages,
          timestamp: Date.now()
        });
        
        setTimeout(() => scrollToBottom(false), 200);
        
        // Mark messages as read and update delivery status (only if there are messages from others)
        const messagesFromOthers = processedMessages.filter(msg => msg.senderId !== currentUserId);
        if (messagesFromOthers.length > 0) {
          console.log('📖 Found messages from others, marking as read');
          markMessagesAsRead(processedMessages);
          updateDeliveryStatus(processedMessages);
        } else {
          console.log('📖 No messages from others, skipping mark as read');
        }
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setIsLoading(false);
      setIsInitialLoading(false);
    }
  };

  const updateDeliveryStatus = async (messages: Message[]) => {
    try {
      // Update delivery status to "delivered" for messages sent by others that are still "sent"
      const messagesToUpdate = messages.filter(
        message => message.senderId !== currentUserId && 
                   message.deliveryStatus === 'sent'
      );
      
      for (const message of messagesToUpdate) {
        const response = await supabaseCommunityService.updateMessageDeliveryStatus(message.id, 'delivered');
        
        if (response.success) {
          // Update local state for this specific message
          setMessages(prev => prev.map(msg => {
            if (msg.id === message.id) {
              return {
                ...msg,
                deliveryStatus: 'delivered',
              };
            }
            return msg;
          }));
        }
      }
    } catch (error) {
      console.error('Error updating delivery status:', error);
    }
  };

  const markMessagesAsRead = async (messages: Message[]) => {
    try {
      // Only mark messages as read if we have a valid currentUserId
      if (!currentUserId) {
        console.log('⚠️ No currentUserId available, skipping mark as read');
        return;
      }

      // Get unread messages that were sent by others (not by current user)
      const unreadMessages = messages.filter(
        message => 
          !message.isRead && 
          message.senderId !== currentUserId &&
          message.deliveryStatus !== 'read'
      );
      
      if (unreadMessages.length > 0) {
        console.log('📖 Marking messages as read:', unreadMessages.length, 'for user:', currentUserId);
        
        // Call the database service to mark messages as read
        for (const message of unreadMessages) {
          console.log('📖 Marking message as read:', message.id, 'from sender:', message.senderId);
          const response = await supabaseCommunityService.markMessageAsRead(message.id);
          
                     if (response.success) {
             // Update local state for this specific message
             setMessages(prev => prev.map(msg => {
               if (msg.id === message.id) {
                 console.log('🔄 Updating message status to read:', msg.id);
                 return {
                   ...msg,
                   isRead: true,
                   deliveryStatus: 'read',
                 };
               }
               return msg;
             }));
             
             // Force a re-render by updating the state again after a short delay
             setTimeout(() => {
               setMessages(current => [...current]);
             }, 100);
           } else {
             console.error('Failed to mark message as read in database:', message.id);
           }
        }
      } else {
        console.log('📖 No messages to mark as read');
      }
    } catch (error) {
      console.error('Error marking messages as read:', error);
    }
  };

  const scrollToBottom = (animated = false) => {
    scrollViewRef.current?.scrollToEnd({ animated });
  };

  const scrollToBottomSmooth = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const isNearBottom = contentOffset.y + layoutMeasurement.height >= contentSize.height - 100;
    setShowScrollToBottom(!isNearBottom);
  };

  const sendMessage = async (messageData: Partial<SendMessageRequest>) => {
    if (isSending) return;
    
    try {
      setIsSending(true);
      
      const fullMessageData: SendMessageRequest = {
        conversationId,
        content: messageData.content || '',
        messageType: messageData.messageType || 'text',
        ...messageData,
        replyToMessageId: replyToMessage?.id,
      };

      console.log('📤 Sending message with reply data:', {
        content: fullMessageData.content,
        replyToMessageId: fullMessageData.replyToMessageId,
        replyToMessage: replyToMessage ? {
          id: replyToMessage.id,
          content: replyToMessage.content,
          senderId: replyToMessage.senderId,
        } : null
      });

      const response = await supabaseCommunityService.sendMessage(fullMessageData);
      
      if (response.success && response.data) {
        // Create the new message with reply information
        const newMessage: Message = {
          ...response.data,
          replyToMessage: replyToMessage ? {
            id: replyToMessage.id,
            content: replyToMessage.content,
            senderName: replyToMessage.senderId === currentUserId ? 'You' : participantName,
            messageType: replyToMessage.messageType,
          } : undefined,
        };
        
        setMessages(prev => [...prev, newMessage]);
        setInputText('');
        setReplyToMessage(null);
        setTimeout(() => scrollToBottomSmooth(), 100);
      } else {
        Alert.alert('Error', 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      Alert.alert('Error', 'Failed to send message');
    } finally {
      setIsSending(false);
    }
  };

  const handleSendText = () => {
    if (inputText.trim()) {
      sendMessage({ content: inputText.trim() });
    }
  };

  const handleImagePicker = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        // In a real app, you'd upload to your storage service first
        sendMessage({
          content: 'Image',
          messageType: 'image',
          mediaUrl: asset.uri,
          mediaSize: asset.fileSize,
        });
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
    setShowMediaOptions(false);
  };

  const handleDocumentPicker = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        sendMessage({
          content: asset.name,
          messageType: 'file',
          mediaUrl: asset.uri,
          mediaFileName: asset.name,
          mediaSize: asset.size,
          mediaMimeType: asset.mimeType,
        });
      }
    } catch (error) {
      console.error('Error picking document:', error);
      Alert.alert('Error', 'Failed to pick document');
    }
    setShowMediaOptions(false);
  };

  const startRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Please grant microphone permission to record voice messages');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(recording);
      setIsRecording(true);
      setRecordingDuration(0);

      // Start timer
      recordingTimer.current = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert('Error', 'Failed to start recording');
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    try {
      setIsRecording(false);
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      
      if (uri && recordingDuration > 0) {
        sendMessage({
          content: `Voice message (${formatDuration(recordingDuration)})`,
          messageType: 'voice',
          mediaUrl: uri,
          mediaDuration: recordingDuration,
        });
      }

      setRecording(null);
      setRecordingDuration(0);
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert('Error', 'Failed to stop recording');
    }
  };

  const cancelRecording = async () => {
    if (!recording) return;

    try {
      setIsRecording(false);
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }

      await recording.stopAndUnloadAsync();
      setRecording(null);
      setRecordingDuration(0);
    } catch (error) {
      console.error('Failed to cancel recording:', error);
    }
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderMessage = (message: Message, index: number) => {
    // Check if this message was sent by the current user using the database user ID
    const isOwnMessage = message.senderId === currentUserId;
    
    // Debug logging to see what's happening
    console.log('🔍 Message debug:', {
      messageId: message.id,
      senderId: message.senderId,
      currentDatabaseUserId: currentUserId,
      clerkUserId: user?.id,
      isOwnMessage,
      content: message.content
    });
    
    return (
      <View
        key={message.id}
        style={[styles.messageContainer, isOwnMessage && styles.ownMessageContainer]}
      >
                 {message.replyToMessage && (
           <View style={[styles.replyPreview, { backgroundColor: colors.border }]}>
             <View style={styles.replyHeader}>
               <Ionicons name="arrow-undo" size={12} color={colors.primary} />
               <Text style={[styles.replyAuthor, { color: colors.primary }]}>
                 {message.replyToMessage.senderName}
               </Text>
             </View>
             <Text style={[styles.replyContent, { color: colors.secondaryText }]} numberOfLines={1}>
               {message.replyToMessage.content}
             </Text>
           </View>
         )}
        
        <TouchableOpacity
          onPress={() => {
            setSelectedMessage(message);
            setShowMessageDetail(true);
          }}
          onLongPress={() => setReplyToMessage(message)}
          style={[
            styles.messageBubble,
            {
              backgroundColor: isOwnMessage ? colors.primary : colors.card,
            },
            isOwnMessage && styles.ownMessageBubble,
          ]}
        >
          {renderMessageContent(message, isOwnMessage)}
        </TouchableOpacity>
        
        {/* Sender name below the message */}
        <Text style={[
          styles.senderName, 
          { color: colors.secondaryText },
          isOwnMessage && styles.ownSenderName
        ]}>
          {isOwnMessage ? 'You' : participantName}
        </Text>
        
                 <View style={[
           styles.messageTimeContainer,
           isOwnMessage && styles.ownMessageTimeContainer
         ]}>
           <Text style={[
             styles.messageTime, 
             { color: colors.secondaryText },
             isOwnMessage && styles.ownMessageTime
           ]}>
             {new Date(message.createdAt).toLocaleTimeString([], { 
               hour: '2-digit', 
               minute: '2-digit' 
             })}
           </Text>
           
                       {/* Message Status Indicators */}
                         {isOwnMessage && (() => {
               const isRead = message.deliveryStatus === 'read';
               const isDelivered = message.deliveryStatus === 'delivered';
               const checkmarkColor = isRead ? colors.primary : colors.secondaryText;
               
               console.log('🔍 Message status debug:', {
                 messageId: message.id,
                 deliveryStatus: message.deliveryStatus,
                 isRead: message.isRead,
                 content: message.content,
                 checkmarkColor: checkmarkColor,
                 colorsPrimary: colors.primary,
                 colorsSecondary: colors.secondaryText
               });
               
                               return (
                  <View style={styles.statusIndicators}>
                    {isRead ? (
                      <View style={[styles.checkmarkContainer, { backgroundColor: checkmarkColor }]}>
                        <Ionicons name="checkmark-done" size={12} color="#FFFFFF" />
                      </View>
                    ) : isDelivered ? (
                      <Ionicons name="checkmark-done" size={14} color={colors.secondaryText} />
                    ) : (
                      <Ionicons name="checkmark" size={14} color={colors.secondaryText} />
                    )}
                  </View>
                );
             })()}
         </View>
      </View>
    );
  };

  const renderSkeletonMessage = (isOwn: boolean) => (
    <View
      style={[styles.messageContainer, isOwn && styles.ownMessageContainer]}
    >
      <View
        style={[
          styles.messageBubble,
          {
            backgroundColor: isOwn ? colors.primary : colors.card,
            borderColor: colors.border,
            borderWidth: 1,
          },
          isOwn && styles.ownMessageBubble,
        ]}
      >
        {/* Single skeleton text line that looks like a short message */}
        <Animated.View style={[styles.skeletonText, { backgroundColor: colors.border + '40', width: '40%' }, animatedSkeletonStyle]} />
      </View>
      
      {/* Skeleton sender name */}
      <Text style={[styles.senderName, { color: colors.secondaryText }, isOwn && styles.ownSenderName]}>
        {isOwn ? 'You' : participantName}
      </Text>
      
      {/* Skeleton time and status */}
      <View style={[styles.messageTimeContainer, isOwn && styles.ownMessageTimeContainer]}>
        <Animated.View style={[styles.skeletonTime, { backgroundColor: colors.border + '40' }, animatedSkeletonStyle]} />
        {isOwn && (
          <Animated.View style={[styles.skeletonStatus, { backgroundColor: colors.border + '40' }, animatedSkeletonStyle]} />
        )}
      </View>
    </View>
  );

  const renderSkeletonLoading = () => (
    <View style={styles.messagesContent}>
      {/* Render skeleton messages in a realistic conversation pattern */}
      {renderSkeletonMessage(false)}
      {renderSkeletonMessage(true)}
      {renderSkeletonMessage(false)}
      {renderSkeletonMessage(true)}
      {renderSkeletonMessage(false)}
    </View>
  );

  const renderMessageContent = (message: Message, isOwnMessage: boolean) => {
    const textColor = isOwnMessage ? '#FFFFFF' : colors.text;
    
    switch (message.messageType) {
      case 'image':
        return (
          <View>
            {message.mediaUrl && (
              <Image 
                source={{ uri: message.mediaUrl }} 
                style={styles.messageImage}
                resizeMode="cover"
              />
            )}
            {message.mediaCaption && (
              <Text style={[styles.messageText, { color: textColor }]}>
                {message.mediaCaption}
              </Text>
            )}
          </View>
        );
        
      case 'voice':
        return (
          <View style={styles.voiceMessage}>
            <TouchableOpacity style={styles.playButton}>
              <Ionicons name="play" size={16} color={textColor} />
            </TouchableOpacity>
            <View style={[styles.voiceWaveform, { backgroundColor: textColor + '30' }]} />
            <Text style={[styles.voiceDuration, { color: textColor }]}>
              {formatDuration(message.mediaDuration || 0)}
            </Text>
          </View>
        );
        
      case 'file':
        return (
          <View style={styles.fileMessage}>
            <Ionicons name="document" size={24} color={textColor} />
            <View style={styles.fileInfo}>
              <Text style={[styles.fileName, { color: textColor }]} numberOfLines={1}>
                {message.mediaFileName || 'File'}
              </Text>
              <Text style={[styles.fileSize, { color: textColor + 'AA' }]}>
                {message.mediaSize ? `${(message.mediaSize / 1024).toFixed(1)} KB` : ''}
              </Text>
            </View>
          </View>
        );
        
      default:
        return (
          <Text style={[styles.messageText, { color: textColor }]}>
            {message.content}
          </Text>
        );
    }
  };

  const renderInput = () => {
    if (isRecording) {
      return (
        <View 
          style={[styles.recordingContainer, { backgroundColor: colors.card }]}
        >
          <TouchableOpacity onPress={cancelRecording} style={styles.cancelButton}>
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
          
          <View style={styles.recordingInfo}>
            <View style={[styles.recordingDot, { backgroundColor: colors.primary }]} />
            <Text style={[styles.recordingText, { color: colors.text }]}>
              Recording... {formatDuration(recordingDuration)}
            </Text>
          </View>
          
          <TouchableOpacity onPress={stopRecording} style={[styles.sendButton, { backgroundColor: colors.primary }]}>
            <Ionicons name="send" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
                 {replyToMessage && (
           <View style={[styles.replyContainer, { backgroundColor: colors.background }]}>
             <View style={styles.replyInfo}>
               <View style={styles.replyLabelRow}>
                 <Ionicons name="arrow-undo" size={14} color={colors.primary} />
                 <Text style={[styles.replyLabel, { color: colors.primary }]}>
                   Replying to {replyToMessage.senderId === currentUserId ? 'yourself' : participantName}
                 </Text>
               </View>
               <Text style={[styles.replyText, { color: colors.secondaryText }]} numberOfLines={1}>
                 {replyToMessage.content}
               </Text>
             </View>
             <TouchableOpacity onPress={() => setReplyToMessage(null)}>
               <Ionicons name="close" size={20} color={colors.secondaryText} />
             </TouchableOpacity>
           </View>
         )}
        
        <View style={styles.inputRow}>
          <TouchableOpacity 
            onPress={() => setShowMediaOptions(true)}
            style={styles.attachButton}
          >
            <Ionicons name="add" size={24} color={colors.primary} />
          </TouchableOpacity>
          
          <TextInput
            style={[styles.textInput, { backgroundColor: colors.background, color: colors.text }]}
            placeholder="Type a message..."
            placeholderTextColor={colors.secondaryText}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={1000}
          />
          
          {inputText.trim() ? (
            <TouchableOpacity 
              onPress={handleSendText}
              style={[styles.sendButton, { backgroundColor: colors.primary }]}
              disabled={isSending}
            >
              <Ionicons name="send" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              onPress={startRecording}
              style={[styles.voiceButton, { backgroundColor: colors.primary }]}
            >
              <Ionicons name="mic" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        
                 <View style={styles.headerInfo}>
           <Text style={[styles.participantName, { color: colors.text }]}>
             {participantName}
           </Text>
           {!isGroup && (
             <Text style={[
               styles.onlineStatus, 
               { 
                 color: participantOnlineStatus === 'online' 
                   ? colors.success 
                   : participantOnlineStatus === 'last-seen' 
                     ? colors.secondaryText 
                     : colors.error 
               }
             ]}>
               {participantOnlineStatus === 'online' 
                 ? 'Online' 
                 : participantOnlineStatus === 'last-seen' 
                   ? 'Last seen recently' 
                   : 'Offline'
               }
             </Text>
           )}
           {isGroup && memberCount && (
             <Text style={[styles.onlineStatus, { color: colors.secondaryText }]}>
               {memberCount} member{memberCount !== 1 ? 's' : ''}
             </Text>
           )}
        </View>
        
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-vertical" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {isInitialLoading ? (
          renderSkeletonLoading()
        ) : (
          messages.map((message, index) => renderMessage(message, index))
        )}
      </ScrollView>

      {/* Scroll to Bottom Button */}
      {showScrollToBottom && !isInitialLoading && (
        <TouchableOpacity
          style={[styles.scrollToBottomButton, { backgroundColor: colors.primary }]}
          onPress={scrollToBottomSmooth}
        >
          <Ionicons name="chevron-down" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      )}

      {/* Input */}
      {renderInput()}

      {/* Media Options Modal */}
      <Modal
        visible={showMediaOptions}
        transparent
        animationType="fade"
        onRequestClose={() => setShowMediaOptions(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowMediaOptions(false)}
        >
          <View style={[styles.mediaOptionsContainer, { backgroundColor: colors.card }]}>
            <TouchableOpacity style={styles.mediaOption} onPress={handleImagePicker}>
              <Ionicons name="image" size={24} color={colors.primary} />
              <Text style={[styles.mediaOptionText, { color: colors.text }]}>Photo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.mediaOption} onPress={handleDocumentPicker}>
              <Ionicons name="document" size={24} color={colors.primary} />
              <Text style={[styles.mediaOptionText, { color: colors.text }]}>Document</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Message Detail Modal */}
      <MessageDetailModal
        visible={showMessageDetail}
        message={selectedMessage}
        participantName={participantName}
        onClose={() => {
          setShowMessageDetail(false);
          setSelectedMessage(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  participantName: {
    fontSize: 16,
    fontWeight: '600',
  },
  onlineStatus: {
    fontSize: 12,
    marginTop: 2,
  },
  moreButton: {
    padding: 4,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
  },
  messageContainer: {
    marginBottom: 20,
    alignItems: 'flex-start',
    paddingHorizontal: 4,
  },
  ownMessageContainer: {
    alignItems: 'flex-end',
  },
  replyPreview: {
    padding: 8,
    borderRadius: 8,
    marginBottom: 4,
    maxWidth: '75%',
  },
  replyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  replyAuthor: {
    fontSize: 12,
    fontWeight: '600',
  },
  replyContent: {
    fontSize: 12,
    marginTop: 2,
  },
  messageBubble: {
    maxWidth: '75%',
    minWidth: 60,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    marginBottom: 4,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  ownMessageBubble: {
    borderBottomRightRadius: 6,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
    marginLeft: 4,
  },
  ownSenderName: {
    marginLeft: 0,
    marginRight: 4,
    textAlign: 'right',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  messageImage: {
    width: screenWidth * 0.6,
    height: screenWidth * 0.45,
    borderRadius: 8,
    marginBottom: 4,
  },
  voiceMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 150,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  voiceWaveform: {
    flex: 1,
    height: 20,
    borderRadius: 10,
    marginRight: 8,
  },
  voiceDuration: {
    fontSize: 12,
  },
  fileMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 150,
  },
  fileInfo: {
    marginLeft: 8,
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '500',
  },
  fileSize: {
    fontSize: 12,
    marginTop: 2,
  },
  messageTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ownMessageTimeContainer: {
    justifyContent: 'flex-end',
  },
  messageTime: {
    fontSize: 10,
    marginLeft: 4,
  },
  ownMessageTime: {
    marginLeft: 0,
    marginRight: 4,
    textAlign: 'right',
  },
  statusIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkmarkContainer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  replyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  replyInfo: {
    flex: 1,
  },
  replyLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  replyLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  replyText: {
    fontSize: 12,
    marginTop: 2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  attachButton: {
    padding: 8,
  },
  textInput: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    maxHeight: 100,
    fontSize: 14,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  cancelButton: {
    marginRight: 12,
  },
  recordingInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  recordingText: {
    fontSize: 14,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  mediaOptionsContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
  },
  mediaOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  mediaOptionText: {
    fontSize: 16,
    marginLeft: 16,
  },
  skeletonText: {
    height: 22,
    borderRadius: 4,
    marginBottom: 0,
    minHeight: 22,
  },
  skeletonTime: {
    height: 10,
    borderRadius: 5,
    width: 40,
    marginBottom: 4,
  },
  skeletonStatus: {
    height: 10,
    borderRadius: 5,
    width: 12,
    marginLeft: 4,
  },
  scrollToBottomButton: {
    position: 'absolute',
    bottom: 80, // Adjust as needed
    right: 20, // Adjust as needed
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});