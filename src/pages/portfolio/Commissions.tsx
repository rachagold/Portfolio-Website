import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '../../components/AnimatedSection';
import { paintings } from '../../data/paintings';
import { originalArtworks } from '../../data/originalArtworks';
import { Lightbox } from '../../components/Lightbox';
import { Painting } from '../../lib/types';
import { useCart } from '../../components/CartProvider';

export function Commissions() {
  const [lightboxPainting, setLightboxPainting] = useState<Painting | null>(null);
  const { soldOriginalNames } = useCart();

  const commissions = paintings.filter((p) => p.collection === 'Commissions');
  const getProductPrice = (title: string) =>
    originalArtworks.find((p) => p.name === title)?.price;

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      <AnimatedSection className="pb-6 border-b border-[#6B2822] mb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
              Portfolio · Private Collectors
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.92]">
              Commissioned <span className="font-editorial-italic text-[#2D1F1C]">Work</span>
            </h1>
          </div>

          <Link
            to="/portfolio/rusted-roams"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#2D1F1C]/70 hover:text-[#6B2822] transition-colors"
          >
            Next: Rusted Roams <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mb-14">
        <p className="tight-sans text-base text-[#2D1F1C]/80 max-w-2xl leading-relaxed">
          Custom pieces created for private collectors — each begins with a conversation about a
          place, memory, or landscape meaningful to you.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        {commissions.map((painting) => (
          <AnimatedSection key={painting.id}>
            <article
              className="group cursor-pointer"
              onClick={() => setLightboxPainting(painting)}
            >
              <div className="overflow-hidden bg-[#F3EEE8] border border-[#6B2822]/25 group-hover:border-[#6B2822] p-4 transition-colors duration-300">
                <img
                  src={painting.image}
                  alt={painting.title}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.025]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-3 flex items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
                  {painting.title}
                </h2>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B2822]/75">
                  {painting.year} · {painting.medium}
                </span>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>

      {/* Commission Inquiry Strip */}
      <AnimatedSection>
        <div className="rounded-3xl border border-[#6B2822] bg-[#F3EEE8] p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
              Custom Works
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2D1F1C] leading-[0.95] mb-3">
              Interested in a <span className="font-editorial-italic text-[#6B2822]">commission</span>?
            </h2>
            <p className="tight-sans text-sm sm:text-base text-[#2D1F1C]/75">
              Share your vision, dimensions, or a place you&apos;d like painted.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#6B2822] hover:bg-[#531E19] text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors shrink-0"
          >
            Start a Conversation <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </AnimatedSection>

      {lightboxPainting && (
        <Lightbox
          isOpen={!!lightboxPainting}
          image={lightboxPainting.highResImage}
          title={lightboxPainting.title}
          year={lightboxPainting.year}
          medium={lightboxPainting.medium}
          dimensions={lightboxPainting.dimensions}
          status={
            soldOriginalNames.includes(lightboxPainting.title)
              ? 'Sold'
              : lightboxPainting.status
          }
          description={lightboxPainting.description}
          price={getProductPrice(lightboxPainting.title)}
          onClose={() => setLightboxPainting(null)}
        />
      )}
    </div>
  );
}
