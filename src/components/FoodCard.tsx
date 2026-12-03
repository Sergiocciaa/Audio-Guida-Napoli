import { BookOpen, ExternalLink, MapPin, Pause, Play } from 'lucide-react';
import { FoodSpot } from '../data/restaurants';
import { estimateDurationLabel } from '../hooks/useAudioGuide';
import { MonumentImage } from './MonumentImage';
import { SoundWave } from './SoundWave';

interface FoodCardProps {
  food: FoodSpot;
  isActive: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  onPlay: (food: FoodSpot) => void;
  onOpenDetail: (food: FoodSpot) => void;
}

export function getGoogleMapsUrl(name: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} Napoli`)}`;
}

export function FoodCard({
  food,
  isActive,
  isPlaying,
  isPaused,
  onPlay,
  onOpenDetail,
}: FoodCardProps) {
  const formattedOrder = String(food.order).padStart(2, '0');
  const durationLabel = estimateDurationLabel(food.audioText);

  return (
    <article
      className={`group flex flex-col rounded-2xl overflow-hidden transition-all duration-200 ${
        isActive
          ? 'bg-[#FBF6F1] border-2 border-[#C25934] shadow-[0_8px_28px_rgba(194,89,52,0.12)]'
          : 'bg-white border border-[#E6DFD3] hover:border-[#C7BFA9] shadow-[0_2px_10px_rgba(24,26,31,0.03)]'
      }`}
    >
      {/* Clickable Panoramic Photo */}
      <button
        type="button"
        onClick={() => onPlay(food)}
        aria-label={
          isActive && isPlaying
            ? `Metti in pausa la scheda audio di ${food.name}`
            : `Ascolta la storia e il piatto consigliato di ${food.name}`
        }
        className="relative w-full aspect-[16/10] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C81] cursor-pointer"
      >
        <MonumentImage
          keyword={food.imageKeyword}
          title={food.name}
          archetype={food.archetype}
        />

        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

        {isActive && (
          <div className="absolute top-3 left-3 z-30 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#C25934]/95 text-white text-xs font-medium shadow-sm">
            <SoundWave isPlaying={isPlaying} className="text-[#FCE4B8]" />
            <span>{isPlaying ? 'In riproduzione' : isPaused ? 'In pausa' : 'Selezionato'}</span>
          </div>
        )}

        <div className="absolute inset-x-4 bottom-3.5 z-30 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/95 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#F5C56B] shrink-0" aria-hidden="true" />
            <span className="truncate">{food.address}</span>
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

      {/* Card Body */}
      <div className="flex-1 flex flex-col p-5 gap-3">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-2 text-xs text-[#6B6E76] tabular-nums">
          <span className="font-semibold text-[#C25934]">{formattedOrder}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate font-medium text-[#0F4C81]">{food.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#181A1F] shrink-0">{food.priceRange}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">{durationLabel}</span>
        </div>

        <h2 className="font-serif text-xl font-semibold text-[#181A1F] leading-snug text-balance">
          {food.name}
        </h2>

        <dl className="pt-2.5 border-t border-[#EFEAE0] space-y-2 text-xs flex-1">
          <div>
            <dt className="text-[#767880] font-medium">Piatto simbolo</dt>
            <dd className="mt-0.5 text-sm font-semibold text-[#181A1F] leading-snug">
              {food.signatureDish}
            </dd>
          </div>
          <div className="pt-1">
            <dt className="text-[#C25934] font-semibold">Consiglio pratico</dt>
            <dd className="mt-0.5 text-xs text-[#4A4D56] leading-relaxed">
              {food.practicalTip}
            </dd>
          </div>
        </dl>

        {/* Bottom Actions */}
        <div className="pt-3 mt-1 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onPlay(food)}
            className={`min-h-[44px] px-2.5 -ml-2 rounded-lg inline-flex items-center gap-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isActive && isPlaying
                ? 'text-[#C25934] hover:bg-[#C25934]/10'
                : 'text-[#0F4C81] hover:bg-[#0F4C81]/8'
            }`}
          >
            {isActive && isPlaying ? (
              <>
                <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pausa</span>
              </>
            ) : isActive && isPaused ? (
              <>
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Riprendi</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ascolta</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onOpenDetail(food)}
              className="min-h-[44px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5D66] hover:text-[#181A1F] hover:bg-[#EFEAE0]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Testo</span>
            </button>

            <a
              href={getGoogleMapsUrl(food.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-2.5 -mr-2 rounded-lg inline-flex items-center gap-1 text-xs font-semibold text-[#0F4C81] hover:bg-[#0F4C81]/8 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Maps</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
