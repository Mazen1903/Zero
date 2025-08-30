import { ZikrSeries } from '@/shared/types/supplications';

export const DAILY_SUPPLICATIONS: ZikrSeries[] = [
  {
    id: 'daily-supplications',
    title: 'Daily Supplications',
    description: 'Essential duas for daily Islamic practices and occasions',
    categories: ['daily'],
    icon: 'today',
    category: 'Daily',
    subcategories: [
      {
        id: 'morning-evening',
        name: 'Morning & Evening',
        description: 'Supplications for morning and evening protection',
        icon: 'sunny',
        category: 'Morning & Evening',
        subSubCategories: [
          {
            id: 'morning-remembrance',
            name: 'Morning Remembrance',
            description: 'Duas to recite after Fajr prayer until sunrise',
            category: 'Morning Remembrance',
            duas: [
              {
                id: 'morning-1',
                title: 'Ayat al-Kursi',
                arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
                transliteration: 'Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum. La ta\'khudhuhu sinatun wa la nawm...',
                translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep...',
                category: 'Morning Remembrance',
                occasion: 'Morning protection',
                reference: 'Quran 2:255',
                repetitions: 1,
              },
              {
                id: 'morning-2',
                title: 'Seeking Allah\'s Protection',
                arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
                transliteration: 'A\'udhu billahi min ash-shaytani\'r-rajim',
                translation: 'I seek refuge in Allah from Satan, the accursed.',
                category: 'Morning Remembrance',
                occasion: 'Protection from evil',
                reference: 'Quran 16:98',
                repetitions: 3,
              },
            ],
          },
          {
            id: 'evening-remembrance',
            name: 'Evening Remembrance',
            description: 'Duas to recite after Maghrib prayer',
            category: 'Evening Remembrance',
            duas: [
              {
                id: 'evening-1',
                title: 'Evening Protection',
                arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
                transliteration: 'Amsayna wa amsa\'l-mulku lillahi wal-hamdu lillah',
                translation: 'We have reached the evening and at this very time unto Allah belongs all sovereignty, and all praise is for Allah.',
                category: 'Evening Remembrance',
                occasion: 'Evening gratitude',
                reference: 'Muslim',
                repetitions: 1,
              },
            ],
          },
        ],
      },
      {
        id: 'prayer-supplications',
        name: 'Prayer Supplications',
        description: 'Duas related to the five daily prayers',
        icon: 'moon',
        category: 'Prayer Supplications',
        subSubCategories: [
          {
            id: 'before-prayer',
            name: 'Before Prayer',
            description: 'Supplications to recite before starting prayer',
            category: 'Before Prayer',
            duas: [
              {
                id: 'before-prayer-1',
                title: 'Opening Supplication',
                arabic: 'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ',
                transliteration: 'Allahumma ba\'id bayni wa bayna khatayaya',
                translation: 'O Allah, distance me from my sins as You have distanced the east from the west.',
                category: 'Before Prayer',
                occasion: 'Opening prayer',
                reference: 'Bukhari, Muslim',
                repetitions: 1,
              },
            ],
          },
          {
            id: 'after-prayer',
            name: 'After Prayer',
            description: 'Supplications to recite after completing prayer',
            category: 'After Prayer',
            duas: [
              {
                id: 'after-prayer-1',
                title: 'Seeking Forgiveness',
                arabic: 'أَسْتَغْفِرُ اللَّهَ',
                transliteration: 'Astaghfirullah',
                translation: 'I seek forgiveness from Allah.',
                category: 'After Prayer',
                occasion: 'After prayer',
                reference: 'Muslim',
                repetitions: 3,
              },
            ],
          },
        ],
      },
    ],
  },
];