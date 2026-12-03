import { Headphones, Landmark, Search, Utensils, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FoodCard } from './components/FoodCard';
import { FoodDetailModal } from './components/FoodDetailModal';
import { MonumentCard } from './components/MonumentCard';
import { StickyAudioPlayer } from './components/StickyAudioPlayer';
import { TranscriptModal } from './components/TranscriptModal';
import { MONUMENTS, Monument, NAPLES_ZONES, NaplesZone } from './data/monuments';
import { FOOD_CATEGORIES, FOOD_SPOTS, FoodCategory, FoodSpot } from './data/restaurants';
import { foodToTrack, monumentToTrack, useAudioGuide } from './hooks/useAudioGuide';

type MainTab = 'monuments' | 'food';
type ZoneFilter = 'Tutte' | NaplesZone;
type CategoryFilter = 'Tutte' | FoodCategory;

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('monuments');
  const [selectedZone, setSelectedZone] = useState<ZoneFilter>('Tutte');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Tutte');
  const [searchQuery, setSearchQuery] = useState('');

  const [transcriptMonument, setTranscriptMonument] = useState<Monument | null>(null);
  const [detailFood, setDetailFood] = useState<FoodSpot | null>(null);

  const audio = useAudioGuide();

  const filteredMonuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MONUMENTS.filter((item) => {
      const matchesZone = selectedZone === 'Tutte' || item.zone === selectedZone;
      if (!matchesZone) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.zone.toLowerCase().includes(q) ||
        item.subLocation.toLowerCase().includes(q) ||
        item.visualDescription.toLowerCase().includes(q) ||
        item.era.toLowerCase().includes(q) ||
        item.keyFigures.toLowerCase().includes(q) ||
        item.culturalCuriosity.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedZone]);

  const filteredFoodSpots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FOOD_SPOTS.filter((spot) => {
      const matchesZone = selectedZone === 'Tutte' || spot.zone === selectedZone;
      const matchesCategory = selectedCategory === 'Tutte' || spot.category === selectedCategory;
      if (!matchesZone || !matchesCategory) return false;
      if (!q) return true;
      return (
        spot.name.toLowerCase().includes(q) ||
        spot.category.toLowerCase().includes(q) ||
        spot.zone.toLowerCase().includes(q) ||
        spot.address.toLowerCase().includes(q) ||
        spot.signatureDish.toLowerCase().includes(q) ||
        spot.practicalTip.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, selectedZone]);

  const handleTabChange = (tab: MainTab) => {
    setActiveTab(tab);
    setSearchQuery('');
  };

  const handleStartTour = () => {
    if (audio.activeTrack) {
      audio.togglePlayPause();
      return;
    }
    if (activeTab === 'monuments' && filteredMonuments.length > 0) {
      audio.playTrack(monumentToTrack(filteredMonuments[0]), 0);
    } else if (activeTab === 'food' && filteredFoodSpots.length > 0) {
      audio.playTrack(foodToTrack(filteredFoodSpots[0]), 0);
    }
  };

  const handleOpenStickyTranscript = () => {
    if (!audio.activeTrack) return;
    if (audio.activeTrack.kind === 'monument' && audio.activeTrack.monument) {
      setDetailFood(null);
      setTranscriptMonument(audio.activeTrack.monument);
    } else if (audio.activeTrack.kind === 'food' && audio.activeTrack.foodSpot) {
      setTranscriptMonument(null);
      setDetailFood(audio.activeTrack.foodSpot);
    }
  };

  return (
    <div
      className={`min-h-screen bg-[#FAF8F4] text-[#181A1F] ${
        audio.activeTrack ? 'pb-32 sm:pb-28' : 'pb-12'
      }`}
    >
      {/* Clean Top Bar with 2 Main Section Tabs */}
      <header className="border-b border-[#E6DFD3] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <a
            href="#top"
            className="font-serif text-xl font-bold tracking-tight text-[#181A1F] whitespace-nowrap shrink-0"
          >
            Napoli Audioguida
          </a>

          {/* Primary 2-Tab Navigation Bar */}
          <nav
            role="tablist"
            aria-label="Sezioni principali"
            className="order-3 sm:order-2 w-full sm:w-auto flex items-center p-1 rounded-xl bg-[#EFEAE0] border border-[#E2DACB]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'monuments'}
              onClick={() => handleTabChange('monuments')}
              className={`flex-1 sm:flex-initial min-h-[40px] px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'monuments'
                  ? 'bg-white text-[#0F4C81] shadow-xs'
                  : 'text-[#5A5D66] hover:text-[#181A1F]'
              }`}
            >
              <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Monumenti & Tappe</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'food'}
              onClick={() => handleTabChange('food')}
              className={`flex-1 sm:flex-initial min-h-[40px] px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'food'
                  ? 'bg-white text-[#C25934] shadow-xs'
                  : 'text-[#5A5D66] hover:text-[#181A1F]'
              }`}
            >
              <Utensils className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Dove Mangiare</span>
            </button>
          </nav>

          <div className="order-2 sm:order-3 flex items-center shrink-0">
            <button
              type="button"
              onClick={handleStartTour}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F4C81] hover:bg-[#0A3760] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headphones className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {audio.activeTrack
                  ? audio.isPlaying
                    ? 'Pausa guida'
                    : 'Riprendi guida'
                  : 'Inizia percorso'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-10">
        {/* Contextual Section Hero */}
        {activeTab === 'monuments' ? (
          <section className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C25934] tabular-nums">
              Guida multimediale · {MONUMENTS.length} tappe tra storia, mare e colline
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#181A1F] leading-[1.12] tracking-tight text-balance">
              Napoli, una città dai mille volti
            </h1>
            <p className="mt-3 text-base text-[#5A5D66] leading-relaxed max-w-2xl">
              Esplora il centro antico, i palazzi reali, il lungomare di Chiaia e le colline del
              Vomero. Tocca direttamente la foto di un monumento per ascoltare subito il racconto
              della guida o aprire la scheda culturale completa.
            </p>
          </section>
        ) : (
          <section className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C25934] tabular-nums">
              Guida gastronomica · {FOOD_SPOTS.length} indirizzi tra pizze, trattorie e dolci
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#181A1F] leading-[1.12] tracking-tight text-balance">
              Dove mangiare a Napoli, dal vicolo al mare
            </h1>
            <p className="mt-3 text-base text-[#5A5D66] leading-relaxed max-w-2xl">
              Pizzerie storiche, friggitorie di strada, trattorie veraci e pasticcerie leggendarie.
              Clicca sulla foto di un locale per ascoltare la storia del suo piatto simbolo e
              scoprire i consigli pratici per la visita.
            </p>
          </section>
        )}

        {/* Search & Filters */}
        <section
          id="percorso"
          aria-label="Ricerca e filtri"
          className="mt-7 sm:mt-9 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#6B6E76] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'monuments'
                    ? 'Cerca un monumento, un artista o una zona...'
                    : 'Cerca un locale, un piatto tipico o un quartiere...'
                }
                aria-label={
                  activeTab === 'monuments'
                    ? 'Cerca monumento o quartiere'
                    : 'Cerca locale gastronomico o piatto tipico'
                }
                className="w-full min-h-[46px] pl-10 pr-10 rounded-xl bg-white border border-[#DED7C8] text-sm text-[#181A1F] placeholder:text-[#7A7D85] focus:outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Cancella ricerca"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-lg text-[#6B6E76] hover:text-[#181A1F] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6B6E76] tabular-nums md:ml-auto">
              <span>
                {activeTab === 'monuments'
                  ? `${filteredMonuments.length} ${
                      filteredMonuments.length === 1 ? 'tappa disponibile' : 'tappe disponibili'
                    }`
                  : `${filteredFoodSpots.length} ${
                      filteredFoodSpots.length === 1 ? 'locale selezionato' : 'locali selezionati'
                    }`}
              </span>
              <span aria-hidden="true">·</span>
              <span>Voce italiana it-IT</span>
            </div>
          </div>

          {/* Culinary Category Filter Strip (visible in Dove Mangiare) */}
          {activeTab === 'food' && (
            <div
              role="tablist"
              aria-label="Filtra per categoria gastronomica"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'Tutte'}
                onClick={() => setSelectedCategory('Tutte')}
                className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'Tutte'
                    ? 'bg-[#C25934] text-white shadow-xs'
                    : 'bg-[#F3ECE2] text-[#494C54] hover:bg-[#EAE0D2] hover:text-[#181A1F]'
                }`}
              >
                Tutte le categorie
              </button>

              {FOOD_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#C25934] text-white shadow-xs'
                        : 'bg-[#F3ECE2] text-[#494C54] hover:bg-[#EAE0D2] hover:text-[#181A1F]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          {/* Neighborhood / Zone Filter Strip */}
          <div
            role="tablist"
            aria-label="Filtra per quartiere o zona di Napoli"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedZone === 'Tutte'}
              onClick={() => setSelectedZone('Tutte')}
              className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedZone === 'Tutte'
                  ? 'bg-[#0F4C81] text-white shadow-xs'
                  : 'bg-[#EFEAE0]/80 text-[#494C54] hover:bg-[#E6DFD1] hover:text-[#181A1F]'
              }`}
            >
              Tutte le zone
            </button>

            {NAPLES_ZONES.map((zone) => {
              const active = selectedZone === zone;
              return (
                <button
                  key={zone}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedZone(zone)}
                  className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F4C81] text-white shadow-xs'
                      : 'bg-[#EFEAE0]/80 text-[#494C54] hover:bg-[#E6DFD1] hover:text-[#181A1F]'
                  }`}
                >
                  {zone}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main Content Grid */}
        {activeTab === 'monuments' ? (
          <section aria-label="Elenco dei monumenti" className="mt-6 sm:mt-8">
            {filteredMonuments.length === 0 ? (
              <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center max-w-lg mx-auto my-8">
                <p className="font-serif text-xl font-semibold text-[#181A1F]">
                  Nessun monumento trovato
                </p>
                <p className="mt-2 text-sm text-[#5A5D66]">
                  Prova a cambiare la parola chiave o a selezionare tutte le zone di Napoli.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedZone('Tutte');
                  }}
                  className="mt-5 min-h-[44px] px-5 rounded-xl bg-[#0F4C81] hover:bg-[#0A3760] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Mostra tutte le tappe
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMonuments.map((monument) => {
                  const isActive = audio.activeTrack?.id === `monument:${monument.id}`;
                  return (
                    <MonumentCard
                      key={monument.id}
                      monument={monument}
                      isActive={isActive}
                      isPlaying={isActive && audio.isPlaying}
                      isPaused={isActive && audio.isPaused}
                      onPlay={(item) => audio.playTrack(monumentToTrack(item), 0)}
                      onOpenTranscript={(item) => setTranscriptMonument(item)}
                    />
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <section aria-label="Elenco dei locali gastronomici" className="mt-6 sm:mt-8">
            {filteredFoodSpots.length === 0 ? (
              <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center max-w-lg mx-auto my-8">
                <p className="font-serif text-xl font-semibold text-[#181A1F]">
                  Nessun locale trovato
                </p>
                <p className="mt-2 text-sm text-[#5A5D66]">
                  Prova a cambiare categoria gastronomica, quartiere o parola di ricerca.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Tutte');
                    setSelectedZone('Tutte');
                  }}
                  className="mt-5 min-h-[44px] px-5 rounded-xl bg-[#C25934] hover:bg-[#A64827] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Mostra tutti i locali
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFoodSpots.map((spot) => {
                  const isActive = audio.activeTrack?.id === `food:${spot.id}`;
                  return (
                    <FoodCard
                      key={spot.id}
                      food={spot}
                      isActive={isActive}
                      isPlaying={isActive && audio.isPlaying}
                      isPaused={isActive && audio.isPaused}
                      onPlay={(item) => audio.playTrack(foodToTrack(item), 0)}
                      onOpenDetail={(item) => setDetailFood(item)}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Quiet Editorial Footer */}
        <footer className="mt-14 pt-6 border-t border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#6B6E76]">
          <p>Napoli Audioguida · Itinerari culturali e percorsi gastronomici</p>
          <p>Sintesi vocale nativa del browser in lingua italiana</p>
        </footer>
      </main>

      {/* Unified Sticky Bottom Audio Player */}
      {audio.activeTrack && (
        <StickyAudioPlayer
          track={audio.activeTrack}
          isPlaying={audio.isPlaying}
          isPaused={audio.isPaused}
          rate={audio.rate}
          currentSentenceIndex={audio.currentSentenceIndex}
          totalSentences={audio.sentences.length}
          onTogglePlayPause={audio.togglePlayPause}
          onStop={audio.stop}
          onChangeRate={audio.setRate}
          onOpenTranscript={handleOpenStickyTranscript}
        />
      )}

      {/* Monument Cultural Dossier & Synchronized Transcript Modal */}
      <TranscriptModal
        monument={transcriptMonument}
        activeTrackId={audio.activeTrack?.id ?? null}
        isPlaying={audio.isPlaying}
        isPaused={audio.isPaused}
        rate={audio.rate}
        currentSentenceIndex={audio.currentSentenceIndex}
        isSpeechSupported={audio.isSpeechSupported}
        onClose={() => setTranscriptMonument(null)}
        onPlayFromSentence={(monument, index) => {
          const targetId = `monument:${monument.id}`;
          if (audio.activeTrack?.id === targetId) {
            audio.jumpToSentence(index);
          } else {
            audio.playTrack(monumentToTrack(monument), index);
          }
        }}
        onPlayNearbyFood={(food) => audio.playTrack(foodToTrack(food), 0)}
        onTogglePlayPause={audio.togglePlayPause}
        onChangeRate={audio.setRate}
      />

      {/* Food Spot Cultural Dossier & Synchronized Transcript Modal */}
      <FoodDetailModal
        food={detailFood}
        isActiveFood={Boolean(detailFood && audio.activeTrack?.id === `food:${detailFood.id}`)}
        isPlaying={audio.isPlaying}
        isPaused={audio.isPaused}
        rate={audio.rate}
        currentSentenceIndex={audio.currentSentenceIndex}
        isSpeechSupported={audio.isSpeechSupported}
        onClose={() => setDetailFood(null)}
        onPlayFromSentence={(food, index) => {
          const targetId = `food:${food.id}`;
          if (audio.activeTrack?.id === targetId) {
            audio.jumpToSentence(index);
          } else {
            audio.playTrack(foodToTrack(food), index);
          }
        }}
        onTogglePlayPause={audio.togglePlayPause}
        onChangeRate={audio.setRate}
      />
    </div>
  );
}
