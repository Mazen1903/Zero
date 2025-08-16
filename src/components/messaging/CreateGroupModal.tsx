import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/shared/constants/Colors";
import { useTheme } from "@/shared/contexts/ThemeContext";
import { ConnectedUser } from "@/shared/types";
import { supabaseCommunityService } from "@/shared/services/supabase-community.service";

interface CreateGroupModalProps {
  visible: boolean;
  onClose: () => void;
  onGroupCreated: (groupId: string, groupName: string) => void;
}

export default function CreateGroupModal({
  visible,
  onClose,
  onGroupCreated,
}: CreateGroupModalProps) {
  const { isDark } = useTheme();
  const colors = Colors[isDark ? "dark" : "light"];

  const [groupName, setGroupName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState<ConnectedUser[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<ConnectedUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (visible) {
      setGroupName("");
      setSearchQuery("");
      setUsers([]);
      setSelectedUsers([]);
      setHasSearched(false);
    }
  }, [visible]);

  const searchUsers = async (query: string) => {
    if (!query.trim()) {
      setUsers([]);
      setHasSearched(false);
      return;
    }

    try {
      setIsLoading(true);
      setHasSearched(true);

      const response = await supabaseCommunityService.searchUsers(query);

      if (response.success && response.data) {
        // Filter out already selected users
        const filteredUsers = response.data.users.filter(
          (user) => !selectedUsers.some((selected) => selected.id === user.id)
        );
        setUsers(filteredUsers);
      } else {
        Alert.alert("Error", "Failed to search users");
        setUsers([]);
      }
    } catch (error) {
      console.error("Error searching users:", error);
      Alert.alert("Error", "Failed to search users");
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserSelect = (user: ConnectedUser) => {
    setSelectedUsers((prev) => [...prev, user]);
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    setSearchQuery("");
  };

  const handleUserRemove = (userId: string) => {
    setSelectedUsers((prev) => prev.filter((user) => user.id !== userId));
  };

  const handleCreateGroup = async () => {
    if (!groupName.trim()) {
      Alert.alert("Error", "Please enter a group name");
      return;
    }

    if (selectedUsers.length === 0) {
      Alert.alert("Error", "Please select at least one member");
      return;
    }

    try {
      setIsCreating(true);

      // Get current user ID
      const currentUserId = await supabaseCommunityService.getCurrentDatabaseUserId();
      if (!currentUserId) {
        Alert.alert("Error", "User not authenticated");
        return;
      }

      // Create group conversation with all participants including current user
      const participantIds = [currentUserId, ...selectedUsers.map((user) => user.id)];
      
      const response = await supabaseCommunityService.createGroupConversation({
        name: groupName.trim(),
        participantIds,
        description: `Group created by ${currentUserId}`,
      });

      if (response.success && response.data) {
        Alert.alert("Success", "Group created successfully!");
        onGroupCreated(response.data.id, groupName.trim());
        onClose();
      } else {
        Alert.alert("Error", `Failed to create group: ${response.error}`);
      }
    } catch (error) {
      console.error("Error creating group:", error);
      Alert.alert("Error", "Failed to create group");
    } finally {
      setIsCreating(false);
    }
  };

  const renderUser = ({
    item,
    index,
  }: {
    item: ConnectedUser;
    index: number;
  }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 50)}
      style={[
        styles.userItem,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <TouchableOpacity
        style={styles.userItemContent}
        onPress={() => handleUserSelect(item)}
      >
        <View style={[styles.avatar, { backgroundColor: colors.primary + "20" }]}>
          {item.avatar ? (
            <Text style={[styles.avatarText, { color: colors.primary }]}>
              {item.name.charAt(0).toUpperCase()}
            </Text>
          ) : (
            <Ionicons name="person" size={20} color={colors.primary} />
          )}
        </View>
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: colors.text }]}>
            {item.name}
          </Text>
          {item.bio && (
            <Text
              style={[styles.userBio, { color: colors.secondaryText }]}
              numberOfLines={1}
            >
              {item.bio}
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.primary }]}
        >
          <Ionicons name="add" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderSelectedUser = ({
    item,
    index,
  }: {
    item: ConnectedUser;
    index: number;
  }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 50)}
      style={[
        styles.selectedUserItem,
        { backgroundColor: colors.primary + "20", borderColor: colors.primary },
      ]}
    >
      <View style={styles.selectedUserContent}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          {item.avatar ? (
            <Text style={[styles.avatarText, { color: "#FFFFFF" }]}>
              {item.name.charAt(0).toUpperCase()}
            </Text>
          ) : (
            <Ionicons name="person" size={16} color="#FFFFFF" />
          )}
        </View>
        <Text style={[styles.selectedUserName, { color: colors.primary }]}>
          {item.name}
        </Text>
        <TouchableOpacity
          style={[styles.removeButton, { backgroundColor: colors.error }]}
          onPress={() => handleUserRemove(item.id)}
        >
          <Ionicons name="close" size={12} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="search" size={48} color={colors.border} />
      <Text style={[styles.emptyStateTitle, { color: colors.text }]}>
        Search for users
      </Text>
      <Text style={[styles.emptyStateText, { color: colors.secondaryText }]}>
        Type a name to find community members
      </Text>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Create Group
          </Text>
          <TouchableOpacity
            onPress={handleCreateGroup}
            disabled={isCreating || !groupName.trim() || selectedUsers.length === 0}
            style={[
              styles.createButton,
              {
                backgroundColor:
                  isCreating || !groupName.trim() || selectedUsers.length === 0
                    ? colors.border
                    : colors.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.createButtonText,
                {
                  color:
                    isCreating || !groupName.trim() || selectedUsers.length === 0
                      ? colors.secondaryText
                      : "#FFFFFF",
                },
              ]}
            >
              {isCreating ? "Creating..." : "Create"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Group Name Input */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Group Name
            </Text>
            <View
              style={[
                styles.inputContainer,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Enter group name..."
                placeholderTextColor={colors.secondaryText}
                value={groupName}
                onChangeText={setGroupName}
                maxLength={50}
              />
            </View>
          </View>

          {/* Selected Members */}
          {selectedUsers.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Selected Members ({selectedUsers.length})
              </Text>
              <View style={styles.selectedUsersContainer}>
                {selectedUsers.map((user, index) => (
                  <View key={user.id} style={styles.selectedUserWrapper}>
                    {renderSelectedUser({ item: user, index })}
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Search Users */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Add Members
            </Text>
            <View
              style={[
                styles.searchContainer,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Ionicons name="search" size={20} color={colors.secondaryText} />
              <TextInput
                style={[styles.searchInput, { color: colors.text }]}
                placeholder="Search users..."
                placeholderTextColor={colors.secondaryText}
                value={searchQuery}
                onChangeText={(text) => {
                  setSearchQuery(text);
                  searchUsers(text);
                }}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Ionicons name="close-circle" size={20} color={colors.secondaryText} />
                </TouchableOpacity>
              )}
            </View>

            {/* Search Results */}
            {hasSearched && (
              <View style={styles.searchResults}>
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <Text style={[styles.loadingText, { color: colors.secondaryText }]}>
                      Searching...
                    </Text>
                  </View>
                ) : users.length > 0 ? (
                  <FlatList
                    data={users}
                    renderItem={renderUser}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                  />
                ) : searchQuery.length > 0 ? (
                  <View style={styles.noResultsContainer}>
                    <Text style={[styles.noResultsText, { color: colors.secondaryText }]}>
                      No users found
                    </Text>
                  </View>
                ) : (
                  renderEmptyState()
                )}
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  closeButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  createButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  createButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  selectedUsersContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  selectedUserWrapper: {
    marginBottom: 8,
  },
  selectedUserItem: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  selectedUserContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  selectedUserName: {
    fontSize: 14,
    fontWeight: "500",
  },
  removeButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  searchResults: {
    minHeight: 100,
  },
  userItem: {
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  userItemContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: "600",
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 2,
  },
  userBio: {
    fontSize: 14,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainer: {
    padding: 20,
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
  },
  noResultsContainer: {
    padding: 20,
    alignItems: "center",
  },
  noResultsText: {
    fontSize: 16,
  },
  emptyState: {
    padding: 40,
    alignItems: "center",
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    textAlign: "center",
  },
}); 