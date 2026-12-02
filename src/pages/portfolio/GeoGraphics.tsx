import React, { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { paintings } from '../../data/paintings';
import { originalArtworks } from '../../data/originalArtworks';
import { Lightbox } from '../../components/Lightbox';
import { Painting } from '../../lib/types';
import { useCart } from '../../components/CartProvider';

type RegionTab = 'All' | 'Cambodia' | 'Korea' | 'Other Countries';

const TAB_LABELS: { key: RegionTab; label: string }[] = [
  { key: 'All', label: 'All Works' },
  { key: 'Cambodia', label: 'Cambodia' },
  { key: 'Korea', label: 'South Korea' },
  { key: 'Other Countries', label: 'Other Countries' },
];

export function GeoGraphics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRegion = (() => {
    const r = searchParams.get('region')?.toLowerCase();
    if (r === 'cambodia') return 'Cambodia';
    if (r === 'korea') return 'Korea';
    if (r === 'other') return 'Other Countries';
    return 'All';
  })();

  const [activeRegion, setActiveRegion] = useState<RegionTab>(initialRegion);
  const [lightboxPainting, setLightboxPainting] = useState<Painting | null>(null);
  const [columnCount, setColumnCount] = useState(3);
  const location = useLocation();
  const { soldOriginalNames } = useCart();

  useEffect(() => {
    const r = searchParams.get('region')?.toLowerCase();
    if (r === 'cambodia') setActiveRegion('Cambodia');
    else if (r === 'korea') setActiveRegion('Korea');
    else if (r === 'other') setActiveRegion('Other Countries');
  }, [searchParams]);

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, [location]);

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth < 768) setColumnCount(1);
      else if (window.innerWidth < 1024) setColumnCount(2);
      else setColumnCount(3);
    };
    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const geoPaintings = paintings.filter((p) => p.series === 'Geo Graphics');
  const filteredPaintings =
    activeRegion === 'All'
      ? geoPaintings
      : geoPaintings.filter((p) => p.collection === activeRegion);

  const masonryColumns: Painting[][] = Array.from({ length: columnCount }, () => []);
  filteredPaintings.forEach((p, i) => {
    masonryColumns[i % columnCount].push(p);
  });

  const handleTabClick = (tab: RegionTab) => {
    setActiveRegion(tab);
    if (tab === 'All') setSearchParams({});
    else if (tab === 'Cambodia') setSearchParams({ region: 'cambodia' });
    else if (tab === 'Korea') setSearchParams({ region: 'korea' });
    else setSearchParams({ region: 'other' });
  };

  const getProductPrice = (title: string) =>
    originalArtworks.find((p) => p.name === title)?.price;

  const subtitleMap: Record<RegionTab, string> = {
    All: 'Observed landscapes from Cambodia, South Korea, and beyond — where graphic geometry frames and enhances the natural world.',
    Cambodia: 'Landscapes and streetscapes of Phnom Penh, Koh Rong, and beyond — framed in crisp geometric abstraction (2024–Present).',
    Korea: 'Traditional Joseon temples framed by soaring skyscrapers — harmony between heritage architecture and modern design (2022–2024).',
    'Other Countries': 'From the temples of India to the streets of Bangkok and the peaks of the Rocky Mountains (2024–2025).',
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      <div className="pb-6 border-b border-[#6B2822] mb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
              Primary Series 02 &middot; 2022 — Present
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.92]">
              Geo <span className="font-editorial-italic text-[#2D1F1C]">Graphics</span>
            </h1>
          </div>

          <Link
            to="/portfolio/excess-paint"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#2D1F1C]/70 hover:text-[#6B2822] transition-colors"
          >
            Next: Excess Paint <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Intro & Region Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-14">
        <p className="tight-sans text-base text-[#2D1F1C]/80 max-w-xl leading-relaxed">
          {subtitleMap[activeRegion]}
        </p>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {TAB_LABELS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => handleTabClick(key)}
              className={`px-4 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                activeRegion === key
                  ? 'bg-[#6B2822] text-[#F3EEE8] border border-[#6B2822]'
                  : 'bg-[#F3EEE8] text-[#2D1F1C] border border-[#6B2822]/35 hover:border-[#6B2822]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Z-Pattern Masonry */}
      <div className="relative min-h-[400px]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${activeRegion}-${columnCount}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="flex gap-8 items-start"
          >
            {masonryColumns.map((col, colIdx) => (
              <div key={colIdx} className="flex-1 flex flex-col gap-10">
                {col.map((painting) => {
                  const isSold =
                    soldOriginalNames.includes(painting.title) || painting.status === 'Sold';
                  return (
                    <motion.article
                      layout
                      key={painting.id}
                      id={painting.title.toLowerCase().replace(/\s+/g, '-')}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.35 }}
                      onClick={() => setLightboxPainting(painting)}
                      className="group cursor-pointer"
                    >
                      <div className="overflow-hidden bg-[#F3EEE8] border border-[#6B2822]/25 group-hover:border-[#6B2822] p-3 transition-colors duration-300">
                        <img
                          src={painting.image}
                          alt={painting.title}
                          loading="lazy"
                          className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.025]"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="pt-3 flex items-baseline justify-between gap-3">
                        <h2 className="font-display text-xl text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
                          {painting.title}
                        </h2>
                        <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B2822]/75 shrink-0">
                          {painting.year} &middot; {isSold ? 'Sold' : painting.collection}
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {lightboxPainting && (
        <Lightbox
          isOpen={!!lightboxPainting}
          image={lightboxPainting.highResImage}
          title={lightboxPainting.title}
          description={lightboxPainting.description}
          year={lightboxPainting.year}
          medium={lightboxPainting.medium}
          dimensions={lightboxPainting.dimensions}
          status={
            soldOriginalNames.includes(lightboxPainting.title)
              ? 'Sold'
              : lightboxPainting.status
          }
          price={getProductPrice(lightboxPainting.title)}
          onClose={() => setLightboxPainting(null)}
        />
      )}
    </div>
  );
}
