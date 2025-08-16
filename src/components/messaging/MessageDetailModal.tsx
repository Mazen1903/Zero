import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  runOnJS,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';

import { Colors } from '@/shared/constants/Colors';
import { useTheme } from '@/shared/contexts/ThemeContext';
import { Message } from '@/shared/types';

const { width: screenWidth } = Dimensions.get('window');

interface MessageDetailModalProps {
  visible: boolean;
  message: Message | null;
  participantName: string;
  onClose: () => void;
}

export default function MessageDetailModal({ 
  visible, 
  message, 
  participantName, 
  onClose 
}: MessageDetailModalProps) {
  const { isDark } = useTheme();
  const colors = Colors[isDark ? 'dark' : 'light'];
  
  const translateX = useSharedValue(screenWidth);

  React.useEffect(() => {
    if (visible) {
      translateX.value = withTiming(0, { duration: 300 });
    } else {
      translateX.value = withTiming(screenWidth, { duration: 300 });
    }
  }, [visible]);

  // Handle close separately to avoid callback issues
  const handleClose = () => {
    translateX.value = withTiming(screenWidth, { duration: 300 }, () => {
      runOnJS(onClose)();
    });
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString([], {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getMessageTypeIcon = (type: string) => {
    switch (type) {
      case 'image':
        return 'image';
      case 'voice':
        return 'mic';
      case 'file':
        return 'document';
      case 'video':
        return 'videocam';
      default:
        return 'chatbubble';
    }
  };

  const getMessageTypeLabel = (type: string) => {
    switch (type) {
      case 'image':
        return 'Photo';
      case 'voice':
        return 'Voice Message';
      case 'file':
        return 'Document';
      case 'video':
        return 'Video';
      default:
        return 'Text Message';
    }
  };

  const getDeliveryStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return 'checkmark';
      case 'delivered':
        return 'checkmark-done';
      case 'read':
        return 'checkmark-done';
      default:
        return 'time';
    }
  };

  const getDeliveryStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return colors.secondaryText;
      case 'delivered':
        return colors.secondaryText;
      case 'read':
        return colors.primary;
      default:
        return colors.secondaryText;
    }
  };

  if (!message) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <StatusBar backgroundColor={colors.background} barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Backdrop */}
      <TouchableOpacity
        style={[styles.backdrop, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
        activeOpacity={1}
        onPress={handleClose}
      />

      {/* Slide-in content */}
      <Animated.View 
        style={[
          styles.container, 
          { backgroundColor: colors.background },
          animatedStyle
        ]}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <TouchableOpacity 
            onPress={handleClose}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          
          <View style={styles.headerInfo}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Message Info
            </Text>
            <Text style={[styles.headerSubtitle, { color: colors.secondaryText }]}>
              {getMessageTypeLabel(message.messageType)}
            </Text>
          </View>
        </View>

        {/* Content */}
        <ScrollView 
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Message Preview */}
          <View style={[styles.messagePreview, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.previewHeader}>
              <Ionicons 
                name={getMessageTypeIcon(message.messageType)} 
                size={20} 
                color={colors.primary} 
              />
              <Text style={[styles.previewType, { color: colors.text }]}>
                {getMessageTypeLabel(message.messageType)}
              </Text>
            </View>
            
            <View style={styles.previewContent}>
              {message.messageType === 'image' && message.mediaUrl && (
                <View style={styles.imagePreview}>
                  <Ionicons name="image" size={48} color={colors.secondaryText} />
                  <Text style={[styles.imageText, { color: colors.secondaryText }]}>
                    Photo
                  </Text>
                </View>
              )}
              
              {message.messageType === 'voice' && (
                <View style={styles.voicePreview}>
                  <Ionicons name="mic" size={24} color={colors.primary} />
                  <Text style={[styles.voiceText, { color: colors.text }]}>
                    Voice message ({message.mediaDuration || 0}s)
                  </Text>
                </View>
              )}
              
              {message.messageType === 'file' && (
                <View style={styles.filePreview}>
                  <Ionicons name="document" size={24} color={colors.primary} />
                  <Text style={[styles.fileText, { color: colors.text }]}>
                    {message.mediaFileName || 'Document'}
                  </Text>
                  {message.mediaSize && (
                    <Text style={[styles.fileSize, { color: colors.secondaryText }]}>
                      {(message.mediaSize / 1024).toFixed(1)} KB
                    </Text>
                  )}
                </View>
              )}
              
              {message.messageType === 'text' && (
                <Text style={[styles.textPreview, { color: colors.text }]} numberOfLines={3}>
                  {message.content}
                </Text>
              )}
            </View>
          </View>

          {/* Message Details */}
          <View style={styles.detailsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Message Details
            </Text>
            
            <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
              <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                From
              </Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>
                {participantName}
              </Text>
            </View>
            
            <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
              <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                Date
              </Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>
                {formatDate(message.createdAt)}
              </Text>
            </View>
            
            <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
              <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                Time
              </Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>
                {formatTime(message.createdAt)}
              </Text>
            </View>
            
            <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
              <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                Status
              </Text>
              <View style={styles.statusContainer}>
                <Ionicons 
                  name={getDeliveryStatusIcon(message.deliveryStatus || 'sent')} 
                  size={16} 
                  color={getDeliveryStatusColor(message.deliveryStatus || 'sent')} 
                />
                <Text style={[styles.statusText, { color: getDeliveryStatusColor(message.deliveryStatus || 'sent') }]}>
                  {message.deliveryStatus === 'read' ? 'Read' : 
                   message.deliveryStatus === 'delivered' ? 'Delivered' : 
                   message.deliveryStatus === 'sent' ? 'Sent' : 'Sending'}
                </Text>
              </View>
            </View>
            
            {/* Read Status */}
            <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
              <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                Read Status
              </Text>
              <View style={styles.statusContainer}>
                <Ionicons 
                  name={message.isRead ? "checkmark-circle" : "time"} 
                  size={16} 
                  color={message.isRead ? colors.success : colors.secondaryText} 
                />
                <Text style={[styles.statusText, { color: message.isRead ? colors.success : colors.secondaryText }]}>
                  {message.isRead ? 'Read' : 'Unread'}
                </Text>
              </View>
            </View>
            
            {message.isRead && (
              <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
                <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                  Read at
                </Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>
                  {formatTime(message.createdAt)}
                </Text>
              </View>
            )}
          </View>

          {/* Media Details (if applicable) */}
          {(message.messageType === 'image' || message.messageType === 'voice' || message.messageType === 'file') && (
            <View style={styles.detailsSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Media Details
              </Text>
              
              {message.mediaUrl && (
                <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                    File
                  </Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {message.mediaFileName || 'Media file'}
                  </Text>
                </View>
              )}
              
              {message.mediaSize && (
                <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                    Size
                  </Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {(message.mediaSize / 1024).toFixed(1)} KB
                  </Text>
                </View>
              )}
              
              {message.mediaDuration && (
                <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                    Duration
                  </Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {message.mediaDuration}s
                  </Text>
                </View>
              )}
              
              {message.mediaMimeType && (
                <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.detailLabel, { color: colors.secondaryText }]}>
                    Type
                  </Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {message.mediaMimeType}
                  </Text>
                </View>
              )}
            </View>
          )}

          
        </ScrollView>

        {/* Action Buttons */}
        <View style={[styles.actions, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="share-outline" size={20} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.primary }]}>
              Forward
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="copy-outline" size={20} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.primary }]}>
              Copy
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="download-outline" size={20} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.primary }]}>
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: screenWidth * 0.85,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: -2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderTopLeftRadius: 20,
  },
  backButton: {
    marginRight: 16,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  messagePreview: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  previewType: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  previewContent: {
    minHeight: 60,
    justifyContent: 'center',
  },
  imagePreview: {
    alignItems: 'center',
    padding: 20,
  },
  imageText: {
    fontSize: 14,
    marginTop: 8,
  },
  voicePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  voiceText: {
    fontSize: 14,
  },
  filePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fileText: {
    fontSize: 14,
    flex: 1,
  },
  fileSize: {
    fontSize: 12,
  },
  textPreview: {
    fontSize: 14,
    lineHeight: 20,
  },
  detailsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  detailLabel: {
    fontSize: 14,
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomLeftRadius: 20,
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
  },
}); 