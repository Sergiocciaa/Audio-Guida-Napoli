import { useEffect, useState } from 'react';
import { MonumentArchetype } from '../data/monuments';
import { FoodArchetype } from '../data/restaurants';

export type VisualArchetype = MonumentArchetype | FoodArchetype;

interface MonumentImageProps {
  keyword: string;
  title: string;
  archetype: VisualArchetype;
  className?: string;
}

const imageCache = new Map<string, string | null>();

async function queryWikipediaThumbnail(
  lang: 'en' | 'it',
  searchTerm: string,
  signal: AbortSignal
): Promise<string | null> {
  const endpoint = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
    searchTerm
  )}&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=960&format=json&origin=*`;

  const response = await fetch(endpoint, { signal });
  if (!response.ok) return null;
  const data = (await response.json()) as {
    query?: {
      pages?: Record<string, { thumbnail?: { source?: string } }>;
    };
  };
  const pages = data.query?.pages;
  if (!pages) return null;
  const firstPage = Object.values(pages)[0];
  return firstPage?.thumbnail?.source ?? null;
}

function ArchitecturalIllustration({
  archetype,
  title,
}: {
  archetype: VisualArchetype;
  title: string;
}) {
  const palettes: Record<VisualArchetype, { bg: string; accent: string; line: string }> = {
    seafront: {
      bg: 'from-[#0F4C81] via-[#1B679E] to-[#3A8BBF]',
      accent: '#E0C097',
      line: 'rgba(255,255,255,0.28)',
    },
    castle: {
      bg: 'from-[#1F3A52] via-[#2F4F6B] to-[#566C80]',
      accent: '#D99B52',
      line: 'rgba(255,255,255,0.24)',
    },
    church: {
      bg: 'from-[#163F66] via-[#265680] to-[#3B7099]',
      accent: '#E7C88B',
      line: 'rgba(255,255,255,0.26)',
    },
    palace: {
      bg: 'from-[#7A3528] via-[#9C4A38] to-[#BF6A50]',
      accent: '#F5E1C0',
      line: 'rgba(255,255,255,0.25)',
    },
    museum: {
      bg: 'from-[#4A3B31] via-[#6B5444] to-[#8C705C]',
      accent: '#EBD3A9',
      line: 'rgba(255,255,255,0.24)',
    },
    square: {
      bg: 'from-[#1B4A73] via-[#2D628E] to-[#C2785C]',
      accent: '#F7DFC2',
      line: 'rgba(255,255,255,0.25)',
    },
    underground: {
      bg: 'from-[#3B2E25] via-[#594433] to-[#8C6D46]',
      accent: '#E2B771',
      line: 'rgba(255,255,255,0.22)',
    },
    park: {
      bg: 'from-[#1E4D45] via-[#2D6B5E] to-[#4A8B7A]',
      accent: '#E9D3A4',
      line: 'rgba(255,255,255,0.25)',
    },
    pizza: {
      bg: 'from-[#8F351E] via-[#B44A2B] to-[#D17245]',
      accent: '#FCE4B8',
      line: 'rgba(255,255,255,0.28)',
    },
    trattoria: {
      bg: 'from-[#5B2E22] via-[#7E4332] to-[#A66146]',
      accent: '#F3D6A4',
      line: 'rgba(255,255,255,0.26)',
    },
    streetfood: {
      bg: 'from-[#8C5418] via-[#B56E22] to-[#D4943A]',
      accent: '#FFF0C7',
      line: 'rgba(255,255,255,0.28)',
    },
    pastry: {
      bg: 'from-[#69422C] via-[#8F5C3E] to-[#BA835B]',
      accent: '#F9E5C5',
      line: 'rgba(255,255,255,0.28)',
    },
  };

  const theme = palettes[archetype];

  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${theme.bg} flex items-end justify-between overflow-hidden select-none`}
      aria-hidden="true"
    >
      <div
        className="absolute -top-10 -right-10 w-44 h-44 rounded-full opacity-20"
        style={{ backgroundColor: theme.accent }}
      />

      <svg
        viewBox="0 0 400 240"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0 190 Q95 170 165 130 Q190 116 205 124 Q225 134 250 114 Q310 155 400 185 L400 240 L0 240 Z"
          fill="rgba(0,0,0,0.12)"
        />
        {archetype === 'castle' && (
          <g fill={theme.line}>
            <rect x="75" y="108" width="42" height="132" rx="2" />
            <rect x="117" y="132" width="166" height="108" />
            <rect x="283" y="108" width="42" height="132" rx="2" />
            <path d="M180 240 L180 175 A20 20 0 0 1 220 175 L220 240 Z" fill="rgba(0,0,0,0.22)" />
          </g>
        )}
        {archetype === 'church' && (
          <g fill={theme.line}>
            <path d="M130 135 A70 65 0 0 1 270 135 Z" />
            <rect x="193" y="52" width="14" height="22" />
            <rect x="110" y="135" width="180" height="105" />
            <path d="M150 240 L150 182 A16 16 0 0 1 182 182 L182 240 Z" fill="rgba(0,0,0,0.18)" />
            <path d="M218 240 L218 182 A16 16 0 0 1 250 182 L250 240 Z" fill="rgba(0,0,0,0.18)" />
          </g>
        )}
        {(archetype === 'palace' || archetype === 'museum') && (
          <g fill={theme.line}>
            <rect x="70" y="110" width="260" height="130" />
            <polygon points="145,110 200,78 255,110" />
            <rect x="95" y="140" width="16" height="100" fill="rgba(0,0,0,0.14)" />
            <rect x="145" y="140" width="16" height="100" fill="rgba(0,0,0,0.14)" />
            <rect x="192" y="140" width="16" height="100" fill="rgba(0,0,0,0.14)" />
            <rect x="240" y="140" width="16" height="100" fill="rgba(0,0,0,0.14)" />
            <rect x="288" y="140" width="16" height="100" fill="rgba(0,0,0,0.14)" />
          </g>
        )}
        {archetype === 'square' && (
          <g fill={theme.line}>
            <polygon points="200,48 210,165 190,165" />
            <rect x="182" y="165" width="36" height="75" />
            <rect x="55" y="142" width="95" height="98" />
            <rect x="250" y="142" width="95" height="98" />
          </g>
        )}
        {archetype === 'underground' && (
          <g fill={theme.line}>
            <path d="M40 240 L40 120 A65 65 0 0 1 170 120 L170 240 Z" />
            <path d="M230 240 L230 120 A65 65 0 0 1 360 120 L360 240 Z" />
            <path d="M135 240 L135 148 A65 65 0 0 1 265 148 L265 240 Z" fill="rgba(0,0,0,0.22)" />
          </g>
        )}
        {archetype === 'seafront' && (
          <g fill={theme.line}>
            <path d="M0 198 Q100 186 200 198 T400 198 L400 240 L0 240 Z" />
            <path d="M0 214 Q100 202 200 214 T400 214 L400 240 L0 240 Z" fill="rgba(255,255,255,0.15)" />
            <polygon points="125,180 125,128 158,174" />
            <polygon points="278,176 278,142 298,172" />
          </g>
        )}
        {archetype === 'park' && (
          <g fill={theme.line}>
            <ellipse cx="120" cy="128" rx="46" ry="18" />
            <rect x="116" y="140" width="8" height="100" />
            <ellipse cx="265" cy="116" rx="54" ry="20" />
            <rect x="261" y="130" width="8" height="110" />
            <path d="M188 240 Q198 150 204 125 Q210 150 220 240 Z" />
          </g>
        )}
        {archetype === 'pizza' && (
          <g fill={theme.line}>
            {/* Wood-fired brick oven dome & arch */}
            <path d="M105 240 L105 140 A95 85 0 0 1 295 140 L295 240 Z" />
            <path d="M158 240 L158 178 A42 42 0 0 1 242 178 L242 240 Z" fill="rgba(0,0,0,0.28)" />
            <circle cx="200" cy="110" r="24" fill="rgba(255,255,255,0.16)" />
          </g>
        )}
        {archetype === 'streetfood' && (
          <g fill={theme.line}>
            {/* Traditional Neapolitan cuoppo cone & market awning */}
            <polygon points="158,108 242,108 200,224" />
            <circle cx="182" cy="100" r="14" />
            <circle cx="204" cy="94" r="16" />
            <circle cx="222" cy="102" r="13" />
          </g>
        )}
        {archetype === 'trattoria' && (
          <g fill={theme.line}>
            {/* Classic ceramic plate, cloche & wine carafe */}
            <ellipse cx="188" cy="186" rx="68" ry="14" />
            <path d="M126 180 A62 56 0 0 1 250 180 Z" />
            <circle cx="188" cy="118" r="8" />
            <path d="M276 200 L282 146 L298 146 L304 200 Z" />
          </g>
        )}
        {archetype === 'pastry' && (
          <g fill={theme.line}>
            {/* Espresso cup & sfogliatella silhouette */}
            <path d="M130 150 L210 150 L198 198 C194 210 146 210 142 198 Z" />
            <rect x="118" y="212" width="104" height="8" rx="4" />
            <path d="M236 184 Q265 130 296 184 Z" />
          </g>
        )}
      </svg>

      <span className="relative z-10 px-4 pb-3 text-[11px] font-medium tracking-wider uppercase text-white/70 truncate max-w-[75%]">
        {title}
      </span>
    </div>
  );
}

export function MonumentImage({ keyword, title, archetype, className = '' }: MonumentImageProps) {
  const cacheKey = `${keyword}::${title}`;
  const [src, setSrc] = useState<string | null>(() => imageCache.get(cacheKey) ?? null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const cached = imageCache.get(cacheKey);
    if (cached !== undefined) {
      setSrc(cached);
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function load() {
      try {
        let found = await queryWikipediaThumbnail('en', keyword, controller.signal);
        if (!found && active) {
          found = await queryWikipediaThumbnail('it', `${title} Napoli`, controller.signal);
        }
        if (active) {
          imageCache.set(cacheKey, found);
          setSrc(found);
        }
      } catch {
        if (active) {
          imageCache.set(cacheKey, null);
          setSrc(null);
        }
      }
    }

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [cacheKey, keyword, title]);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#1D3B58] ${className}`}>
      <ArchitecturalIllustration archetype={archetype} title={title} />
      {src && !failed && (
        <img
          src={src}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative z-10 w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
