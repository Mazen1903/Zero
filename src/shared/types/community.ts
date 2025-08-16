export interface CommunityPost {
  id: string;
  userId: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  content: string;
  type: 'text' | 'image' | 'poll';
  createdAt: string;
  updatedAt: string;
  likes: number;
  comments: number;
  shares: number;
  hashtags?: string[];
  hasLiked?: boolean;
  
  // For image posts
  imageUrl?: string;
  imageCaption?: string;
  
  // For poll posts
  poll?: {
    question: string;
    options: PollOption[];
    totalVotes: number;
    expiresAt?: string;
    allowMultipleVotes?: boolean;
  };
  
  // Privacy and settings
  isPublic: boolean;
  privacyLevel?: 'Public' | 'Friends Only' | 'Private';
  category?: string;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
  hasVoted?: boolean;
}

export interface Discussion {
  id: string;
  title: string;
  content: string;
  category: 'Islamic Practice & Spirituality' | 'Book Study & Reflection' | 'Habit Building & Discipline' | 'Healthy Living (Halal Lifestyle)' | 'Community Support' | 'Ask a Scholar';
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
  replies: number;
  views: number;
  lastReply?: {
    authorName: string;
    timestamp: string;
  };
  isPinned: boolean;
  isSolved: boolean;
  isScholarly?: boolean;
  tags?: string[];
}

export interface DiscussionReply {
  id: string;
  discussion_id: string;
  user_id: string;
  content: string;
  likes_count: number;
  is_accepted_answer?: boolean;
  parent_reply_id?: string; // For nested replies
  created_at: string;
  updated_at: string;
  // Joined author data (from users table)
  author?: {
    id: string;
    name: string;
    avatar?: string;
  };
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
  messageType: 'text' | 'image' | 'file' | 'voice';
  
  // For media messages
  mediaUrl?: string;
  mediaCaption?: string;
  mediaDuration?: number; // For voice messages in seconds
  mediaSize?: number; // File size in bytes
  mediaFileName?: string; // Original file name
  mediaMimeType?: string; // MIME type for files
  
  // Message status
  deliveryStatus: 'sending' | 'sent' | 'delivered' | 'read';
  
  // Reply functionality
  replyToMessageId?: string;
  replyToMessage?: {
    id: string;
    content: string;
    senderName: string;
    messageType: Message['messageType'];
  };
}

export interface Conversation {
  id: string;
  participants: {
    id: string;
    name: string;
    avatar?: string;
  }[];
  lastMessage: {
    content: string;
    timestamp: string;
    senderId: string;
  };
  unreadCount: number;
  updatedAt: string;
  // Group conversation properties
  isGroup?: boolean;
  groupName?: string;
  groupDescription?: string;
  groupAvatar?: string;
  memberCount?: number;
}

export interface CreatePostRequest {
  content: string;
  type: CommunityPost['type'];
  hashtags?: string[];
  imageUrl?: string;
  imageCaption?: string;
  poll?: {
    question: string;
    options: string[];
    expiresAt?: string;
    allowMultipleVotes?: boolean;
  };
  isPublic?: boolean;
  privacyLevel?: 'Public' | 'Friends Only' | 'Private';
  category?: string;
}

export interface UpdatePostRequest {
  content?: string;
  hashtags?: string[];
  isPublic?: boolean;
  category?: string;
}

export interface CreateDiscussionRequest {
  title: string;
  content: string;
  category: Discussion['category'];
  tags?: string[];
}

export interface CreateReplyRequest {
  discussion_id: string;
  content: string;
  parent_reply_id?: string;
}

export interface SendMessageRequest {
  receiverId?: string;
  conversationId?: string;
  content: string;
  messageType?: Message['messageType'];
  
  // For media messages
  mediaUrl?: string;
  mediaCaption?: string;
  mediaDuration?: number;
  mediaSize?: number;
  mediaFileName?: string;
  mediaMimeType?: string;
  
  // Reply functionality
  replyToMessageId?: string;
}

export interface PostInteraction {
  postId: string;
  userId: string;
  type: 'like' | 'comment' | 'share' | 'vote';
  createdAt: string;
  // For votes
  pollOptionId?: string;
}

export interface Comment {
  id: string;
  postId: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
  likes: number;
  parentCommentId?: string; // For nested comments
}

// Response types for API
export interface PostsResponse {
  posts: CommunityPost[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
  };
}

export interface DiscussionsResponse {
  discussions: Discussion[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
  };
}

export interface ConversationsResponse {
  conversations: Conversation[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
  };
}

// New types for user discovery and connections
export interface ConnectedUser {
  id: string;
  name: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: string;
  mutualConnections?: number;
  bio?: string;
}

export interface UserSearchResponse {
  users: ConnectedUser[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
  };
}

export interface CreateConversationRequest {
  participantIds: string[];
  initialMessage?: string;
}

export interface CreateGroupConversationRequest {
  name: string;
  participantIds: string[];
  description?: string;
  avatar?: string;
}

export interface GroupConversation extends Conversation {
  name: string;
  description?: string;
  avatar?: string;
  isGroup: true;
  memberCount: number;
  createdBy: string;
  createdAt: string;
}

// Enhanced conversation with typing indicators and online status
export interface ConversationDetails extends Conversation {
  isTyping?: {
    userId: string;
    userName: string;
  }[];
  onlineParticipants: string[];
}

// Feed preferences and filtering types
export interface UserFeedPreferences {
  id: string;
  userId: string;
  
  // Privacy Settings
  showPublicPosts: boolean;
  showPrivatePosts: boolean;
  showPostsFromFollowingOnly: boolean;
  
  // Topic/Category Filters
  enabledCategories: string[];
  
  // Post Type Filters
  showTextPosts: boolean;
  showImagePosts: boolean;
  showPollPosts: boolean;
  
  // Content Filters
  hideHashtags: string[];
  preferredHashtags: string[];
  
  // Time-based Filters
  showPostsFromLastDays: number; // 0 means show all
  
  createdAt: string;
  updatedAt: string;
}

export interface PostCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateFeedPreferencesRequest {
  // Privacy Settings
  showPublicPosts?: boolean;
  showPrivatePosts?: boolean;
  showPostsFromFollowingOnly?: boolean;
  
  // Topic/Category Filters
  enabledCategories?: string[];
  
  // Post Type Filters
  showTextPosts?: boolean;
  showImagePosts?: boolean;
  showPollPosts?: boolean;
  
  // Content Filters
  hideHashtags?: string[];
  preferredHashtags?: string[];
  
  // Time-based Filters
  showPostsFromLastDays?: number;
}

export interface UserFollowing {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: string;
}

// Response types for new functionality
export interface FeedPreferencesResponse {
  preferences: UserFeedPreferences;
}

export interface PostCategoriesResponse {
  categories: PostCategory[];
} 