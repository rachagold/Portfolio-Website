import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '../../components/AnimatedSection';
import { paintings } from '../../data/paintings';
import { originalArtworks } from '../../data/originalArtworks';
import { Lightbox } from '../../components/Lightbox';
import { Painting } from '../../lib/types';
import { useCart } from '../../components/CartProvider';

export function RustedRoams() {
  const [lightboxPainting, setLightboxPainting] = useState<Painting | null>(null);
  const { soldOriginalNames } = useCart();

  const rustedPaintings = paintings.filter((p) => p.series === 'Rusted Roams');
  const getProductPrice = (title: string) =>
    originalArtworks.find((p) => p.name === title)?.price;

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      {/* Swiss Editorial Section Header */}
      <AnimatedSection className="pb-6 border-b border-[#6B2822] mb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
              Primary Series 01 &middot; 2026 — Ongoing
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.92]">
              Rusted <span className="font-editorial-italic text-[#2D1F1C]">Roams</span>
            </h1>
          </div>

          <Link
            to="/portfolio/geo-graphics"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#2D1F1C]/70 hover:text-[#6B2822] transition-colors"
          >
            Next: Geo Graphics <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </AnimatedSection>

      {/* Series Intro */}
      <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <p className="tight-sans text-base text-[#2D1F1C]/80 max-w-2xl leading-relaxed">
          Iconic Cambodian architecture and storied streets rendered in saturated iron-oxide reds,
          sunlit ochres, and luminous skies — exploring memory, texture, and enduring landmarks.
        </p>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#6B2822] text-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] text-[11px] uppercase tracking-[0.16em] transition-colors shrink-0 self-start md:self-auto"
        >
          Inquire About Originals <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </AnimatedSection>

      {/* Row-First Gallery Grid — 5 Paintings + Reserved Studio Slot (exact 3×2 desktop balance) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {rustedPaintings.map((painting) => {
          const isSold = soldOriginalNames.includes(painting.title) || painting.status === 'Sold';
          return (
            <AnimatedSection key={painting.id}>
              <article
                id={painting.title.toLowerCase().replace(/\s+/g, '-')}
                className="group cursor-pointer"
                onClick={() => setLightboxPainting(painting)}
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#F3EEE8] border border-[#6B2822]/25 group-hover:border-[#6B2822] p-3 flex items-center justify-center transition-colors duration-300">
                  <img
                    src={painting.image}
                    alt={painting.title}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain block transition-transform duration-700 group-hover:scale-[1.025]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="pt-3 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-xl text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
                    {painting.title}
                  </h2>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B2822]/75 shrink-0">
                    {painting.year} &middot; {isSold ? 'Sold' : painting.medium}
                  </span>
                </div>
              </article>
            </AnimatedSection>
          );
        })}

        {/* Filler Placeholder at End of Row 2 for Expanding Series */}
        <AnimatedSection>
          <div className="border border-dashed border-[#6B2822]/35 bg-[#F3EEE8]/55 p-3">
            <div className="aspect-[4/5] flex flex-col items-center justify-center text-center p-6 bg-[#E5DCCD]/40">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B2822]/65 mb-2">
                In Studio
              </span>
              <p className="font-display text-2xl text-[#6B2822]/80 mb-1.5">
                More Works Coming
              </p>
              <p className="tight-sans text-xs text-[#2D1F1C]/60 max-w-[200px]">
                New paintings from the Rusted Roams series arriving soon.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Prints & Merch Coming Soon Callout */}
      <AnimatedSection className="mt-8">
        <div className="rounded-3xl border border-[#6B2822]/40 bg-[#F3EEE8] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#79968B] font-medium mb-2">
              Coming Soon to the Shop
            </p>
            <h2 className="font-display text-3xl text-[#6B2822] mb-1">
              Rusted Roams Prints &amp; Wearables
            </h2>
            <p className="tight-sans text-sm text-[#2D1F1C]/75">
              Archival prints, postcards, tees, and totes featuring this series are currently in
              production.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors shrink-0"
          >
            Visit Shop <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </AnimatedSection>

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
