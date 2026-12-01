import type { Language, LocalizedText } from '@/types';

export function pickText(text: LocalizedText, language: Language): string {
  return language === 'bn' ? text.bn : text.en;
}

export function formatLocalizedNumber(num: number, language: Language): string {
  if (language === 'bn') {
    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(num)
      .split('')
      .map((ch) => (ch >= '0' && ch <= '9' ? bengaliDigits[Number(ch)] : ch))
      .join('');
  }
  return String(num);
}
