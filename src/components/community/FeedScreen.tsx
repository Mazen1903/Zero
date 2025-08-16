import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/shared/constants/Colors';
import { useTheme } from '@/shared/contexts/ThemeContext';
import { CommunityPost, UserFeedPreferences } from '@/shared/types';
import { FeedPost, FeedSettingsModal } from '@/src/components/community';

interface FeedScreenProps {
  posts: CommunityPost[];
  isLoadingPosts: boolean;
  feedPreferences: UserFeedPreferences | null;
  showFeedSettings: boolean;
  onShowNewPost: () => void;
  onShowFeedSettings: () => void;
  onHideFeedSettings: () => void;
  onLikePost: (postId: string) => void;
  onVotePoll: (postId: string, optionId: string) => void;
  onSettingsUpdated: () => void;
}

export default function FeedScreen({
  posts,
  isLoadingPosts,
  feedPreferences,
  showFeedSettings,
  onShowNewPost,
  onShowFeedSettings,
  onHideFeedSettings,
  onLikePost,
  onVotePoll,
  onSettingsUpdated,
}: FeedScreenProps) {
  const { isDark } = useTheme();
  const colors = Colors[isDark ? 'dark' : 'light'];

  return (
    <ScrollView 
      style={styles.tabContent} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      {/* Feed Header with Settings */}
      <View style={styles.feedHeader}>
        <View style={[styles.shareButton, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TouchableOpacity 
            style={styles.shareButtonContent}
            onPress={onShowNewPost}
          >
            <Text style={[styles.shareButtonText, { color: colors.secondaryText }]}>What's happening in your journey? ⭐</Text>
            <View style={[styles.shareButtonIcon, { backgroundColor: colors.primary }]}>
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity
          style={[styles.settingsButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={onShowFeedSettings}
        >
          <Ionicons name="options" size={20} color={colors.primary} />
          {feedPreferences && (
            <View style={[styles.settingsBadge, { backgroundColor: colors.primary }]} />
          )}
        </TouchableOpacity>
      </View>

      {/* Feed Posts */}
      {isLoadingPosts ? (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: colors.secondaryText }}>Loading posts...</Text>
        </View>
      ) : posts.length === 0 ? (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: colors.secondaryText }}>No posts yet. Be the first to share!</Text>
        </View>
      ) : (
        posts.map((post) => (
          <FeedPost
            key={post.id}
            post={post}
            onLike={onLikePost}
            onComment={(postId, comment) => {
              // TODO: Implement comment functionality
              console.log('Comment on post:', postId, comment);
            }}
            onShare={(postId) => {
              // TODO: Implement share functionality
              console.log('Share post:', postId);
            }}
            onVotePoll={onVotePoll}
          />
        ))
      )}

      {/* Feed Settings Modal */}
      <FeedSettingsModal
        visible={showFeedSettings}
        onClose={onHideFeedSettings}
        onSettingsUpdated={onSettingsUpdated}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    flex: 1,
    padding: 16,
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  shareButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  shareButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  shareButtonText: {
    fontSize: 15,
    flex: 1,
    flexShrink: 1,
  },
  shareButtonIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    position: 'relative',
  },
  settingsBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
}); 