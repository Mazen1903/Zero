import { ZikrSeries, ZikrCategory } from '@/shared/types/supplications';
import { DAILY_SUPPLICATIONS } from './daily-supplications';
import { HADITH_SUPPLICATIONS } from './hadith-supplications';
import { QURANIC_SUPPLICATIONS } from './quranic-supplications';

// Combine all supplications
export const ZIKR_SERIES: ZikrSeries[] = [
  ...DAILY_SUPPLICATIONS,
  ...HADITH_SUPPLICATIONS,
  ...QURANIC_SUPPLICATIONS,
];