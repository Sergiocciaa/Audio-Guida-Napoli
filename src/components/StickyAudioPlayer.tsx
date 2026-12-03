import { BookOpen, Pause, Play, Square } from 'lucide-react';
import { AudioTrack, PlaybackRate } from '../hooks/useAudioGuide';
import { SoundWave } from './SoundWave';

interface StickyAudioPlayerProps {
  track: AudioTrack;
  isPlaying: boolean;
  isPaused: boolean;
  rate: PlaybackRate;
  currentSentenceIndex: number;
  totalSentences: number;
  onTogglePlayPause: () => void;
  onStop: () => void;
  onChangeRate: (rate: PlaybackRate) => void;
  onOpenTranscript: () => void;
}

const RATES: PlaybackRate[] = [0.8, 1, 1.2];

export function StickyAudioPlayer({
  track,
  isPlaying,
  isPaused,
  rate,
  currentSentenceIndex,
  totalSentences,
  onTogglePlayPause,
  onStop,
  onChangeRate,
  onOpenTranscript,
}: StickyAudioPlayerProps) {
  const progress =
    totalSentences > 0 ? Math.min(1, (currentSentenceIndex + 1) / totalSentences) : 0;

  return (
    <aside
      aria-label="Lettore audioguida"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-t border-[#DED7C8] shadow-[0_-6px_28px_rgba(15,76,129,0.1)]"
    >
      {/* GPU-composited progress indicator */}
      <div className="w-full h-[3px] bg-[#E8E2D5] overflow-hidden" aria-hidden="true">
        <div
          className={`h-full origin-left transition-transform duration-300 ease-out ${
            track.kind === 'food' ? 'bg-[#C25934]' : 'bg-[#0F4C81]'
          }`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4">
          {/* Track info + mobile transcript trigger */}
          <div className="flex items-center justify-between gap-2 min-w-0 flex-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  track.kind === 'food'
                    ? 'bg-[#C25934]/12 text-[#C25934]'
                    : 'bg-[#0F4C81]/10 text-[#0F4C81]'
                }`}
              >
                <SoundWave isPlaying={isPlaying} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#181A1F] truncate">{track.title}</p>
                <p className="text-[11px] text-[#5A5D66] truncate hidden sm:block">
                  {track.subtitle} · {isPlaying ? 'In ascolto' : isPaused ? 'In pausa' : 'Completato'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenTranscript}
              className="sm:hidden min-h-[36px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C81] bg-[#0F4C81]/8 active:bg-[#0F4C81]/15 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Leggi il testo</span>
            </button>
          </div>

          {/* Playback Controls + Speed + Desktop Transcript */}
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onTogglePlayPause}
                aria-label={isPlaying ? 'Metti in pausa' : 'Riproduci'}
                className="min-h-[44px] min-w-[44px] px-3.5 rounded-full bg-[#0F4C81] hover:bg-[#0A3760] text-white inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors shadow-sm cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                    <span className="hidden md:inline whitespace-nowrap">Pausa</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current ml-0.5 shrink-0" aria-hidden="true" />
                    <span className="hidden md:inline whitespace-nowrap">
                      {isPaused ? 'Riprendi' : 'Riascolta'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onStop}
                aria-label="Ferma e chiudi lettore"
                title="Stop"
                className="min-h-[44px] min-w-[44px] rounded-full border border-[#DDD5C7] bg-white hover:bg-[#EFEAE0] text-[#181A1F] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              </button>
            </div>

            <div
              role="group"
              aria-label="Velocità di riproduzione"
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
                    className={`min-h-[38px] sm:min-h-[36px] px-2.5 rounded-md text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

            <button
              type="button"
              onClick={onOpenTranscript}
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#0F4C81]/25 bg-white hover:bg-[#0F4C81]/5 text-[#0F4C81] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Leggi il testo</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
