import { useCallback, useEffect, useState } from 'react';
import { isSpeechSupported, soundEngine, speakNarration, stopSpeech } from '@/lib/sound';
import type { Language, SoundPreferences } from '@/types';

export function useSound(sound: SoundPreferences, language: Language) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    soundEngine.setAmbience(sound.ambienceEnabled);
    return () => {
      soundEngine.setAmbience(false);
    };
  }, [sound.ambienceEnabled]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const playClick = useCallback(() => {
    soundEngine.playEffect('click', sound.effectsEnabled);
  }, [sound.effectsEnabled]);

  const playScan = useCallback(() => {
    soundEngine.playEffect('scan', sound.effectsEnabled);
  }, [sound.effectsEnabled]);

  const playSuccess = useCallback(() => {
    soundEngine.playEffect('success', sound.effectsEnabled);
  }, [sound.effectsEnabled]);

  const playError = useCallback(() => {
    soundEngine.playEffect('error', sound.effectsEnabled);
  }, [sound.effectsEnabled]);

  const playComplete = useCallback(() => {
    soundEngine.playEffect('complete', sound.effectsEnabled);
  }, [sound.effectsEnabled]);

  const speak = useCallback(
    (text: string) => {
      if (isSpeaking) {
        stopSpeech();
        setIsSpeaking(false);
        return;
      }
      speakNarration(text, language, setIsSpeaking);
    },
    [isSpeaking, language]
  );

  const stop = useCallback(() => {
    stopSpeech();
    setIsSpeaking(false);
  }, []);

  return {
    isSpeaking,
    speechSupported: isSpeechSupported(),
    playClick,
    playScan,
    playSuccess,
    playError,
    playComplete,
    speak,
    stop,
  };
}
