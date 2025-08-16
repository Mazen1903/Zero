import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Colors } from '@/shared/constants/Colors';
import { useTheme } from '@/shared/contexts/ThemeContext';
import { DiscussionTopic } from '@/src/components/community';

interface DiscussionScreenProps {
  discussions: any[];
  isLoadingDiscussions: boolean;
  isSubmittingReply: boolean;
  onShowNewTopic: () => void;
  onReplyToDiscussion: (topicId: string, reply: string) => Promise<boolean>;
}

export default function DiscussionScreen({
  discussions,
  isLoadingDiscussions,
  isSubmittingReply,
  onShowNewTopic,
  onReplyToDiscussion,
}: DiscussionScreenProps) {
  const { isDark } = useTheme();
  const colors = Colors[isDark ? 'dark' : 'light'];

  return (
    <ScrollView 
      style={styles.tabContent} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Discussion Topics</Text>
        <TouchableOpacity 
          style={[styles.newButton, { backgroundColor: colors.primary }]}
          onPress={onShowNewTopic}
        >
          <Text style={styles.newButtonText}>New Topic</Text>
        </TouchableOpacity>
      </View>

      {isLoadingDiscussions ? (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: colors.secondaryText }}>Loading discussions...</Text>
        </View>
      ) : discussions.length === 0 ? (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: colors.secondaryText }}>No discussions yet. Start a conversation!</Text>
        </View>
      ) : (
        discussions.map((topic) => (
          <DiscussionTopic
            key={topic.id}
            topic={topic}
            onPress={(topicId) => {
              // TODO: Navigate to discussion detail
              console.log('Open discussion:', topicId);
            }}
            onReply={onReplyToDiscussion}
            isSubmittingReply={isSubmittingReply}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    flex: 1,
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  newButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  newButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
}); 