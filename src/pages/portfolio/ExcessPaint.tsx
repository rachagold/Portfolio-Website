import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '../../components/AnimatedSection';
import { paintings } from '../../data/paintings';
import { originalArtworks } from '../../data/originalArtworks';
import { Lightbox } from '../../components/Lightbox';
import { Painting } from '../../lib/types';
import { useCart } from '../../components/CartProvider';

export function ExcessPaint() {
  const [lightboxPainting, setLightboxPainting] = useState<Painting | null>(null);
  const { soldOriginalNames } = useCart();

  const epPaintings = paintings.filter((p) => p.series === 'Excess Paint');
  const getProductPrice = (title: string) =>
    originalArtworks.find((p) => p.name === title)?.price;

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      <AnimatedSection className="pb-6 border-b border-[#6B2822] mb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#79968B] font-medium mb-3">
              Secondary Series &middot; Studio Studies
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.92]">
              Excess <span className="font-editorial-italic text-[#2D1F1C]">Paint</span>
            </h1>
          </div>

          <Link
            to="/portfolio/commissions"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#2D1F1C]/70 hover:text-[#6B2822] transition-colors"
          >
            Next: Commissions <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mb-14">
        <p className="tight-sans text-base text-[#2D1F1C]/80 max-w-2xl leading-relaxed">
          Nothing goes to waste in the studio. Leftover palette paint from primary canvases is
          repurposed into standalone smaller works that explore texture, color, and composition on
          their own terms.
        </p>
      </AnimatedSection>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
        {epPaintings.map((painting) => {
          const isSold = soldOriginalNames.includes(painting.title) || painting.status === 'Sold';
          return (
            <AnimatedSection key={painting.id} className="break-inside-avoid mb-10">
              <article
                className="group cursor-pointer"
                onClick={() => setLightboxPainting(painting)}
              >
                <div className="relative overflow-hidden bg-[#F3EEE8] border border-[#6B2822]/25 group-hover:border-[#6B2822] p-3 transition-colors duration-300">
                  <img
                    src={painting.image}
                    alt={painting.title}
                    loading="lazy"
                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.025]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-5 right-5 px-2.5 py-0.5 rounded-full bg-[#79968B] text-[#F3EEE8] text-[10px] uppercase tracking-[0.14em]">
                    EP
                  </span>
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
