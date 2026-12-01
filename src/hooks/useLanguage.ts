import { useCallback } from 'react';
import { useBuscode } from '@/features/progress/BuscodeContext';
import { formatLocalizedNumber, pickText } from '@/lib/localization';
import type { LocalizedText } from '@/types';

export function useLanguage() {
  const { state, setLanguage } = useBuscode();

  const text = useCallback(
    (entry: LocalizedText) => pickText(entry, state.language),
    [state.language]
  );

  const num = useCallback(
    (value: number) => formatLocalizedNumber(value, state.language),
    [state.language]
  );

  return {
    language: state.language,
    setLanguage,
    text,
    num,
  };
}
