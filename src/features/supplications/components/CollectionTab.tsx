import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { ZIKR_SERIES } from '@/src/shared/constants/supplications';
import { ZikrSeries, DuaSubcategory, DuaSubSubCategory } from '@/shared/types/supplications';

interface CollectionTabProps {
  manuscriptColors: any;
  bookmarkedDuas: string[];
  onRemoveBookmark: (duaId: string) => void;
  onOpenSubcategory: (subcategory: DuaSubcategory) => void;
  onOpenSubSubcategory: (subSubcategory: DuaSubSubCategory, parentSubcategory: DuaSubcategory) => void; // ✅ Removed the ?
}

// Helper function to find bookmarked items
const findBookmarkedItem = (id: string): { 
  type: 'series' | 'subcategory' | 'subsubcategory', 
  item: ZikrSeries | DuaSubcategory | DuaSubSubCategory,
  parentSubcategory?: DuaSubcategory
} | null => {
  // Check if it's a series
  const series = ZIKR_SERIES.find(s => s.id === id);
  if (series) {
    return { type: 'series', item: series };
  }
  
  // Check if it's a subcategory or sub-sub-category
  for (const series of ZIKR_SERIES) {
    if (series.subcategories) {
      // Check subcategories
      const subcategory = series.subcategories.find(sub => sub.id === id);
      if (subcategory) {
        return { type: 'subcategory', item: subcategory };
      }
      
      // Check sub-sub-categories
      for (const subcategory of series.subcategories) {
        if (subcategory.subSubCategories) {
          const subSubcategory = subcategory.subSubCategories.find(subsub => subsub.id === id);
          if (subSubcategory) {
            return { 
              type: 'subsubcategory', 
              item: subSubcategory,
              parentSubcategory: subcategory
            };
          }
        }
      }
    }
  }
  
  return null;
};

export default function CollectionTab({ 
  manuscriptColors, 
  bookmarkedDuas, 
  onRemoveBookmark, 
  onOpenSubcategory,
  onOpenSubSubcategory
}: CollectionTabProps) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
        <Text style={[styles.headerTitle, { color: manuscriptColors.ink }]}>My Collection</Text>
        <Text style={[styles.headerSubtitle, { color: manuscriptColors.lightInk }]}>
          Your bookmarked supplications
        </Text>
      </Animated.View>

      {/* Bookmarked Duas Section */}
      <Animated.View entering={FadeInDown.delay(150)} style={styles.section}>
        <Text style={[styles.sectionTitle, { color: manuscriptColors.brown }]}>
          BOOKMARKED DUAS ({bookmarkedDuas.length})
        </Text>
        
        {bookmarkedDuas.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="bookmark-outline" size={64} color={manuscriptColors.border} />
            <Text style={[styles.emptyStateTitle, { color: manuscriptColors.ink }]}>
              No Bookmarked Duas
            </Text>
            <Text style={[styles.emptyStateText, { color: manuscriptColors.lightInk }]}>
              Bookmark your favorite duas to access them quickly here
            </Text>
          </View>
        ) : (
          <View style={styles.bookmarkedList}>
            {bookmarkedDuas.map((duaId, index) => {
              const bookmarkedItem = findBookmarkedItem(duaId);
              if (!bookmarkedItem) return null;
              
              const { type, item, parentSubcategory } = bookmarkedItem;
              
              // Type-safe casting based on type
              const series = type === 'series' ? item as ZikrSeries : null;
              const subcategory = type === 'subcategory' ? item as DuaSubcategory : null;
              const subSubcategory = type === 'subsubcategory' ? item as DuaSubSubCategory : null;
              
              // Determine display values based on type
              const getDisplayInfo = () => {
                switch (type) {
                  case 'series':
                    return {
                      title: series!.title,
                      subtitle: `${series!.subcategories?.length || 0} categories`,
                      description: series!.description,
                      icon: series!.icon
                    };
                  case 'subcategory':
                    const duaCount = subcategory!.duas?.length || 
                      subcategory!.subSubCategories?.reduce((total, subsub) => total + subsub.duas.length, 0) || 0;
                    return {
                      title: subcategory!.name,
                      subtitle: `${duaCount} duas`,
                      description: subcategory!.description,
                      icon: subcategory!.icon
                    };
                  case 'subsubcategory':
                    return {
                      title: subSubcategory!.name,
                      subtitle: `${subSubcategory!.duas.length} duas`,
                      description: subSubcategory!.description,
                      icon: 'book-outline' // Default icon for sub-sub-categories
                    };
                  default:
                    return {
                      title: 'Unknown',
                      subtitle: '',
                      description: '',
                      icon: 'help-outline'
                    };
                }
              };
              
              const displayInfo = getDisplayInfo();
              
              // ✅ Now properly check if item can be opened
              const canOpen = (type === 'subcategory' && subcategory) || 
                             (type === 'subsubcategory' && subSubcategory && parentSubcategory);
              
              console.log(`Item ${duaId}: type=${type}, canOpen=${canOpen}, hasParent=${!!parentSubcategory}`); // ✅ Debug log
              
              return (
                <Animated.View key={duaId} entering={FadeInDown.delay(index * 100)}>
                  <TouchableOpacity
                    style={[styles.bookmarkedCard, { 
                      backgroundColor: manuscriptColors.parchment,
                      borderColor: manuscriptColors.border
                    }]}
                    onPress={() => {
                      console.log(`Pressed ${duaId}: type=${type}`); // ✅ Debug log
                      if (type === 'subcategory' && subcategory) {
                        console.log('Opening subcategory:', subcategory.name);
                        onOpenSubcategory(subcategory);
                      } else if (type === 'subsubcategory' && subSubcategory && parentSubcategory) {
                        console.log('Opening sub-sub-category:', subSubcategory.name, 'from parent:', parentSubcategory.name);
                        onOpenSubSubcategory(subSubcategory, parentSubcategory);
                      }
                    }}
                    activeOpacity={0.7} // ✅ Add visual feedback
                  >
                    <View style={styles.bookmarkedHeader}>
                      <View style={styles.bookmarkedInfo}>
                        <Text style={[styles.bookmarkedTitle, { color: manuscriptColors.ink }]}>
                          {displayInfo.title}
                        </Text>
                        <Text style={[styles.bookmarkedCategory, { color: manuscriptColors.lightInk }]}>
                          {displayInfo.subtitle}
                        </Text>
                        {/* Show hierarchy path for sub-sub-categories */}
                        {type === 'subsubcategory' && parentSubcategory && (
                          <Text style={[styles.hierarchyPath, { color: manuscriptColors.brown }]}>
                            {parentSubcategory.name} → {subSubcategory!.name}
                          </Text>
                        )}
                        {/* ✅ Show tap hint */}
                        <Text style={[styles.tapHint, { color: manuscriptColors.brown }]}>
                          Tap to open • Type: {type}
                        </Text>
                      </View>
                      
                      <View style={styles.bookmarkedActions}>
                        <View style={[styles.bookmarkedIcon, { backgroundColor: manuscriptColors.brown + '20' }]}>
                          <Ionicons 
                            name={displayInfo.icon as any} 
                            size={20} 
                            color={manuscriptColors.brown} 
                          />
                        </View>
                        
                        <TouchableOpacity
                          style={[styles.removeBookmarkButton, { borderColor: manuscriptColors.border }]}
                          onPress={() => onRemoveBookmark(duaId)}
                        >
                          <Ionicons name="bookmark" size={16} color={manuscriptColors.brown} />
                        </TouchableOpacity>
                      </View>
                    </View>
                    
                    <Text style={[styles.bookmarkedDescription, { color: manuscriptColors.lightInk }]} numberOfLines={2}>
                      {displayInfo.description}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        )}
      </Animated.View>
    </ScrollView>
  );
}

// ✅ Added the missing styles object
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  bookmarkedList: {
    gap: 12,
  },
  bookmarkedCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  bookmarkedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bookmarkedInfo: {
    flex: 1,
  },
  bookmarkedTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  bookmarkedCategory: {
    fontSize: 12,
    fontWeight: '500',
  },
  hierarchyPath: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
    fontStyle: 'italic',
  },
  tapHint: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
    fontStyle: 'italic',
  },
  bookmarkedActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bookmarkedIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeBookmarkButton: {
    padding: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  bookmarkedDescription: {
    fontSize: 14,
    lineHeight: 18,
  },
});