import { useEffect, useMemo, useRef } from 'react';
import { ExternalLink, MapPin, Pause, Play, Volume2, X } from 'lucide-react';
import { FoodSpot } from '../data/restaurants';
import {
  estimateDurationLabel,
  PlaybackRate,
  splitIntoSentences,
} from '../hooks/useAudioGuide';
import { getGoogleMapsUrl } from './FoodCard';
import { SoundWave } from './SoundWave';

interface FoodDetailModalProps {
  food: FoodSpot | null;
  isActiveFood: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  rate: PlaybackRate;
  currentSentenceIndex: number;
  isSpeechSupported: boolean;
  onClose: () => void;
  onPlayFromSentence: (food: FoodSpot, sentenceIndex: number) => void;
  onTogglePlayPause: () => void;
  onChangeRate: (rate: PlaybackRate) => void;
}

const RATES: PlaybackRate[] = [0.8, 1, 1.2];

export function FoodDetailModal({
  food,
  isActiveFood,
  isPlaying,
  isPaused,
  rate,
  currentSentenceIndex,
  isSpeechSupported,
  onClose,
  onPlayFromSentence,
  onTogglePlayPause,
  onChangeRate,
}: FoodDetailModalProps) {
  const activeSentenceRef = useRef<HTMLButtonElement | null>(null);

  const sentences = useMemo(() => {
    if (!food) return [];
    return splitIntoSentences(food.audioText);
  }, [food]);

  useEffect(() => {
    if (!food) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [food, onClose]);

  useEffect(() => {
    if (isActiveFood && isPlaying && activeSentenceRef.current) {
      activeSentenceRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [currentSentenceIndex, isActiveFood, isPlaying]);

  if (!food) return null;

  const formattedOrder = String(food.order).padStart(2, '0');
  const durationLabel = estimateDurationLabel(food.audioText);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] bg-[#FAF8F4] rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#E5DEC9] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#D6CEBE]" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-7 pt-4 sm:pt-6 pb-4 border-b border-[#E6DFD3] flex items-start justify-between gap-4 bg-white/75">
          <div className="min-w-0">
            <div className="flex items-center flex-wrap gap-2 text-xs text-[#6B6E76] tabular-nums mb-1.5">
              <span className="font-semibold text-[#C25934]">Locale {formattedOrder}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0F4C81]">{food.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#181A1F]">{food.priceRange}</span>
              <span aria-hidden="true">·</span>
              <span>{durationLabel}</span>
            </div>
            <h2
              id="food-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#181A1F] leading-tight text-balance"
            >
              {food.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C81]">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{food.address}</span>
              </p>
              <a
                href={getGoogleMapsUrl(food.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C25934] hover:underline"
              >
                <span>Apri su Google Maps</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi scheda gastronomica"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-1 rounded-full text-[#5A5D66] hover:text-[#181A1F] hover:bg-[#EFEAE0] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Gastronomic Details + Synchronized Transcript */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-5">
          {!isSpeechSupported && (
            <div className="p-3.5 rounded-xl bg-[#C25934]/10 border border-[#C25934]/25 text-xs text-[#8C3618] leading-relaxed">
              La sintesi vocale automatica non è supportata da questo browser. Puoi leggere la
              storia del locale e i consigli gastronomici qui sotto.
            </div>
          )}

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 border-b border-[#E6DFD3] text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#767880]">
                Piatto simbolo da non perdere
              </dt>
              <dd className="mt-1 text-[#181A1F] font-semibold">{food.signatureDish}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#767880]">
                Zona dell’itinerario
              </dt>
              <dd className="mt-1 text-[#32353D]">{food.zone}</dd>
            </div>
          </dl>

          <div className="rounded-xl bg-[#F3EFE6] border border-[#E4DCCD] p-4 space-y-1.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C25934]">
              Consiglio pratico
            </h3>
            <p className="text-sm text-[#2E3138] leading-relaxed">{food.practicalTip}</p>
          </div>

          <section aria-label="Racconto gastronomico sincronizzato" className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81]">
                Atmosfera e storia del piatto
              </h3>
              <span className="text-[11px] text-[#6B6E76]">
                Tocca una frase per ascoltare da quel punto
              </span>
            </div>

            <div className="space-y-2 text-[16px] leading-[1.75] text-[#22252A] max-w-prose">
              {sentences.map((sentence, idx) => {
                const isSpokenNow =
                  isActiveFood && (isPlaying || isPaused) && idx === currentSentenceIndex;
                return (
                  <button
                    key={idx}
                    ref={isSpokenNow ? activeSentenceRef : null}
                    type="button"
                    onClick={() => onPlayFromSentence(food, idx)}
                    title="Tocca per ascoltare da questa frase"
                    className={`block w-full text-left rounded-lg px-2.5 py-1.5 -mx-2.5 transition-colors cursor-pointer ${
                      isSpokenNow
                        ? 'bg-[#0F4C81]/12 text-[#0F4C81] font-medium'
                        : 'hover:bg-[#EFEAE0]/70'
                    }`}
                  >
                    {sentence}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Bottom Audio Controls */}
        <div className="px-5 sm:px-7 py-3.5 border-t border-[#E6DFD3] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (isActiveFood) {
                  onTogglePlayPause();
                } else {
                  onPlayFromSentence(food, 0);
                }
              }}
              className="min-h-[44px] px-5 rounded-full bg-[#0F4C81] hover:bg-[#0A3760] text-white inline-flex items-center gap-2 text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              {isActiveFood && isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>Metti in pausa</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current ml-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isActiveFood && isPaused ? 'Riprendi audio' : 'Ascolta racconto'}
                  </span>
                </>
              )}
            </button>

            {isActiveFood && isPlaying && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C81]">
                <SoundWave isPlaying={true} />
                <span className="hidden xs:inline">Voce attiva</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[#6B6E76] hidden sm:block" aria-hidden="true" />
            <div
              role="group"
              aria-label="Velocità voce"
              className="inline-flex items-center p-0.5 rounded-lg bg-[#EFEAE0] border border-[#E2DACB]"
            >
              {RATES.map((r) => {
                const active = rate === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => onChangeRate(r)}
                    aria-pressed={active}
                    className={`min-h-[36px] px-2.5 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F4C81] shadow-xs'
                        : 'text-[#5A5D66] hover:text-[#181A1F]'
                    }`}
                  >
                    {r}x
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
