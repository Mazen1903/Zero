import { Ionicons } from '@expo/vector-icons';
import React, { useState, useEffect } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Switch,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/shared/constants/Colors';
import { useTheme } from '@/shared/contexts/ThemeContext';
import { supabaseCommunityService } from '@/shared/services/supabase-community.service';
import { UserFeedPreferences, PostCategory, UpdateFeedPreferencesRequest } from '@/shared/types';

interface FeedSettingsModalProps {
  visible: boolean;
  onClose: () => void;
  onSettingsUpdated: () => void;
}

export default function FeedSettingsModal({ visible, onClose, onSettingsUpdated }: FeedSettingsModalProps) {
  const { isDark } = useTheme();
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [preferences, setPreferences] = useState<UserFeedPreferences | null>(null);
  const [categories, setCategories] = useState<PostCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      loadSettings();
    }
  }, [visible]);

  const loadSettings = async () => {
    try {
      setIsLoading(true);
      
      // Load preferences and categories in parallel
      const [preferencesResponse, categoriesResponse] = await Promise.all([
        supabaseCommunityService.getFeedPreferences(),
        supabaseCommunityService.getPostCategories(),
      ]);

      if (preferencesResponse.success && preferencesResponse.data) {
        setPreferences(preferencesResponse.data);
      } else {
        console.error('Failed to load preferences:', preferencesResponse.error);
      }

      if (categoriesResponse.success && categoriesResponse.data) {
        setCategories(categoriesResponse.data);
      } else {
        console.error('Failed to load categories:', categoriesResponse.error);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
      Alert.alert('Error', 'Failed to load settings. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    if (!preferences) return;

    try {
      setIsSaving(true);

             const updateRequest: UpdateFeedPreferencesRequest = {
         showPublicPosts: preferences.showPublicPosts,
         showPrivatePosts: preferences.showPrivatePosts,
         showPostsFromFollowingOnly: preferences.showPostsFromFollowingOnly,
         enabledCategories: preferences.enabledCategories,
         showTextPosts: preferences.showTextPosts,
         showImagePosts: preferences.showImagePosts,
         showPollPosts: preferences.showPollPosts,
         hideHashtags: preferences.hideHashtags,
         preferredHashtags: preferences.preferredHashtags,
         showPostsFromLastDays: preferences.showPostsFromLastDays,
       };

      console.log('Saving feed preferences:', updateRequest);
      const response = await supabaseCommunityService.updateFeedPreferences(updateRequest);
      console.log('Save response:', response);

      if (response.success) {
        console.log('✅ Feed settings saved successfully');
        Alert.alert('Success', 'Feed settings updated successfully!');
        onSettingsUpdated();
        onClose();
      } else {
        console.error('❌ Failed to save feed settings:', response.error);
        Alert.alert('Error', `Failed to update settings: ${response.error}`);
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      Alert.alert('Error', 'Failed to save settings. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const updatePreference = (key: keyof UserFeedPreferences, value: any) => {
    if (!preferences) return;
    setPreferences({ ...preferences, [key]: value });
  };

  const toggleCategory = (categoryName: string) => {
    if (!preferences) return;
    
    const enabledCategories = [...preferences.enabledCategories];
    const index = enabledCategories.indexOf(categoryName);
    
    if (index > -1) {
      enabledCategories.splice(index, 1);
    } else {
      enabledCategories.push(categoryName);
    }
    
    updatePreference('enabledCategories', enabledCategories);
  };

  const renderPrivacySettings = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Privacy Settings</Text>
      
      <View style={styles.settingRow}>
        <View style={styles.settingInfo}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>Show Public Posts</Text>
          <Text style={[styles.settingDescription, { color: colors.secondaryText }]}>
            Display posts visible to everyone
          </Text>
        </View>
        <Switch
          value={preferences?.showPublicPosts || false}
          onValueChange={(value) => updatePreference('showPublicPosts', value)}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={colors.card}
        />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.settingInfo}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>Show Private Posts</Text>
          <Text style={[styles.settingDescription, { color: colors.secondaryText }]}>
            Display posts from your connections only
          </Text>
        </View>
        <Switch
          value={preferences?.showPrivatePosts || false}
          onValueChange={(value) => updatePreference('showPrivatePosts', value)}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={colors.card}
        />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.settingInfo}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>Following Only</Text>
          <Text style={[styles.settingDescription, { color: colors.secondaryText }]}>
            Only show posts from people you follow
          </Text>
        </View>
        <Switch
          value={preferences?.showPostsFromFollowingOnly || false}
          onValueChange={(value) => updatePreference('showPostsFromFollowingOnly', value)}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={colors.card}
        />
      </View>
    </View>
  );

  const renderTopicSettings = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Topic Categories</Text>
      <Text style={[styles.sectionDescription, { color: colors.secondaryText }]}>
        Choose which topics you want to see in your feed
      </Text>
      
      {categories.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.categoryItem,
            { 
              backgroundColor: colors.card,
              borderColor: preferences?.enabledCategories.includes(category.name) 
                ? colors.primary 
                : colors.border
            }
          ]}
          onPress={() => toggleCategory(category.name)}
        >
          <View style={styles.categoryInfo}>
            <View style={styles.categoryHeader}>
              <Text style={[styles.categoryName, { color: colors.text }]}>
                {category.name}
              </Text>
              {preferences?.enabledCategories.includes(category.name) && (
                <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
              )}
            </View>
            {category.description && (
              <Text style={[styles.categoryDescription, { color: colors.secondaryText }]}>
                {category.description}
              </Text>
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderPostTypeSettings = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Post Types</Text>
      <Text style={[styles.sectionDescription, { color: colors.secondaryText }]}>
        Choose which types of posts you want to see
      </Text>
      
      {[
        { key: 'showTextPosts', label: 'Text Posts', icon: 'document-text' },
        { key: 'showImagePosts', label: 'Image Posts', icon: 'image' },
        { key: 'showPollPosts', label: 'Poll Posts', icon: 'bar-chart' },
      ].map((postType) => (
        <View key={postType.key} style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <View style={styles.postTypeHeader}>
              <Ionicons 
                name={postType.icon as any} 
                size={20} 
                color={colors.primary} 
                style={styles.postTypeIcon}
              />
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                {postType.label}
              </Text>
            </View>
          </View>
          <Switch
            value={preferences?.[postType.key as keyof UserFeedPreferences] as boolean || false}
            onValueChange={(value) => updatePreference(postType.key as keyof UserFeedPreferences, value)}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.card}
          />
        </View>
      ))}
    </View>
  );

  if (isLoading) {
    return (
      <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.text }]}>Loading settings...</Text>
          </View>
        </SafeAreaView>
      </Modal>
    );
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={onClose} style={styles.headerButton}>
            <Text style={[styles.headerButtonText, { color: colors.primary }]}>Cancel</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Feed Settings</Text>
          <TouchableOpacity 
            onPress={handleSaveSettings} 
            style={styles.headerButton}
            disabled={isSaving}
          >
            {isSaving ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <Text style={[styles.headerButtonText, { color: colors.primary }]}>Save</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {renderPrivacySettings()}
          {renderTopicSettings()}
          {renderPostTypeSettings()}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerButton: {
    minWidth: 60,
  },
  headerButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    lineHeight: 18,
  },
  postTypeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postTypeIcon: {
    marginRight: 8,
  },
  categoryItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
  },
  categoryDescription: {
    fontSize: 14,
    lineHeight: 18,
  },
});