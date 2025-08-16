// Mock data for different sections
export const feedPosts = [
  {
    id: '1',
    user: 'Ahmad_99',
    avatar: 'person-circle',
    timeAgo: '2h ago',
    content: 'Alhamdulillah! Day 21 of reading this book 📖 The Soul section is really opening my heart. May Allah guide us all 🤲',
    likes: 34,
    comments: 8,
    hashtags: ['#Day21', '#BookProgress', '#Alhamdulillah'],
    type: 'milestone'
  },
  {
    id: '2',
    user: 'Fatima.Learns',
    avatar: 'person-circle',
    timeAgo: '4h ago', 
    content: 'Beautiful sunrise during Fajr today 🌅 Starting my morning dhikr routine. "SubhanAllahi wa bihamdihi" 100x ✨',
    likes: 67,
    comments: 12,
    hashtags: ['#FajrVibes', '#MorningDhikr'],
    type: 'moment',
    hasImage: true
  },
  {
    id: '3',
    user: 'Yusuf_Habits',
    avatar: 'person-circle',
    timeAgo: '6h ago',
    content: 'Week 3 of my new morning routine: Fajr ✅ Quran reading ✅ 20min exercise ✅ Healthy breakfast ✅ The Mind-Body-Soul connection is real! 💪',
    likes: 89,
    comments: 23,
    hashtags: ['#MorningRoutine', '#HealthyHabits'],
    type: 'progress'
  },
  {
    id: '4',
    user: 'Maryam.Reflects',
    avatar: 'person-circle',
    timeAgo: '8h ago',
    content: '"The best of people are those who benefit others." This hadith from today\'s reading hit differently. Time to be more helpful to my community 💚',
    likes: 45,
    comments: 15,
    hashtags: ['#Reflection', '#Hadith'],
    type: 'reflection'
  },
  {
    id: '5',
    user: 'Omar.Journey',
    avatar: 'person-circle',
    timeAgo: '12h ago',
    content: 'Completed the entire Mind section! 🧠✨ The chapter on controlling anger changed my life. JazakAllahu khairan to everyone who recommended this book 📚',
    likes: 156,
    comments: 34,
    hashtags: ['#BookComplete', '#PersonalGrowth'],
    type: 'achievement'
  },
  {
    id: '6',
    user: 'Aisha_Polls',
    avatar: 'person-circle',
    timeAgo: '1 day ago',
    content: 'What time do you usually pray Fajr? Trying to build consistency 🤲',
    likes: 45,
    comments: 18,
    hashtags: ['#Fajr', '#Prayer', '#Consistency'],
    type: 'poll'
  }
];

export const discussionTopics = [
  {
    id: '1',
    title: 'How to maintain focus during long prayers?',
    category: 'Islamic Practice & Spirituality',
    author: 'NewMuslim_Sister',
    timeAgo: '3h ago',
    replies: 47,
    lastReply: '15min ago',
    pinned: false,
    solved: true,
    preview: 'I recently converted to Islam and I\'m struggling to maintain concentration during Maghrib and Isha prayers...'
  },
  {
    id: '2', 
    title: 'Chapter 4 Discussion: "Disciplining the Nafs" - Your thoughts?',
    category: 'Book Study & Reflection',
    author: 'BookClub_Admin',
    timeAgo: '1 day ago',
    replies: 89,
    lastReply: '2h ago',
    pinned: true,
    solved: false,
    preview: 'Let\'s discuss the key concepts from Chapter 4. What strategies resonated with you for controlling desires?'
  },
  {
    id: '3',
    title: 'Waking up for Fajr: Practical tips that actually work',
    category: 'Habit Building & Discipline',
    author: 'EarlyBird_Muslim',
    timeAgo: '2 days ago',
    replies: 134,
    lastReply: '1h ago',
    pinned: false,
    solved: false,
    preview: 'After years of struggle, I finally found methods that work. Sharing what helped me and looking for more ideas...'
  },
  {
    id: '4',
    title: 'Halal nutrition while building muscle - meal ideas?',
    category: 'Healthy Living (Halal Lifestyle)',
    author: 'FitMuslimBro',
    timeAgo: '3 days ago',
    replies: 67,
    lastReply: '4h ago',
    pinned: false,
    solved: false,
    preview: 'Trying to bulk up while staying halal. What are your go-to protein sources and meal prep ideas?'
  },
  {
    id: '5',
    title: 'Managing work stress through Islamic practices',
    category: 'Community Support',
    author: 'StressedEngineer',
    timeAgo: '4 days ago',
    replies: 78,
    lastReply: '6h ago',
    pinned: false,
    solved: false,
    preview: 'Work deadlines are overwhelming me. How do you brothers and sisters find peace through dua and dhikr?'
  },
  {
    id: '6',
    title: 'Understanding the concept of "Ihsan" - scholarly discussion',
    category: 'Ask a Scholar',
    author: 'Scholar_Ahmad',
    timeAgo: '1 week ago',
    replies: 156,
    lastReply: '1 day ago',
    pinned: false,
    solved: true,
    isScholarly: true,
    preview: 'Deep dive into the concept of Ihsan and how it applies to our daily worship and character development...'
  }
];

export const messagesList = [
  {
    id: '1',
    user: 'Ahmad_99',
    time: '10:30 AM',
    lastMessage: 'Thank you for your support with the book recommendation! 📚',
    unread: true,
  },
  {
    id: '2',
    user: 'Fatima.Learns',
    time: 'Yesterday',
    lastMessage: 'Looking forward to the discussion about morning routines.',
    unread: false,
  },
  {
    id: '3',
    user: 'Yusuf_Habits', 
    time: '3/6/24',
    lastMessage: '🎵 Voice message (0:45)',
    unread: false,
  },
  {
    id: '4',
    user: 'Maryam.Reflects',
    time: '3/1/24',
    lastMessage: '📎 Shared a document: "Daily_Dhikr_Guide.pdf"',
    unread: false,
  },
  {
    id: '5',
    user: 'Omar.Journey',
    time: '2/28/24',
    lastMessage: '📷 Photo',
    unread: false,
  },
]; 