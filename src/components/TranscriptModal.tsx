import { useEffect, useMemo, useRef } from 'react';
import { ExternalLink, MapPin, Pause, Play, Utensils, Volume2, X } from 'lucide-react';
import { Monument } from '../data/monuments';
import { FOOD_SPOTS, FoodSpot } from '../data/restaurants';
import {
  estimateDurationLabel,
  PlaybackRate,
  splitIntoSentences,
} from '../hooks/useAudioGuide';
import { getGoogleMapsUrl } from './FoodCard';
import { SoundWave } from './SoundWave';

interface TranscriptModalProps {
  monument: Monument | null;
  activeTrackId: string | null;
  isPlaying: boolean;
  isPaused: boolean;
  rate: PlaybackRate;
  currentSentenceIndex: number;
  isSpeechSupported: boolean;
  onClose: () => void;
  onPlayFromSentence: (monument: Monument, sentenceIndex: number) => void;
  onPlayNearbyFood: (food: FoodSpot) => void;
  onTogglePlayPause: () => void;
  onChangeRate: (rate: PlaybackRate) => void;
}

const RATES: PlaybackRate[] = [0.8, 1, 1.2];

function findNearbyFoodSpots(monument: Monument): FoodSpot[] {
  const inSameZone = FOOD_SPOTS.filter((spot) => spot.zone === monument.zone);
  const subTokens = monument.subLocation
    .toLowerCase()
    .split(/[\s,.'’]+/)
    .filter((t) => t.length > 3 && !['piazza', 'corso', 'largo', 'napoli', 'zona'].includes(t));

  const scored = inSameZone.map((spot) => {
    const haystack = `${spot.address} ${spot.name} ${spot.audioText}`.toLowerCase();
    let score = 0;
    for (const token of subTokens) {
      if (haystack.includes(token)) score += 2;
    }
    return { spot, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 2).map((entry) => entry.spot);
}

export function TranscriptModal({
  monument,
  activeTrackId,
  isPlaying,
  isPaused,
  rate,
  currentSentenceIndex,
  isSpeechSupported,
  onClose,
  onPlayFromSentence,
  onPlayNearbyFood,
  onTogglePlayPause,
  onChangeRate,
}: TranscriptModalProps) {
  const activeSentenceRef = useRef<HTMLButtonElement | null>(null);

  const isActiveMonument = Boolean(monument && activeTrackId === `monument:${monument.id}`);

  const sentences = useMemo(() => {
    if (!monument) return [];
    return splitIntoSentences(monument.audioText);
  }, [monument]);

  const nearbySpots = useMemo(() => {
    if (!monument) return [];
    return findNearbyFoodSpots(monument);
  }, [monument]);

  useEffect(() => {
    if (!monument) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [monument, onClose]);

  useEffect(() => {
    if (isActiveMonument && isPlaying && activeSentenceRef.current) {
      activeSentenceRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [currentSentenceIndex, isActiveMonument, isPlaying]);

  if (!monument) return null;

  const formattedOrder = String(monument.order).padStart(2, '0');
  const durationLabel = estimateDurationLabel(monument.audioText);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="transcript-modal-title"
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
              <span className="font-semibold text-[#C25934]">Tappa {formattedOrder}</span>
              <span aria-hidden="true">·</span>
              <span>{monument.zone}</span>
              <span aria-hidden="true">·</span>
              <span>{durationLabel}</span>
            </div>
            <h2
              id="transcript-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#181A1F] leading-tight text-balance"
            >
              {monument.name}
            </h2>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C81]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{monument.subLocation}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi scheda culturale"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-1 rounded-full text-[#5A5D66] hover:text-[#181A1F] hover:bg-[#EFEAE0] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Cultural Profile + Synchronized Transcript Body + Nearby Food */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-6">
          {!isSpeechSupported && (
            <div className="p-3.5 rounded-xl bg-[#C25934]/10 border border-[#C25934]/25 text-xs text-[#8C3618] leading-relaxed">
              La sintesi vocale automatica non è supportata da questo browser. Puoi leggere la
              scheda culturale completa e il racconto della guida qui sotto.
            </div>
          )}

          {/* Historical & Artistic Dossier */}
          <section aria-label="Inquadramento storico e artistico" className="space-y-4">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 border-b border-[#E6DFD3] text-sm">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#767880]">
                  Epoca e stile
                </dt>
                <dd className="mt-1 text-[#181A1F] font-medium">{monument.era}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#767880]">
                  Artefici e protagonisti
                </dt>
                <dd className="mt-1 text-[#32353D]">{monument.keyFigures}</dd>
              </div>
            </dl>

            {/* Key Cultural Highlights */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81] mb-2.5">
                Elementi di rilievo
              </h3>
              <ul className="divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]">
                {monument.highlights.map((item, idx) => (
                  <li key={idx} className="py-2.5 flex items-baseline gap-3 text-sm text-[#2A2D34]">
                    <span className="text-xs font-semibold text-[#C25934] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cultural Curiosity & Tradition */}
            <div className="rounded-xl bg-[#F3EFE6] border border-[#E4DCCD] p-4 space-y-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C25934]">
                Storia, tradizione e curiosità
              </h3>
              <p className="text-sm text-[#2E3138] leading-relaxed">
                {monument.culturalCuriosity}
              </p>
            </div>

            {/* Historical Traveler Literary Quote */}
            {monument.literaryQuote && (
              <figure className="py-4 border-y border-[#E6DFD3] text-center px-2">
                <blockquote className="font-serif italic text-lg sm:text-xl text-[#181A1F] leading-relaxed">
                  «{monument.literaryQuote.text}»
                </blockquote>
                <figcaption className="mt-2 text-xs font-medium tracking-wide text-[#6B6E76]">
                  — {monument.literaryQuote.author}
                </figcaption>
              </figure>
            )}
          </section>

          {/* Synchronized Spoken Guide Transcript */}
          <section aria-label="Trascrizione dell'audioguida" className="space-y-2.5 pt-1">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81]">
                Racconto della guida
              </h3>
              <span className="text-[11px] text-[#6B6E76]">
                Tocca una frase per ascoltare da quel punto
              </span>
            </div>

            <div className="space-y-2 text-[16px] leading-[1.75] text-[#22252A] max-w-prose">
              {sentences.map((sentence, idx) => {
                const isSpokenNow =
                  isActiveMonument && (isPlaying || isPaused) && idx === currentSentenceIndex;
                return (
                  <button
                    key={idx}
                    ref={isSpokenNow ? activeSentenceRef : null}
                    type="button"
                    onClick={() => onPlayFromSentence(monument, idx)}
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

          {/* Smart Connection: Pausa Golosa nelle Vicinanze */}
          {nearbySpots.length > 0 && (
            <section
              aria-label="Pausa golosa nelle vicinanze"
              className="pt-4 border-t border-[#E6DFD3] space-y-3"
            >
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#C25934] shrink-0" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C25934]">
                  Pausa golosa nelle vicinanze
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {nearbySpots.map((spot) => {
                  const isSpotActive = activeTrackId === `food:${spot.id}`;
                  const isSpotPlaying = isSpotActive && isPlaying;
                  return (
                    <div
                      key={spot.id}
                      className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${
                        isSpotActive
                          ? 'bg-[#FBF6F1] border-[#C25934]'
                          : 'bg-white border-[#E6DFD3]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#6B6E76] tabular-nums">
                          <span className="font-medium text-[#0F4C81] truncate">
                            {spot.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#181A1F]">{spot.priceRange}</span>
                        </div>
                        <h4 className="mt-1 font-serif text-base font-semibold text-[#181A1F] leading-snug">
                          {spot.name}
                        </h4>
                        <p className="mt-1 text-xs text-[#4A4D56] leading-snug">
                          <span className="font-medium text-[#181A1F]">Da provare:</span>{' '}
                          {spot.signatureDish}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFEAE0]">
                        <button
                          type="button"
                          onClick={() => onPlayNearbyFood(spot)}
                          className={`min-h-[38px] px-2.5 -ml-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            isSpotPlaying
                              ? 'text-[#C25934] bg-[#C25934]/10'
                              : 'text-[#0F4C81] hover:bg-[#0F4C81]/8'
                          }`}
                        >
                          {isSpotPlaying ? (
                            <>
                              <Pause className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                              <span>In ascolto</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                              <span>Ascolta</span>
                            </>
                          )}
                        </button>

                        <a
                          href={getGoogleMapsUrl(spot.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] px-2 -mr-1 rounded-lg inline-flex items-center gap-1 text-xs font-medium text-[#5A5D66] hover:text-[#0F4C81] transition-colors"
                        >
                          <span>Google Maps</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Pinned Bottom Audio Controls */}
        <div className="px-5 sm:px-7 py-3.5 border-t border-[#E6DFD3] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (isActiveMonument) {
                  onTogglePlayPause();
                } else {
                  onPlayFromSentence(monument, 0);
                }
              }}
              className="min-h-[44px] px-5 rounded-full bg-[#0F4C81] hover:bg-[#0A3760] text-white inline-flex items-center gap-2 text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              {isActiveMonument && isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>Metti in pausa</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current ml-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isActiveMonument && isPaused ? 'Riprendi audio' : 'Ascolta spiegazione'}
                  </span>
                </>
              )}
            </button>

            {isActiveMonument && isPlaying && (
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
