import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, Clock, MapPin } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { OrganicCurves } from '../components/OrganicCurves';
import { paintings } from '../data/paintings';
import { originalArtworks } from '../data/originalArtworks';
import { Lightbox } from '../components/Lightbox';
import { useCart } from '../components/CartProvider';
import { Painting } from '../lib/types';

export function Exhibition() {
  const [lightboxPainting, setLightboxPainting] = useState<Painting | null>(null);
  const { soldOriginalNames } = useCart();

  const featuredWorks = paintings
    .filter((p) => p.series === 'Geo Graphics' && p.collection === 'Cambodia')
    .slice(0, 6);
  const getProductPrice = (title: string) =>
    originalArtworks.find((p) => p.name === title)?.price;

  return (
    <div className="w-full">
      {/* ═══════════════════════════════════════════════════════════════
          UPCOMING EXHIBITION — ART AT SUNDOWN (12/12/26)
         ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-[#6B2822]">
        <OrganicCurves variant="light" className="opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
          {/* Editorial Header resting on 1px hairline (danikabs.com/content/ style) */}
          <AnimatedSection>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#6B2822] mb-12">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#79968B] text-[#F3EEE8] text-[10px] font-medium uppercase tracking-[0.18em] mb-4">
                  Upcoming Exhibition · Opening Night
                </span>
                <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.92]">
                  Art at <span className="font-editorial-italic text-[#2D1F1C]">Sundown</span>
                </h1>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-[#6B2822] font-medium">
                  Saturday · 12/12/26
                </p>
                <a
                  href="#past"
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#2D1F1C]/65 hover:text-[#6B2822] transition-colors mt-1"
                >
                  Jump to Past Exhibitions <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* 2-Column Split: Uncropped 4:5 Poster | Hairline Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <AnimatedSection direction="right" className="lg:col-span-5">
              <div className="aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-[#6B2822] bg-[#F3EEE8]">
                <img
                  src="/images/about/art_at_sundown_poster.jpg"
                  alt="Art at Sundown — Sundown Social Club x Rachagold Exhibition Poster"
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.1} className="lg:col-span-7 flex flex-col justify-between">
              <div className="mb-10">
                <p className="font-editorial-italic text-xl sm:text-2xl text-[#6B2822] mb-4">
                  Sundown Social Club &times; Rachagold
                </p>
                <p className="tight-sans text-xl sm:text-2xl md:text-[26px] leading-[1.3] text-[#2D1F1C]">
                  A conversation between nature and industry, organic forms and geometric structures,
                  tradition and modernity. Rachagold reimagines familiar landscapes through a{' '}
                  <span className="font-editorial-italic text-[#6B2822]">different lens</span>.
                </p>
              </div>

              {/* Swiss Hairline Details Table */}
              <div className="border-t border-b border-[#6B2822] divide-y divide-[#6B2822]/25 mb-10">
                <div className="py-4 grid grid-cols-12 gap-4 items-center">
                  <span className="col-span-4 text-[11px] uppercase tracking-[0.18em] text-[#6B2822] flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" /> Date
                  </span>
                  <span className="col-span-8 tight-sans text-base text-[#2D1F1C]">
                    Saturday, December 12, 2026
                  </span>
                </div>
                <div className="py-4 grid grid-cols-12 gap-4 items-center">
                  <span className="col-span-4 text-[11px] uppercase tracking-[0.18em] text-[#6B2822] flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" /> Time
                  </span>
                  <span className="col-span-8 tight-sans text-base text-[#2D1F1C]">
                    Opening Night from 5:00 PM
                  </span>
                </div>
                <div className="py-4 grid grid-cols-12 gap-4 items-center">
                  <span className="col-span-4 text-[11px] uppercase tracking-[0.18em] text-[#6B2822] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" /> Venue
                  </span>
                  <span className="col-span-8 tight-sans text-base text-[#2D1F1C]">
                    Sundown Social Club — 440 Toul Tom Poung, Phnom Penh
                  </span>
                </div>
              </div>

              {/* Action Pills */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#6B2822] hover:bg-[#531E19] text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
                >
                  Inquire / Private Viewing <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://instagram.com/rachagold.art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#6B2822] text-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
                >
                  Updates on @rachagold.art <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PAST EXHIBITIONS ARCHIVE — SRA'ART: GEO GRAPHIC (MAY 2026)
         ═══════════════════════════════════════════════════════════════ */}
      <section id="past" className="bg-[#F3EEE8] border-b border-[#6B2822]">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
          <AnimatedSection>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#6B2822] mb-12">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#6B2822] leading-[0.94]">
                Past <span className="font-editorial-italic text-[#2D1F1C]">Exhibitions</span>
              </h2>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822]/75">
                Exhibition Archive
              </span>
            </div>
          </AnimatedSection>

          {/* Archived Show Card: Sra'Art Geo Graphic */}
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20">
              {/* Uncropped 4:5 Poster */}
              <div className="lg:col-span-4">
                <div className="aspect-[4/5] w-full max-w-sm mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-[#6B2822]/40 bg-[#E5DCCD]">
                  <img
                    src="/images/about/exhibition_poster.png"
                    alt="Sra'Art: Geo Graphic Exhibition Poster (May 2026)"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full border border-[#6B2822]/40 text-[#6B2822] text-[10px] font-medium uppercase tracking-[0.18em]">
                    Past Solo Exhibition
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#2D1F1C]/65">
                    May 2026 · Sra&apos;Art, Phnom Penh
                  </span>
                </div>

                <h3 className="font-display text-4xl sm:text-5xl text-[#2D1F1C] leading-none mb-5">
                  Sra&apos;Art: <span className="font-editorial-italic text-[#6B2822]">Geo Graphic</span>
                </h3>

                <div className="space-y-4 tight-sans text-base text-[#2D1F1C]/80 leading-relaxed max-w-2xl mb-8">
                  <p>
                    &ldquo;Geo Graphic&rdquo; brought together Rachel Goldberg&apos;s Cambodia series
                    alongside the Excess Paint collection, exploring where modern graphic geometry
                    meets observed landscapes.
                  </p>
                  <p>
                    The exhibition closed on May 21, 2026 with an Afterglow evening featuring an
                    artist talk and live painting session at Sra&apos;Art in Phnom Penh.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/portfolio/geo-graphics?region=cambodia"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#6B2822] text-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
                  >
                    Explore Geo Graphics <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/shop/originals"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#5E7A70] hover:text-[#6B2822] transition-colors"
                  >
                    Available Originals <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Selected Works from Geo Graphic */}
          <AnimatedSection>
            <div className="pt-12 border-t border-[#6B2822]/30">
              <div className="flex items-baseline justify-between mb-8">
                <h3 className="font-display text-3xl text-[#6B2822]">
                  Selected Exhibited Works
                </h3>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#2D1F1C]/55">
                  Click any work to inspect
                </span>
              </div>

              <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
                {featuredWorks.map((painting) => (
                  <div
                    key={painting.id}
                    className="break-inside-avoid mb-8 group cursor-pointer"
                    onClick={() => setLightboxPainting(painting)}
                  >
                    <div className="overflow-hidden border border-[#6B2822]/25 bg-[#E5DCCD]/45 p-3 transition-colors group-hover:border-[#6B2822]">
                      <img
                        src={painting.image}
                        alt={painting.title}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.02]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="pt-3 flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-xl text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
                        {painting.title}
                      </h4>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B2822]/75 shrink-0">
                        {painting.year} · {painting.medium}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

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
          price={getProductPrice(lightboxPainting.title)}
          description={lightboxPainting.description}
          onClose={() => setLightboxPainting(null)}
        />
      )}
    </div>
  );
}
