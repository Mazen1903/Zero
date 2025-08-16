import React from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/shared/constants/Colors';
import { useTheme } from '@/shared/contexts/ThemeContext';
import { Conversation } from '@/shared/types';
import SwipeableConversationItem from '@/src/components/messaging/SwipeableConversationItem';
import { supabaseCommunityService } from '@/shared/services/supabase-community.service';

// Message cache for preloading
const messageCache = new Map<string, { messages: any[], timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface MessagesScreenProps {
  conversations: Conversation[];
  isLoadingConversations: boolean;
  searchMessages: string;
  onSearchMessagesChange: (text: string) => void;
  onShowAddUserModal: () => void;
  onShowCreateGroupModal: () => void;
  onSelectConversation: (conversation: Conversation) => void;
  onDeleteConversation: (conversationId: string) => void;
}

// Preload messages for a conversation
const preloadMessages = async (conversationId: string) => {
  try {
    // Check if we already have cached messages
    const cached = messageCache.get(conversationId);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return; // Already cached and fresh
    }

    // Preload messages in background
    const response = await supabaseCommunityService.getMessages(conversationId);
    if (response.success && response.data) {
      messageCache.set(conversationId, {
        messages: response.data,
        timestamp: Date.now()
      });
      console.log('📦 Preloaded messages for conversation:', conversationId);
    }
  } catch (error) {
    console.error('Error preloading messages:', error);
  }
};

export default function MessagesScreen({
  conversations,
  isLoadingConversations,
  searchMessages,
  onSearchMessagesChange,
  onShowAddUserModal,
  onShowCreateGroupModal,
  onSelectConversation,
  onDeleteConversation,
}: MessagesScreenProps) {
  const { isDark } = useTheme();
  const colors = Colors[isDark ? 'dark' : 'light'];

  const handleConversationPress = (conversation: Conversation) => {
    // Preload messages when user presses on conversation
    preloadMessages(conversation.id);
    onSelectConversation(conversation);
  };

  const renderConversationItem = ({ item, index }: { item: Conversation; index: number }) => (
    <SwipeableConversationItem
      item={item}
      index={index}
      onPress={() => handleConversationPress(item)}
      onDelete={() => onDeleteConversation(item.id)}
    />
  );

  return (
    <View style={styles.tabContent}>
      {/* Header with Search */}
      <View style={styles.messagesHeader}>
        <View style={[styles.searchBarContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.secondaryText} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search messages..."
            placeholderTextColor={colors.secondaryText}
            value={searchMessages}
            onChangeText={onSearchMessagesChange}
          />
          {searchMessages.length > 0 && (
            <TouchableOpacity onPress={() => onSearchMessagesChange('')}>
              <Ionicons name="close-circle" size={20} color={colors.secondaryText} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Messages List */}
      {isLoadingConversations ? (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: colors.secondaryText }}>Loading conversations...</Text>
        </View>
      ) : conversations.length === 0 ? (
        <View style={styles.emptyMessagesContainer}>
          <Ionicons name="chatbubbles-outline" size={64} color={colors.border} />
          <Text style={[styles.emptyMessagesTitle, { color: colors.text }]}>
            No conversations yet
          </Text>
          <Text style={[styles.emptyMessagesText, { color: colors.secondaryText }]}>
            Tap the + button to start a conversation with someone from the community
          </Text>
        </View>
      ) : (
        <FlatList
          data={conversations.filter(conv => 
            searchMessages === '' || 
            conv.participants.some((p: any) => p.name.toLowerCase().includes(searchMessages.toLowerCase())) ||
            conv.lastMessage.content.toLowerCase().includes(searchMessages.toLowerCase())
          )}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={renderConversationItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    flex: 1,
    padding: 16,
  },
  messagesHeader: {
    marginBottom: 16,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  emptyMessagesContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyMessagesTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyMessagesText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
}); 