import { BookOpen, MapPin, Pause, Play } from 'lucide-react';
import { Monument } from '../data/monuments';
import { estimateDurationLabel } from '../hooks/useAudioGuide';
import { MonumentImage } from './MonumentImage';
import { SoundWave } from './SoundWave';

interface MonumentCardProps {
  monument: Monument;
  isActive: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  onPlay: (monument: Monument) => void;
  onOpenTranscript: (monument: Monument) => void;
}

export function MonumentCard({
  monument,
  isActive,
  isPlaying,
  isPaused,
  onPlay,
  onOpenTranscript,
}: MonumentCardProps) {
  const formattedOrder = String(monument.order).padStart(2, '0');
  const durationLabel = estimateDurationLabel(monument.audioText);

  return (
    <article
      className={`group flex flex-col rounded-2xl overflow-hidden transition-all duration-200 ${
        isActive
          ? 'bg-[#F4F8FB] border-2 border-[#0F4C81] shadow-[0_8px_28px_rgba(15,76,129,0.12)]'
          : 'bg-white border border-[#E6DFD3] hover:border-[#C7BFA9] shadow-[0_2px_10px_rgba(24,26,31,0.03)]'
      }`}
    >
      {/* Clickable Panoramic Photo */}
      <button
        type="button"
        onClick={() => onPlay(monument)}
        aria-label={
          isActive && isPlaying
            ? `Metti in pausa l'audioguida di ${monument.name}`
            : `Ascolta l'audioguida di ${monument.name}`
        }
        className="relative w-full aspect-[16/10] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C81] cursor-pointer"
      >
        <MonumentImage
          keyword={monument.imageKeyword}
          title={monument.name}
          archetype={monument.archetype}
        />

        {/* Measured contrast scrim */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

        {/* Active Playback Equalizer State on Image */}
        {isActive && (
          <div className="absolute top-3 left-3 z-30 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0F4C81]/95 text-white text-xs font-medium shadow-sm">
            <SoundWave isPlaying={isPlaying} className="text-[#F5C56B]" />
            <span>{isPlaying ? 'In riproduzione' : isPaused ? 'In pausa' : 'Selezionato'}</span>
          </div>
        )}

        {/* Prominent Play / Pause Overlay Control */}
        <div className="absolute inset-x-4 bottom-3.5 z-30 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/95 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#F5C56B] shrink-0" aria-hidden="true" />
            <span className="truncate">{monument.subLocation}</span>
          </span>

          <span
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 rounded-full font-medium text-xs transition-transform duration-150 group-hover:scale-105 shrink-0 shadow-md ${
              isActive && isPlaying
                ? 'bg-[#C25934] text-white'
                : 'bg-white/95 text-[#0F4C81] group-hover:bg-white'
            }`}
          >
            {isActive && isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">Pausa</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current shrink-0 ml-0.5" aria-hidden="true" />
                <span className="whitespace-nowrap">Ascolta</span>
              </>
            )}
          </span>
        </div>
      </button>

      {/* Card Editorial Content */}
      <div className="flex-1 flex flex-col p-5 gap-3">
        {/* Clean Unboxed Metadata (Zero Pills) */}
        <div className="flex items-center gap-2 text-xs text-[#6B6E76] tabular-nums">
          <span className="font-semibold text-[#C25934]">{formattedOrder}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{monument.zone}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">{durationLabel}</span>
        </div>

        <h2 className="font-serif text-xl font-semibold text-[#181A1F] leading-snug text-balance">
          {monument.name}
        </h2>

        <p className="text-sm text-[#4A4D56] leading-relaxed">
          {monument.visualDescription}
        </p>

        {/* Rich Cultural Context Block */}
        <dl className="pt-3 border-t border-[#EFEAE0] space-y-2 text-xs">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#767880] font-medium shrink-0">Epoca</dt>
            <dd className="text-[#181A1F] font-medium text-right truncate">{monument.era}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#767880] font-medium shrink-0">Protagonisti</dt>
            <dd className="text-[#3C4048] text-right truncate">{monument.keyFigures}</dd>
          </div>
        </dl>

        {/* Cultural Highlight & Curiosity Preview */}
        <div className="pt-2.5 border-t border-[#F4EFE6] text-xs leading-relaxed text-[#5A5D66] flex-1 space-y-1.5">
          <p className="text-[#181A1F] font-medium line-clamp-1">
            Da notare: <span className="font-normal text-[#4A4D56]">{monument.highlights[0]}</span>
          </p>
          <p className="line-clamp-2">
            <span className="font-semibold text-[#C25934]">Curiosità: </span>
            {monument.culturalCuriosity}
          </p>
        </div>

        {/* Bottom Interactive Row */}
        <div className="pt-3 mt-1 border-t border-[#EFEAE0] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onPlay(monument)}
            className={`min-h-[44px] px-3 -ml-2 rounded-lg inline-flex items-center gap-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isActive && isPlaying
                ? 'text-[#C25934] hover:bg-[#C25934]/10'
                : 'text-[#0F4C81] hover:bg-[#0F4C81]/8'
            }`}
          >
            {isActive && isPlaying ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Metti in pausa</span>
              </>
            ) : isActive && isPaused ? (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Riprendi ascolto</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Avvia audioguida</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenTranscript(monument)}
            className="min-h-[44px] px-3 -mr-2 rounded-lg inline-flex items-center gap-1.5 text-sm font-medium text-[#5A5D66] hover:text-[#181A1F] hover:bg-[#EFEAE0]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Scheda e testo</span>
          </button>
        </div>
      </div>
    </article>
  );
}
