import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Modal, AppState } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/shared/constants/Colors';
import { useTheme } from '@/shared/contexts/ThemeContext';
import { useAuth } from '@/shared/contexts/AuthContext';
import { supabaseCommunityService as communityService } from '@/shared/services/supabase-community.service';
import { CommunityPost, CreatePostRequest, Conversation, ConnectedUser, UserFeedPreferences } from '@/shared/types';
import { useAuthHelper } from '@/shared/utils/auth-helper';
import EnhancedChatScreen from '@/src/components/messaging/EnhancedChatScreen';
import AddUserModal from '@/src/components/messaging/AddUserModal';
import CreateGroupModal from '@/src/components/messaging/CreateGroupModal';
import { 
  FeedScreen, 
  DiscussionScreen, 
  MessagesScreen,
  CreatePostModal, 
  CreateTopicModal 
} from '@/src/components/community';

type TabType = 'Feed' | 'Discuss' | 'Messages';

export default function CommunityScreen() {
  const { isDark } = useTheme();
  const colors = Colors[isDark ? 'dark' : 'light'];
  const { user } = useAuth();
  
  // Initialize auth helper for API calls
  useAuthHelper();
  const [activeTab, setActiveTab] = useState<TabType>('Feed');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [showNewTopicModal, setShowNewTopicModal] = useState(false);
  const [showEnhancedChat, setShowEnhancedChat] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [newPostContent, setNewPostContent] = useState('');
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicContent, setNewTopicContent] = useState('');
  const [newTopicCategory, setNewTopicCategory] = useState<'Islamic Practice & Spirituality' | 'Book Study & Reflection' | 'Habit Building & Discipline' | 'Healthy Living (Halal Lifestyle)' | 'Community Support' | 'Ask a Scholar'>('Islamic Practice & Spirituality');
  const [searchMessages, setSearchMessages] = useState('');
  const [postType, setPostType] = useState<'text' | 'image' | 'poll'>('text');
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [showPollOptions, setShowPollOptions] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageCaption, setImageCaption] = useState('');
  const [postPrivacy, setPostPrivacy] = useState('Public');
  const [postTopic, setPostTopic] = useState('General');
  const [feedPreferences, setFeedPreferences] = useState<UserFeedPreferences | null>(null);
  
  // Real data state
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [isCreatingTopic, setIsCreatingTopic] = useState(false);
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);
  const [discussions, setDiscussions] = useState<any[]>([]);
  const [isLoadingDiscussions, setIsLoadingDiscussions] = useState(true);
  const [conversations, setConversations] = useState<any[]>([]);
  const [isLoadingConversations, setIsLoadingConversations] = useState(true);
  const [totalUnreadCount, setTotalUnreadCount] = useState(0);
  const [showFeedSettings, setShowFeedSettings] = useState(false);
  const [showActionSelector, setShowActionSelector] = useState(false);

  // Load data on component mount and tab changes
  useEffect(() => {
    loadFeedPreferences();
    loadPosts();
    loadDiscussions();
    loadConversations(); // Always load conversations to get unread count
  }, []);

  // Pre-load all data on mount and use background refresh for updates
  useEffect(() => {
    // Load all data once on mount
    const loadAllData = async () => {
      await Promise.all([
        loadFeedPreferences(),
        loadPosts(),
        loadDiscussions(),
        loadConversations()
      ]);
    };
    loadAllData();
  }, []);

  // Background refresh for conversations (no loading state)
  useEffect(() => {
    if (activeTab === 'Messages') {
      // Only refresh conversations in background when switching to Messages tab
      // But don't reload if we just closed a conversation (to avoid double loading)
      if (!showEnhancedChat) {
        // Add a small delay to avoid conflicts with tab switching
        const timer = setTimeout(() => {
          loadConversations(true); // Skip loading state
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [activeTab, showEnhancedChat]);

  // Background refresh for all data periodically (every 30 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      // Refresh all data in background without loading states
      loadPosts(true);
      loadDiscussions(true);
      loadConversations(true);
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  // Refresh data when app becomes active
  useEffect(() => {
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active') {
        // Refresh all data in background when app becomes active
        loadPosts(true);
        loadDiscussions(true);
        loadConversations(true);
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, []);

  const loadFeedPreferences = async () => {
    try {
      console.log('🔄 Loading feed preferences...');
      const response = await communityService.getFeedPreferences();
      if (response.success && response.data) {
        console.log('✅ Feed preferences loaded:', JSON.stringify(response.data, null, 2));
        setFeedPreferences(response.data);
      } else {
        console.error('❌ Failed to load feed preferences:', response.error);
      }
    } catch (error) {
      console.error('Error loading feed preferences:', error);
    }
  };

  // Reload posts when feed preferences change (background refresh)
  useEffect(() => {
    if (feedPreferences && posts.length > 0) {
      loadPosts(true); // Use background refresh to avoid loading state
    }
  }, [feedPreferences]);

  // Test database tables on component mount
  useEffect(() => {
    const testTables = async () => {
      await communityService.testDatabaseTables();
    };
    testTables();
  }, []);

  const loadPosts = async (skipLoadingState = false) => {
    try {
      if (!skipLoadingState) {
        setIsLoadingPosts(true);
      }
      console.log('📝 Loading posts...');
      const response = await communityService.getPosts();
      console.log('Posts response:', response);
      if (response.success && response.data) {
        console.log('✅ Posts loaded successfully:', response.data.posts.length, 'posts');
        
        let filteredPosts = response.data.posts;
        
        // Apply client-side filtering based on feed preferences
        if (feedPreferences) {
          console.log('🔧 Applying feed preferences:', JSON.stringify(feedPreferences, null, 2));
          console.log('📊 Original posts count:', filteredPosts.length);
          
          filteredPosts = filteredPosts.filter(post => {
            console.log('🔍 Checking post:', post.id, 'type:', post.type, 'category:', post.category);
            
            // Filter by privacy settings
            if (!feedPreferences.showPublicPosts && post.isPublic) return false;
            if (!feedPreferences.showPrivatePosts && !post.isPublic) return false;
            
            // Filter by post types (only the ones we actually have)
            if (!feedPreferences.showTextPosts && post.type === 'text') {
              console.log('🚫 Filtered out text post:', post.id);
              return false;
            }
            if (!feedPreferences.showImagePosts && post.type === 'image') {
              console.log('🚫 Filtered out image post:', post.id);
              return false;
            }
            if (!feedPreferences.showPollPosts && post.type === 'poll') {
              console.log('🚫 Filtered out poll post:', post.id);
              return false;
            }
            
            // Filter by categories
            if (feedPreferences.enabledCategories.length > 0 && post.category) {
              if (!feedPreferences.enabledCategories.includes(post.category)) {
                console.log('🚫 Filtered out post by category:', post.id, 'category:', post.category);
                return false;
              }
            }
            
            return true;
          });
          
          console.log('📊 Filtered posts count:', filteredPosts.length);
        }
        
        setPosts(filteredPosts);
      } else {
        console.error('❌ Failed to load posts:', response.error);
      }
    } catch (error) {
      console.error('❌ Error loading posts:', error);
    } finally {
      if (!skipLoadingState) {
        setIsLoadingPosts(false);
      }
    }
  };

  const loadDiscussions = async (skipLoadingState = false) => {
    try {
      if (!skipLoadingState) {
        setIsLoadingDiscussions(true);
      }
      console.log('💬 Loading discussions...');
      const response = await communityService.getDiscussions();
      console.log('Discussions response:', response);
      if (response.success && response.data) {
        console.log('✅ Discussions loaded successfully:', response.data.discussions.length, 'discussions');
        setDiscussions(response.data.discussions);
      } else {
        console.error('❌ Failed to load discussions:', response.error);
      }
    } catch (error) {
      console.error('❌ Error loading discussions:', error);
    } finally {
      if (!skipLoadingState) {
        setIsLoadingDiscussions(false);
      }
    }
  };

  const loadConversations = async (skipLoadingState = false) => {
    try {
      if (!skipLoadingState) {
        setIsLoadingConversations(true);
      }
      const response = await communityService.getConversations();
      if (response.success && response.data) {
        setConversations(response.data.conversations);
        
        // Calculate total unread count
        const totalUnread = response.data.conversations.reduce((sum: number, conv: any) => {
          return sum + (conv.unreadCount || 0);
        }, 0);
        setTotalUnreadCount(totalUnread);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      if (!skipLoadingState) {
        setIsLoadingConversations(false);
      }
    }
  };

  const handleCreatePost = async () => {
    if (!user) {
      alert('Please log in to create a post');
      return;
    }

    // Validate based on post type
    if (postType === 'text' && !newPostContent.trim()) {
      alert('Please enter some content for your post');
      return;
    }
    
    if (postType === 'poll' && (!pollQuestion.trim() || pollOptions.filter(opt => opt.trim()).length < 2)) {
      alert('Please provide a poll question and at least 2 options');
      return;
    }

    if (postType === 'image' && !selectedImage) {
      alert('Please select an image for your post');
      return;
    }

    try {
      setIsCreatingPost(true);
      console.log('Creating post...', { user: user.id, content: newPostContent, type: postType });
      
      const postData: CreatePostRequest = {
        content: newPostContent,
        type: postType,
        isPublic: postPrivacy === 'Public',
        privacyLevel: postPrivacy as 'Public' | 'Friends Only' | 'Private',
        category: postTopic,
      };

      if (postType === 'poll') {
        postData.poll = {
          question: pollQuestion,
          options: pollOptions.filter(opt => opt.trim()),
        };
      }

      if (postType === 'image' && selectedImage) {
        postData.imageUrl = selectedImage;
        postData.imageCaption = imageCaption;
      }

      console.log('Sending post data:', postData);
      const response = await communityService.createPost(postData);
      console.log('Post creation response:', response);
      
      if (response.success) {
        console.log('✅ Post created successfully');
        // Close modal and reset form
        setShowNewPostModal(false);
        setNewPostContent('');
        setPostType('text');
        setPollQuestion('');
        setPollOptions(['', '']);
        setShowPollOptions(false);
        setSelectedImage(null);
        setImageCaption('');
        setPostPrivacy('Public');
        setPostTopic('General');
        
        // Reload posts
        await loadPosts();
        alert('Post created successfully!');
      } else {
        console.error('❌ Post creation failed:', response.error);
        alert(`Failed to create post: ${response.error}`);
      }
    } catch (error) {
      console.error('❌ Error creating post:', error);
      alert(`Failed to create post: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsCreatingPost(false);
    }
  };

  const handleLikePost = async (postId: string) => {
    try {
      const post = posts.find(p => p.id === postId);
      if (!post) return;

      if (post.hasLiked) {
        await communityService.unlikePost(postId);
      } else {
        await communityService.likePost(postId);
      }

      // Update local state optimistically
      setPosts(prevPosts => 
        prevPosts.map((p: CommunityPost) => 
          p.id === postId 
            ? { 
                ...p, 
                hasLiked: !p.hasLiked,
                likes: p.hasLiked ? p.likes - 1 : p.likes + 1
              }
            : p
        )
      );
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleVoteOnPoll = async (postId: string, optionId: string) => {
    try {
      await communityService.voteOnPoll(postId, optionId);
      // Reload posts to get updated poll data
      loadPosts();
    } catch (error: any) {
      console.error('Error voting on poll:', error);
      
      // Handle duplicate vote error gracefully
      if (error?.message?.includes('duplicate key value') || error?.details?.includes('already exists')) {
        // User already voted on this option, just reload to show current state
        loadPosts();
      } else {
        // Show error for other types of errors
        alert('Failed to vote on poll. Please try again.');
      }
    }
  };

  const handleCreateTopic = async (title: string, content: string, category: string) => {
    if (!user || !title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    try {
      setIsCreatingTopic(true);
      console.log('Creating discussion...', { user: user.id, title });
      
      const topicData = {
        title: title.trim(),
        content: content.trim(),
        category: category as any, // Cast to any to handle custom categories
        tags: []
      };

      console.log('Sending discussion data:', topicData);
      const response = await communityService.createDiscussion(topicData);
      console.log('Discussion creation response:', response);
      
      if (response.success) {
        console.log('✅ Discussion created successfully');
        // Close modal and reset form
        setShowNewTopicModal(false);
        
        // Reload discussions
        await loadDiscussions();
        alert('Discussion topic created successfully!');
      } else {
        console.error('❌ Discussion creation failed:', response.error);
        alert(`Failed to create discussion: ${response.error}`);
      }
    } catch (error) {
      console.error('❌ Error creating discussion:', error);
      alert(`Failed to create discussion: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsCreatingTopic(false);
    }
  };

  const handleReplyToDiscussion = async (topicId: string, reply: string): Promise<boolean> => {
    if (!user || !reply.trim()) {
      alert('Please enter a reply');
      return false;
    }
    
    if (isSubmittingReply) {
      return false; // Prevent double submission
    }
    
    try {
      setIsSubmittingReply(true);
      console.log('Replying to discussion:', topicId, reply);
      
      // Call the actual API to save reply to database
      const replyData = {
        discussion_id: topicId,
        content: reply.trim(),
      };
      
      const response = await communityService.replyToDiscussion(replyData);
      
      if (response.success) {
        console.log('✅ Reply saved to database successfully');
        // Reload discussions to get updated counts from database
        await loadDiscussions();
        return true; // Indicate success
      } else {
        console.error('❌ Failed to save reply to database:', response.error);
        alert(`Failed to add reply: ${response.error}`);
        return false;
      }
      
    } catch (error) {
      console.error('❌ Error saving reply to database:', error);
      alert(`Failed to add reply: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return false;
    } finally {
      setIsSubmittingReply(false);
    }
  };

  const handleUserSelected = async (selectedUser: ConnectedUser, conversationId?: string) => {
    console.log('🎯 handleUserSelected called with user:', selectedUser.name, 'conversationId:', conversationId);
    
    try {
      let conversation: Conversation;
      
      if (conversationId) {
        // Use the real conversation ID passed from AddUserModal
        console.log('📋 Using conversation ID:', conversationId);
        
        // Check if this conversation already exists in our list
        const existingConversation = conversations.find(conv => conv.id === conversationId);
        
        if (existingConversation) {
          console.log('📋 Found existing conversation in list, using it');
          conversation = existingConversation;
        } else {
          console.log('📋 Creating conversation object for new conversation');
          conversation = {
            id: conversationId,
            participants: [
              { id: selectedUser.id, name: selectedUser.name, avatar: selectedUser.avatar },
              { id: user?.id || 'current-user-id', name: user?.email?.split('@')[0] || 'You', avatar: undefined }
            ],
            lastMessage: {
              content: 'Start a conversation...',
              timestamp: new Date().toISOString(),
              senderId: user?.id || 'current-user-id'
            },
            unreadCount: 0,
            updatedAt: new Date().toISOString()
          };
        }
      } else {
        // This shouldn't happen anymore since AddUserModal always provides conversationId
        console.log('📞 Creating new conversation with user:', selectedUser.id);
        const response = await communityService.createConversation({
          participantIds: [selectedUser.id],
        });

        if (response.success && response.data) {
          conversation = response.data;
        } else {
          alert('Failed to create conversation');
          return;
        }
      }
      
      console.log('📱 Setting selected conversation and showing enhanced chat');
      setSelectedConversation(conversation);
      setShowEnhancedChat(true);
      
      // Refresh conversations to update unread counts
      await loadConversations();
    } catch (error) {
      console.error('Error in handleUserSelected:', error);
      alert('Failed to start conversation');
    }
  };

  const handleDeleteConversation = async (conversationId: string) => {
    try {
      console.log('🗑️ Deleting conversation:', conversationId);
      const response = await communityService.deleteConversation(conversationId);
      
      if (response.success) {
        console.log('✅ Conversation deleted successfully');
        // Refresh conversations to update the list
        await loadConversations();
      } else {
        console.error('❌ Failed to delete conversation:', response.error);
        alert(`Failed to delete conversation: ${response.error}`);
      }
    } catch (error) {
      console.error('❌ Error deleting conversation:', error);
      alert('Failed to delete conversation');
    }
  };

  const handleGroupCreated = async (groupId: string, groupName: string) => {
    try {
      console.log('✅ Group created successfully:', groupName, groupId);
      // Reload conversations to show the new group
      loadConversations();
    } catch (error) {
      console.error('Error handling group creation:', error);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Feed':
        return (
          <FeedScreen
            posts={posts}
            isLoadingPosts={isLoadingPosts}
            feedPreferences={feedPreferences}
            showFeedSettings={showFeedSettings}
            onShowNewPost={() => setShowNewPostModal(true)}
            onShowFeedSettings={() => setShowFeedSettings(true)}
            onHideFeedSettings={() => setShowFeedSettings(false)}
            onLikePost={handleLikePost}
            onVotePoll={handleVoteOnPoll}
            onSettingsUpdated={async () => {
              // Reload feed preferences and posts with new settings (background refresh)
              await loadFeedPreferences();
              loadPosts(true); // Use background refresh
            }}
          />
        );
      case 'Discuss':
        return (
          <DiscussionScreen
            discussions={discussions}
            isLoadingDiscussions={isLoadingDiscussions}
            isSubmittingReply={isSubmittingReply}
            onShowNewTopic={() => setShowNewTopicModal(true)}
            onReplyToDiscussion={handleReplyToDiscussion}
          />
        );
      case 'Messages':
        return (
          <MessagesScreen
            conversations={conversations}
            isLoadingConversations={isLoadingConversations}
            searchMessages={searchMessages}
            onSearchMessagesChange={setSearchMessages}
            onShowAddUserModal={() => setShowAddUserModal(true)}
            onShowCreateGroupModal={() => setShowCreateGroupModal(true)}
            onSelectConversation={(conversation) => {
              setSelectedConversation(conversation);
              setShowEnhancedChat(true);
            }}
            onDeleteConversation={handleDeleteConversation}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Community</Text>
      </View>

      {/* Tab Navigation */}
      <View style={[styles.tabBar, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        {(['Feed', 'Discuss', 'Messages'] as TabType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              activeTab === tab && [styles.activeTabButton, { borderBottomColor: colors.primary }]
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <View style={styles.tabButtonContent}>
              <Text
                style={[
                  styles.tabButtonText,
                  { color: colors.secondaryText },
                  activeTab === tab && [styles.activeTabButtonText, { color: colors.primary }]
                ]}
              >
                {tab}
              </Text>
              {tab === 'Messages' && totalUnreadCount > 0 && (
                <View style={[styles.tabUnreadDot, { backgroundColor: colors.primary }]} />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      {renderTabContent()}

      {/* New Post Modal */}
      <CreatePostModal
        visible={showNewPostModal}
        onClose={() => setShowNewPostModal(false)}
        onSubmit={(content, type, pollData, settings, imageData) => {
          // Store all data for use in handleCreatePost
          setNewPostContent(content);
          setPostType(type);
          setPollQuestion(pollData?.question || '');
          setPollOptions(pollData?.options || ['', '']);
          setSelectedImage(imageData?.uri || null);
          setImageCaption(imageData?.caption || '');
          setPostPrivacy(settings?.privacy || 'Public');
          setPostTopic(settings?.topic || 'General');
          
          handleCreatePost();
        }}
        isCreating={isCreatingPost}
      />

      {/* New Topic Modal */}
      <CreateTopicModal
        visible={showNewTopicModal}
        onClose={() => setShowNewTopicModal(false)}
        onSubmit={(title, content, category) => {
          handleCreateTopic(title, content, category);
        }}
        isCreating={isCreatingTopic}
      />

      {/* Enhanced Chat Screen */}
      {showEnhancedChat && selectedConversation && (
        <Modal
          visible={showEnhancedChat}
          animationType="slide"
          presentationStyle="fullScreen"
        >
          <EnhancedChatScreen
            conversationId={selectedConversation.id}
            participantName={
              selectedConversation.isGroup 
                ? selectedConversation.groupName || 'Group'
                : selectedConversation.participants[0]?.name || 'Unknown'
            }
            isGroup={selectedConversation.isGroup}
            memberCount={selectedConversation.memberCount}
            onClose={() => {
              setShowEnhancedChat(false);
              setSelectedConversation(null);
              // Don't reload conversations here - let the background refresh handle it
              // This prevents double loading when switching back to Messages tab
            }}
          />
        </Modal>
      )}

      {/* Add User Modal */}
      <AddUserModal
        visible={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
        onUserSelected={handleUserSelected}
      />

      {/* Create Group Modal */}
      <CreateGroupModal
        visible={showCreateGroupModal}
        onClose={() => setShowCreateGroupModal(false)}
        onGroupCreated={handleGroupCreated}
      />

      {/* Action Selector Modal */}
      <Modal
        visible={showActionSelector}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowActionSelector(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1}
            onPress={() => setShowActionSelector(false)}
          />
          <View style={[styles.actionSelectorContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.actionSelectorHeader}>
              <View style={[styles.actionSelectorHandle, { backgroundColor: colors.border }]} />
            </View>
            
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.background }]}
              onPress={() => {
                setShowActionSelector(false);
                setShowAddUserModal(true);
              }}
            >
              <View style={[styles.actionIconContainer, { backgroundColor: colors.primary + '20' }]}>
                <Ionicons name="person-add" size={24} color={colors.primary} />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={[styles.actionTitle, { color: colors.text }]}>Start a Chat</Text>
                <Text style={[styles.actionSubtitle, { color: colors.secondaryText }]}>Message someone from the community</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.secondaryText} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.background }]}
              onPress={() => {
                setShowActionSelector(false);
                setShowCreateGroupModal(true);
              }}
            >
              <View style={[styles.actionIconContainer, { backgroundColor: colors.secondary + '20' }]}>
                <Ionicons name="people" size={24} color={colors.secondary} />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={[styles.actionTitle, { color: colors.text }]}>Create Group</Text>
                <Text style={[styles.actionSubtitle, { color: colors.secondaryText }]}>Start a group conversation</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.secondaryText} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Floating Action Button - Only show on Messages tab */}
      {activeTab === 'Messages' && (
        <TouchableOpacity
          style={[styles.floatingActionButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowActionSelector(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabButton: {
    borderBottomWidth: 2,
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabButtonText: {
    fontWeight: '600',
  },
  tabButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tabUnreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  floatingActionButton: {
    position: 'absolute',
    bottom: 110, // Position above the tab bar (tab bar is at bottom: 25, height: 64, plus margin)
    right: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    zIndex: 1000,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalBackdrop: {
    flex: 1,
  },
  actionSelectorContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 34, // Account for home indicator on iOS
    borderTopWidth: 1,
  },
  actionSelectorHeader: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  actionSelectorHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 14,
    lineHeight: 18,
  },
}); 