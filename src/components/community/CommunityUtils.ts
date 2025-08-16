// Helper functions for post types
export const getPostTypeColor = (type: string, colors: any) => {
  switch (type) {
    case 'milestone': return colors.success;
    case 'moment': return colors.primary;
    case 'progress': return colors.secondary;
    case 'reflection': return colors.primary + 'AA';
    case 'achievement': return colors.success;
    default: return colors.primary;
  }
};

export const getPostTypeLabel = (type: string) => {
  switch (type) {
    case 'milestone': return '🎯 Milestone';
    case 'moment': return '✨ Moment';
    case 'progress': return '💪 Progress';
    case 'reflection': return '💭 Reflection';
    case 'achievement': return '🏆 Achievement';
    default: return '📝 Update';
  }
}; 