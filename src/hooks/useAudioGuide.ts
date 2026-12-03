import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Monument } from '../data/monuments';
import { FoodSpot } from '../data/restaurants';

export type PlaybackRate = 0.8 | 1 | 1.2;

export interface AudioTrack {
  id: string;
  title: string;
  subtitle: string;
  audioText: string;
  kind: 'monument' | 'food';
  monument?: Monument;
  foodSpot?: FoodSpot;
}

export function monumentToTrack(monument: Monument): AudioTrack {
  return {
    id: `monument:${monument.id}`,
    title: monument.name,
    subtitle: monument.zone,
    audioText: monument.audioText,
    kind: 'monument',
    monument,
  };
}

export function foodToTrack(food: FoodSpot): AudioTrack {
  return {
    id: `food:${food.id}`,
    title: food.name,
    subtitle: `${food.category} · ${food.zone}`,
    audioText: food.audioText,
    kind: 'food',
    foodSpot: food,
  };
}

export function splitIntoSentences(text: string): string[] {
  const matches = text.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  if (!matches) return [text];
  return matches.map((s) => s.trim()).filter(Boolean);
}

export function estimateDurationLabel(text: string): string {
  const words = text.trim().split(/\s+/).length;
  // Average guided Italian narration speed ~ 135 words/min
  const totalSeconds = Math.max(25, Math.round((words / 135) * 60));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs} s`;
  if (secs < 10) return `${mins} min`;
  return `${mins} min ${secs} s`;
}

function scoreItalianVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('it')) return -1;

  let score = 0;
  if (lang === 'it-it' || lang === 'it_it') score += 40;
  else score += 20;

  const name = voice.name.toLowerCase();
  if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 50;
  if (name.includes('google')) score += 45;
  if (name.includes('enhanced') || name.includes('premium') || name.includes('siri')) score += 38;
  if (
    name.includes('alice') ||
    name.includes('federica') ||
    name.includes('elsa') ||
    name.includes('isabella') ||
    name.includes('paola') ||
    name.includes('cosimo') ||
    name.includes('luca')
  ) {
    score += 30;
  }
  if (!voice.localService) score += 10;
  if (name.includes('espeak') || name.includes('compact')) score -= 25;
  if (voice.default) score += 5;

  return score;
}

function pickBestItalianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -1;

  for (const voice of voices) {
    const s = scoreItalianVoice(voice);
    if (s > bestScore) {
      bestScore = s;
      best = voice;
    }
  }
  return best;
}

export interface AudioGuideState {
  activeTrack: AudioTrack | null;
  isPlaying: boolean;
  isPaused: boolean;
  rate: PlaybackRate;
  sentences: string[];
  currentSentenceIndex: number;
  selectedVoiceName: string | null;
  isSpeechSupported: boolean;
  playTrack: (track: AudioTrack, startIndex?: number) => void;
  togglePlayPause: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setRate: (newRate: PlaybackRate) => void;
  jumpToSentence: (index: number) => void;
}

export function useAudioGuide(): AudioGuideState {
  const isSpeechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const [activeTrack, setActiveTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRateState] = useState<PlaybackRate>(1);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [bestVoice, setBestVoice] = useState<SpeechSynthesisVoice | null>(null);

  const sessionRef = useRef(0);
  const rateRef = useRef<PlaybackRate>(1);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const activeTrackRef = useRef<AudioTrack | null>(null);
  const sentencesRef = useRef<string[]>([]);
  const currentIndexRef = useRef(0);
  const isPausedRef = useRef(false);

  const sentences = useMemo(() => {
    if (!activeTrack) return [];
    return splitIntoSentences(activeTrack.audioText);
  }, [activeTrack]);

  useEffect(() => {
    sentencesRef.current = sentences;
  }, [sentences]);

  useEffect(() => {
    if (!isSpeechSupported) return;

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const chosen = pickBestItalianVoice(voices);
      voiceRef.current = chosen;
      setBestVoice(chosen);
    };

    updateVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices);
    };
  }, [isSpeechSupported]);

  useEffect(() => {
    return () => {
      sessionRef.current += 1;
      if (isSpeechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSpeechSupported]);

  const speakSentenceAt = useCallback(
    (track: AudioTrack, sentenceList: string[], index: number, sessionId: number) => {
      if (!isSpeechSupported) return;
      if (sessionRef.current !== sessionId) return;

      if (index >= sentenceList.length) {
        setIsPlaying(false);
        setIsPaused(false);
        isPausedRef.current = false;
        setCurrentSentenceIndex(0);
        currentIndexRef.current = 0;
        return;
      }

      setCurrentSentenceIndex(index);
      currentIndexRef.current = index;

      const utterance = new SpeechSynthesisUtterance(sentenceList[index]);
      utterance.lang = 'it-IT';
      utterance.rate = rateRef.current;
      utterance.pitch = 1;
      if (voiceRef.current) {
        utterance.voice = voiceRef.current;
      }

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return;
        if (isPausedRef.current) return;
        speakSentenceAt(track, sentenceList, index + 1, sessionId);
      };

      utterance.onerror = (event) => {
        if (sessionRef.current !== sessionId) return;
        if (event.error === 'interrupted' || event.error === 'canceled') return;
        setIsPlaying(false);
        setIsPaused(false);
        isPausedRef.current = false;
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSpeechSupported]
  );

  const playTrack = useCallback(
    (track: AudioTrack, startIndex = 0) => {
      if (activeTrackRef.current?.id === track.id && startIndex === 0 && (isPlaying || isPaused)) {
        if (isPaused) {
          isPausedRef.current = false;
          setIsPaused(false);
          setIsPlaying(true);
          if (isSpeechSupported) {
            if (window.speechSynthesis.paused) {
              window.speechSynthesis.resume();
            } else {
              const newSession = ++sessionRef.current;
              const list = splitIntoSentences(track.audioText);
              window.speechSynthesis.cancel();
              speakSentenceAt(track, list, currentIndexRef.current, newSession);
            }
          }
          return;
        }
        isPausedRef.current = true;
        setIsPaused(true);
        setIsPlaying(false);
        if (isSpeechSupported && window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
        }
        return;
      }

      const newSession = ++sessionRef.current;
      if (isSpeechSupported) {
        window.speechSynthesis.cancel();
      }

      const list = splitIntoSentences(track.audioText);
      const clampedStart = Math.max(0, Math.min(startIndex, list.length - 1));

      activeTrackRef.current = track;
      sentencesRef.current = list;
      currentIndexRef.current = clampedStart;
      isPausedRef.current = false;

      setActiveTrack(track);
      setCurrentSentenceIndex(clampedStart);
      setIsPaused(false);
      setIsPlaying(true);

      if (isSpeechSupported) {
        window.setTimeout(() => {
          if (sessionRef.current === newSession) {
            speakSentenceAt(track, list, clampedStart, newSession);
          }
        }, 40);
      }
    },
    [isPaused, isPlaying, isSpeechSupported, speakSentenceAt]
  );

  const pause = useCallback(() => {
    if (!activeTrackRef.current) return;
    isPausedRef.current = true;
    setIsPaused(true);
    setIsPlaying(false);
    if (isSpeechSupported && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
  }, [isSpeechSupported]);

  const resume = useCallback(() => {
    const track = activeTrackRef.current;
    if (!track) return;
    isPausedRef.current = false;
    setIsPaused(false);
    setIsPlaying(true);

    if (isSpeechSupported) {
      if (window.speechSynthesis.paused && window.speechSynthesis.speaking) {
        window.speechSynthesis.resume();
      } else {
        const newSession = ++sessionRef.current;
        window.speechSynthesis.cancel();
        speakSentenceAt(track, sentencesRef.current, currentIndexRef.current, newSession);
      }
    }
  }, [isSpeechSupported, speakSentenceAt]);

  const togglePlayPause = useCallback(() => {
    const track = activeTrackRef.current;
    if (!track) return;

    if (isPlaying) {
      pause();
    } else if (isPaused) {
      resume();
    } else {
      playTrack(track, 0);
    }
  }, [isPaused, isPlaying, pause, playTrack, resume]);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    if (isSpeechSupported) {
      window.speechSynthesis.cancel();
    }
    activeTrackRef.current = null;
    isPausedRef.current = false;
    currentIndexRef.current = 0;
    setActiveTrack(null);
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentSentenceIndex(0);
  }, [isSpeechSupported]);

  const setRate = useCallback(
    (newRate: PlaybackRate) => {
      rateRef.current = newRate;
      setRateState(newRate);

      const track = activeTrackRef.current;
      if (track && isPlaying && !isPausedRef.current && isSpeechSupported) {
        const newSession = ++sessionRef.current;
        window.speechSynthesis.cancel();
        window.setTimeout(() => {
          if (sessionRef.current === newSession) {
            speakSentenceAt(track, sentencesRef.current, currentIndexRef.current, newSession);
          }
        }, 40);
      }
    },
    [isPlaying, isSpeechSupported, speakSentenceAt]
  );

  const jumpToSentence = useCallback(
    (index: number) => {
      const track = activeTrackRef.current;
      if (!track) return;
      const newSession = ++sessionRef.current;
      if (isSpeechSupported) {
        window.speechSynthesis.cancel();
      }
      isPausedRef.current = false;
      setIsPaused(false);
      setIsPlaying(true);
      setCurrentSentenceIndex(index);
      currentIndexRef.current = index;
      if (isSpeechSupported) {
        window.setTimeout(() => {
          if (sessionRef.current === newSession) {
            speakSentenceAt(track, sentencesRef.current, index, newSession);
          }
        }, 40);
      }
    },
    [isSpeechSupported, speakSentenceAt]
  );

  return {
    activeTrack,
    isPlaying,
    isPaused,
    rate,
    sentences,
    currentSentenceIndex,
    selectedVoiceName: bestVoice?.name ?? null,
    isSpeechSupported,
    playTrack,
    togglePlayPause,
    pause,
    resume,
    stop,
    setRate,
    jumpToSentence,
  };
}
