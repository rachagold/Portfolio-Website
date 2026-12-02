import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronDown, ShoppingBag } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { OrganicCurves, OrganicScrollMark } from '../components/OrganicCurves';
import { Lightbox } from '../components/Lightbox';
import { Footer } from '../components/Footer';
import { useCart } from '../components/CartProvider';
import { paintings } from '../data/paintings';
import { originalArtworks } from '../data/originalArtworks';
import { Painting } from '../lib/types';

export function Home() {
  const { items, setIsCartOpen, soldOriginalNames } = useCart();
  const [lightboxPainting, setLightboxPainting] = useState<Painting | null>(null);
  const [activeSeries, setActiveSeries] = useState<'rusted-roams' | 'geo-graphics' | 'excess-paint'>('rusted-roams');

  const geoSectionRef = useRef<HTMLElement | null>(null);
  const epSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const updateActiveSeries = () => {
      const triggerY = window.innerHeight * 0.45;
      const epTop = epSectionRef.current?.getBoundingClientRect().top ?? Infinity;
      const geoTop = geoSectionRef.current?.getBoundingClientRect().top ?? Infinity;

      if (epTop <= triggerY) {
        setActiveSeries('excess-paint');
      } else if (geoTop <= triggerY) {
        setActiveSeries('geo-graphics');
      } else {
        setActiveSeries('rusted-roams');
      }
    };

    updateActiveSeries();
    window.addEventListener('scroll', updateActiveSeries, { passive: true });
    window.addEventListener('resize', updateActiveSeries);
    return () => {
      window.removeEventListener('scroll', updateActiveSeries);
      window.removeEventListener('resize', updateActiveSeries);
    };
  }, []);

  const seriesButtons = [
    {
      id: 'rusted-roams' as const,
      num: '01',
      label: 'Rusted Roams',
      to: '/portfolio/rusted-roams',
    },
    {
      id: 'geo-graphics' as const,
      num: '02',
      label: 'Geo Graphics',
      to: '/portfolio/geo-graphics',
    },
    {
      id: 'excess-paint' as const,
      num: '03',
      label: 'Excess Paint',
      to: '/portfolio/excess-paint',
    },
  ];

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  // Scroll-linked organic emblem motion along the left panel's vertical track
  const { scrollYProgress } = useScroll();
  const emblemTop = useTransform(scrollYProgress, [0, 1], ['0%', '86%']);
  const emblemRotate = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.06, 1], [1, 0, 0]);

  const heroPainting = paintings.find((p) => p.id === 'rr1') || paintings[0]; // National Gallery
  const rustedRoamsPreview = paintings
    .filter((p) => p.series === 'Rusted Roams' && p.id !== 'rr1')
    .slice(0, 4);
  const geoGraphicsPreview = [
    paintings.find((p) => p.id === 'c5'), // Phnom Aoral
    paintings.find((p) => p.id === 'c1'), // Russian Market 26
    paintings.find((p) => p.id === 'k1'), // Jeju ii
    paintings.find((p) => p.id === 'c3'), // Daun Penh
  ].filter((p): p is Painting => Boolean(p));
  const excessPaintPreview = paintings
    .filter((p) => p.series === 'Excess Paint')
    .slice(0, 3);

  const getProductPrice = (title: string) =>
    originalArtworks.find((p) => p.name === title)?.price;

  const merchPreview = [
    {
      title: 'Phnom Aoral — Prints',
      price: 'From $5.00',
      img: '/images/products/Geo Graphics/Phnom Aoral/Phnom Aoral - A3.png',
      slug: 'phnom-aoral-prints',
    },
    {
      title: 'Koh Rong EP — Tee',
      price: '$30.00',
      img: '/images/products/Excess Paint/Koh Rong EP/Koh Rong EP - Tee white.png',
      slug: 'koh-rong-ep-tees',
    },
    {
      title: 'Jeju — Tote',
      price: '$30.00',
      img: '/images/products/Geo Graphics/Jeju/Jeju - Tote Beige.png',
      slug: 'jeju-totes',
    },
  ];

  return (
    <div className="w-full relative">
      {/* ═══════════════════════════════════════════════════════════════
          DESKTOP FIXED LEFT PANEL (1/4 width = 25%, danikabs.com inspired)
         ═══════════════════════════════════════════════════════════════ */}
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-1/4 z-20 flex-col bg-[#E5DCCD] border-r border-[#6B2822] overflow-hidden">
        {/* Row 1 — Compact Bodoni 72 Smallcaps Masthead */}
        <div className="px-4 xl:px-5 pt-4 pb-3 border-b border-[#6B2822] bg-[#E5DCCD] relative z-10">
          <Link
            to="/"
            className="font-display text-[clamp(1.7rem,2.45vw,2.55rem)] leading-[0.88] tracking-[0.06em] text-[#6B2822] select-none hover:opacity-85 transition-opacity block"
          >
            RACHAGOLD
          </Link>
        </div>

        {/* Row 2 — Compact Intro + Bag Trigger */}
        <div className="px-4 xl:px-5 py-3 border-b border-[#6B2822] flex items-center justify-between gap-2 bg-[#E5DCCD] relative z-10">
          <p className="tight-sans text-[11.5px] xl:text-[12.5px] leading-[1.22] text-[#2D1F1C]">
            Rachel Goldberg Art —{' '}
            <span className="font-editorial-italic text-[14px] text-[#6B2822]">Phnom Penh</span>
          </p>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#6B2822] text-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3 h-3" />
            <span className="text-[10px] font-medium uppercase tracking-[0.12em]">
              {cartItemCount > 0 ? cartItemCount : 'Bag'}
            </span>
          </button>
        </div>

        {/* Row 3 — Asymmetric Middle Body (Statement | Slim Scroll Track) */}
        <div className="flex-1 grid grid-cols-[1fr_48px] xl:grid-cols-[1fr_58px] min-h-0 relative">
          <OrganicCurves variant="light" className="opacity-70" />

          {/* Left Bodies of Work Column */}
          <div className="relative z-10 px-4 xl:px-5 py-6 flex flex-col justify-between min-h-0">
            <div className="my-auto py-3">
              <h1 className="font-display text-[clamp(1.4rem,1.9vw,1.95rem)] leading-[1.02] text-[#6B2822] mb-2">
                Bodies of <span className="font-editorial-italic text-[#2D1F1C]">Work</span>
              </h1>
              <p className="tight-sans text-[12px] leading-[1.35] text-[#2D1F1C]/75 mb-5">
                Select a series below to explore the full collection.
              </p>

              <div className="flex flex-col gap-2.5">
                {seriesButtons.map((series) => {
                  const isActive = activeSeries === series.id;
                  return (
                    <Link
                      key={series.id}
                      to={series.to}
                      className={`inline-flex items-center justify-between px-4 py-2.5 rounded-full border text-[10.5px] font-medium uppercase tracking-[0.15em] transition-all duration-300 ${
                        isActive
                          ? 'bg-[#6B2822] border-[#6B2822] text-[#F3EEE8] shadow-sm'
                          : 'bg-[#E5DCCD] border-[#6B2822]/65 text-[#6B2822] hover:border-[#6B2822] hover:bg-[#6B2822]/10'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className={isActive ? 'text-[#E5DCCD]/75' : 'text-[#6B2822]/55'}>
                          {series.num}
                        </span>
                        <span>{series.label}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-[#6B2822]/25 text-[10px] uppercase tracking-[0.14em] text-[#2D1F1C]/70">
              <p className="mb-1">Next Show · 12/12/26</p>
              <Link
                to="/exhibition"
                className="text-[#6B2822] font-medium underline underline-offset-4 hover:text-[#5E7A70] transition-colors"
              >
                Art at Sundown &rarr;
              </Link>
            </div>
          </div>

          {/* Right Vertical Scroll-Progress Rail */}
          <div className="relative z-10 border-l border-[#6B2822] bg-[#E5DCCD]/75 flex flex-col items-center justify-between py-5 overflow-hidden">
            <div className="relative w-full flex-1">
              <motion.div
                style={{ top: emblemTop, rotate: emblemRotate }}
                className="absolute left-1/2 -translate-x-1/2 text-[#6B2822] drop-shadow-[0_4px_10px_rgba(45,31,28,0.16)]"
              >
                <OrganicScrollMark className="w-8 h-8 xl:w-10 xl:h-10" />
              </motion.div>
            </div>

            <motion.div
              style={{ opacity: scrollHintOpacity }}
              className="flex flex-col items-center gap-0.5 text-[#6B2822] select-none pointer-events-none"
            >
              <span className="font-display text-[11px] tracking-[0.08em]">Scroll</span>
              <ChevronDown className="w-3 h-3" />
            </motion.div>
          </div>
        </div>

        {/* Row 4 — Crisp 2×3 Bottom Navigation Dock (fits 1/4 width with zero crowding) */}
        <nav
          aria-label="Primary navigation"
          className="px-4 xl:px-5 py-3 border-t border-[#6B2822] bg-[#E5DCCD] relative z-10 grid grid-cols-3 gap-x-2 gap-y-1.5"
        >
          <Link
            to="/portfolio/rusted-roams"
            className="font-display text-sm xl:text-base tracking-[0.04em] text-[#6B2822] hover:text-[#5E7A70] transition-colors"
          >
            Portfolio
          </Link>
          <Link
            to="/exhibition"
            className="font-display text-sm xl:text-base tracking-[0.04em] text-[#6B2822] hover:text-[#5E7A70] transition-colors text-center"
          >
            Exhibitions
          </Link>
          <Link
            to="/shop"
            className="font-display text-sm xl:text-base tracking-[0.04em] text-[#6B2822] hover:text-[#5E7A70] transition-colors text-right"
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="font-display text-sm xl:text-base tracking-[0.04em] text-[#6B2822] hover:text-[#5E7A70] transition-colors"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="font-display text-sm xl:text-base tracking-[0.04em] text-[#6B2822] hover:text-[#5E7A70] transition-colors text-center"
          >
            Contact
          </Link>
          <a
            href="https://instagram.com/rachagold.art"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-sm xl:text-base tracking-[0.04em] text-[#6B2822] hover:text-[#5E7A70] transition-colors text-right"
          >
            Instagram
          </a>
        </nav>
      </aside>

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE / TABLET INTRO HEADER (< lg)
         ═══════════════════════════════════════════════════════════════ */}
      <section className="lg:hidden relative px-6 pt-8 pb-10 border-b border-[#6B2822] bg-[#E5DCCD] overflow-hidden">
        <OrganicCurves variant="light" className="opacity-70" />
        <div className="relative z-10 max-w-xl">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B2822] mb-3">
            Three Series · Phnom Penh
          </p>
          <h1 className="tight-sans font-normal text-3xl sm:text-4xl leading-[1.08] text-[#2D1F1C] mb-5">
            Observed landscapes reimagined across{' '}
            <span className="font-editorial-italic text-[#6B2822]">Rusted Roams</span>,{' '}
            <span className="font-editorial-italic text-[#6B2822]">Geo Graphics</span>, &amp; Excess
            Paint.
          </h1>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/portfolio/rusted-roams"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6B2822] text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.15em]"
            >
              Rusted Roams <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/portfolio/geo-graphics"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#6B2822] text-[#6B2822] text-xs font-medium uppercase tracking-[0.15em]"
            >
              Geo Graphics
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#6B2822]/40 text-[#2D1F1C] text-xs font-medium uppercase tracking-[0.15em]"
            >
              Shop
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          RIGHT 3/4 SCROLLING EXHIBITION STREAM (75% desktop, 100% mobile)
         ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full lg:ml-[25%] lg:w-3/4">
        {/* ROOM 1 — Hero Showcase: National Gallery (Rusted Roams) */}
        <section className="relative min-h-[82vh] lg:min-h-screen bg-brand-gradient flex flex-col justify-between p-6 md:p-10 xl:p-14 overflow-hidden">
          <OrganicCurves variant="gradient" />

          <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#F3EEE8]/85">
            <span>Featured Work</span>
            <span>Rusted Roams · 2026</span>
          </div>

          {/* Edge-to-Edge Framed Hero Painting for National Gallery */}
          <AnimatedSection className="relative z-10 my-8 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setLightboxPainting(heroPainting)}
              className="group relative aspect-[4/5] max-w-[460px] w-full max-h-[68vh] overflow-hidden border border-[#F3EEE8]/35 bg-[#1D1412] shadow-[0_28px_70px_rgba(29,20,18,0.38)] cursor-pointer text-left"
              aria-label={`Inspect ${heroPainting.title}`}
            >
              <img
                src={heroPainting.image}
                alt={heroPainting.title}
                className="w-full h-full object-cover block transition-transform duration-700 group-hover:scale-[1.04]"
                referrerPolicy="no-referrer"
              />
            </button>
          </AnimatedSection>

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 text-[#F3EEE8]">
            <div>
              <p className="font-display text-3xl sm:text-4xl tracking-[0.06em] leading-none">
                {heroPainting.title}
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#F3EEE8]/80 mt-1.5">
                Rusted Roams · {heroPainting.medium} · {heroPainting.year}
              </p>
            </div>
            <Link
              to="/portfolio/rusted-roams"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F3EEE8]/80 text-[#F3EEE8] hover:bg-[#F3EEE8] hover:text-[#6B2822] text-[11px] uppercase tracking-[0.16em] transition-colors"
            >
              Explore Rusted Roams <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* ROOM 2 — Upcoming Exhibition: Art at Sundown */}
        <section className="bg-[#F3EEE8] border-t border-[#6B2822]">
          <div className="px-6 md:px-10 xl:px-12 py-3.5 border-b border-[#6B2822]/25 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B2822]">
            <span>Upcoming Exhibition</span>
            <span className="hidden sm:inline">Sundown Social Club &times; Rachagold</span>
            <span>12.12.26</span>
          </div>

          <div className="p-6 md:p-10 xl:p-14">
            <AnimatedSection>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="md:col-span-5 lg:col-span-4">
                  <Link
                    to="/exhibition"
                    className="block aspect-[4/5] max-w-xs mx-auto md:max-w-none overflow-hidden border border-[#6B2822]/30 bg-[#F3EEE8] group"
                  >
                    <img
                      src="/images/about/art_at_sundown_poster.jpg"
                      alt="Art at Sundown — Sundown Social Club x Rachagold Exhibition Poster"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </Link>
                </div>

                <div className="md:col-span-7 lg:col-span-8">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#79968B] text-[#F3EEE8] text-[10px] font-medium uppercase tracking-[0.18em] mb-4">
                    Opening Night
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl text-[#6B2822] leading-[0.94] mb-4">
                    Art at <span className="font-editorial-italic text-[#2D1F1C]">Sundown</span>
                  </h2>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#2D1F1C]/75 mb-4">
                    Saturday, December 12, 2026 &middot; From 5PM &middot; 440 Toul Tom Poung,
                    Phnom Penh
                  </p>
                  <p className="tight-sans text-base text-[#2D1F1C]/80 leading-relaxed max-w-xl mb-7">
                    Sundown Social Club &times; Rachagold. A conversation between nature and
                    industry, organic forms and geometric structures, tradition and modernity.
                  </p>
                  <Link
                    to="/exhibition"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#6B2822] hover:bg-[#531E19] text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
                  >
                    Exhibition Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ROOM 3 — Primary Series 01: Rusted Roams */}
        <section className="bg-[#E5DCCD] border-t border-[#6B2822]">
          <div className="px-6 md:px-10 xl:px-12 py-3.5 border-b border-[#6B2822]/25 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B2822]">
            <span>Primary Series 01</span>
            <span className="hidden sm:inline">Rusted Roams</span>
            <span>2026 — Ongoing</span>
          </div>

          <div className="p-6 md:p-10 xl:p-14">
            <AnimatedSection>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
                <div>
                  <h2 className="font-display text-4xl md:text-5xl xl:text-6xl text-[#6B2822] leading-none mb-2">
                    Rusted <span className="font-editorial-italic text-[#2D1F1C]">Roams</span>
                  </h2>
                  <p className="tight-sans text-sm sm:text-base text-[#2D1F1C]/75 max-w-xl">
                    Storied Cambodian landmarks rendered in saturated rust, sunlit ochre, and
                    luminous skies.
                  </p>
                </div>
                <Link
                  to="/portfolio/rusted-roams"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6B2822] hover:text-[#5E7A70] transition-colors font-medium"
                >
                  View Series <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {rustedRoamsPreview.map((painting) => (
                  <button
                    key={painting.id}
                    type="button"
                    onClick={() => setLightboxPainting(painting)}
                    className="group text-left cursor-pointer"
                  >
                    <div className="aspect-[4/5] bg-[#F3EEE8] border border-[#6B2822]/25 group-hover:border-[#6B2822] overflow-hidden transition-colors">
                      <img
                        src={painting.image}
                        alt={painting.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
                        {painting.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#6B2822]/70">
                        {painting.year}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ROOM 4 — Primary Series 02: Geo Graphics (Dark Museum Spotlight) */}
        <section ref={geoSectionRef} id="geo-graphics-section" className="bg-[#1D1412] text-[#F3EEE8] border-t border-[#6B2822]">
          <div className="px-6 md:px-10 xl:px-12 py-3.5 border-b border-[#F3EEE8]/15 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-[#E5DCCD]/75">
            <span>Primary Series 02</span>
            <span className="hidden sm:inline">Cambodia &middot; South Korea &middot; Beyond</span>
            <span>2022 — Present</span>
          </div>

          <div className="p-6 md:p-10 xl:p-14">
            <AnimatedSection>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
                <div>
                  <h2 className="font-display text-4xl md:text-5xl xl:text-6xl text-[#E5DCCD] leading-none mb-2">
                    Geo <span className="font-editorial-italic text-[#79968B]">Graphics</span>
                  </h2>
                  <p className="tight-sans text-sm sm:text-base text-[#E5DCCD]/70 max-w-xl">
                    Observed landscapes and temples from Cambodia, South Korea, and beyond — framed
                    through crisp graphic geometry.
                  </p>
                </div>
                <Link
                  to="/portfolio/geo-graphics"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#E5DCCD] hover:text-[#79968B] transition-colors font-medium"
                >
                  Explore Geo Graphics <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {geoGraphicsPreview.map((painting) => (
                  <button
                    key={painting.id}
                    type="button"
                    onClick={() => setLightboxPainting(painting)}
                    className="group text-left cursor-pointer"
                  >
                    <div className="aspect-[4/5] bg-[#2A1E1B] border border-[#E5DCCD]/15 group-hover:border-[#79968B] overflow-hidden transition-colors">
                      <img
                        src={painting.image}
                        alt={painting.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg text-[#F3EEE8] group-hover:text-[#79968B] transition-colors">
                        {painting.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#E5DCCD]/50">
                        {painting.collection}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ROOM 5 — Secondary Series: Excess Paint */}
        <section ref={epSectionRef} id="excess-paint-section" className="bg-[#F3EEE8] border-t border-[#6B2822]">
          <div className="px-6 md:px-10 xl:px-12 py-3.5 border-b border-[#6B2822]/25 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B2822]">
            <span>Secondary Series</span>
            <span className="hidden sm:inline">Palette Studies</span>
            <span>Zero Studio Waste</span>
          </div>

          <div className="p-6 md:p-10 xl:p-14">
            <AnimatedSection>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
                <div>
                  <h2 className="font-display text-4xl md:text-5xl text-[#6B2822] leading-none mb-2">
                    Excess <span className="font-editorial-italic text-[#2D1F1C]">Paint</span>
                  </h2>
                  <p className="tight-sans text-sm sm:text-base text-[#2D1F1C]/75 max-w-xl">
                    Leftover paint from primary canvases repurposed into spontaneous studies of
                    texture and color.
                  </p>
                </div>
                <Link
                  to="/portfolio/excess-paint"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6B2822] hover:text-[#5E7A70] transition-colors font-medium"
                >
                  Explore Excess Paint <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {excessPaintPreview.map((painting) => (
                  <button
                    key={painting.id}
                    type="button"
                    onClick={() => setLightboxPainting(painting)}
                    className="group text-left cursor-pointer"
                  >
                    <div className="relative aspect-[4/5] bg-[#E5DCCD]/50 border border-[#6B2822]/25 group-hover:border-[#6B2822] overflow-hidden transition-colors">
                      <img
                        src={painting.image}
                        alt={painting.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#79968B] text-[#F3EEE8] text-[10px] uppercase tracking-[0.14em]">
                        EP
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
                        {painting.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#6B2822]/70">
                        {painting.year}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ROOM 6 — Prints & Wearables Shop Preview */}
        <section className="bg-[#E5DCCD] border-t border-[#6B2822]">
          <div className="px-6 md:px-10 xl:px-12 py-3.5 border-b border-[#6B2822]/25 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B2822]">
            <span>The Shop</span>
            <span>Prints &middot; Tees &middot; Totes &middot; Originals</span>
          </div>

          <div className="p-6 md:p-10 xl:p-14">
            <AnimatedSection>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
                <div>
                  <h2 className="font-display text-4xl md:text-5xl text-[#6B2822] leading-none mb-2">
                    Prints &amp;{' '}
                    <span className="font-editorial-italic text-[#2D1F1C]">Wearables</span>
                  </h2>
                  <p className="tight-sans text-sm sm:text-base text-[#2D1F1C]/75">
                    Fine art prints, heavyweight cotton tees, and canvas totes — with Rusted Roams
                    editions coming soon.
                  </p>
                </div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
                >
                  Browse the Shop <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {merchPreview.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/shop/${item.slug}`}
                    className="group block rounded-2xl border border-[#6B2822] bg-[#F3EEE8] overflow-hidden transition-colors hover:bg-[#F3EEE8]/70"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="px-4 py-3 border-t border-[#6B2822]/20 flex flex-col gap-0.5">
                      <span className="tight-sans text-sm font-medium text-[#2D1F1C] leading-snug">
                        {item.title}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B2822]">
                        {item.price}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ROOM 7 — About the Artist Preview */}
        <section className="relative bg-[#F3EEE8] border-t border-[#6B2822] overflow-hidden">
          <OrganicCurves variant="light" className="opacity-55" />

          <div className="relative z-10 p-6 md:p-10 xl:p-14">
            <AnimatedSection>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="md:col-span-4">
                  <div className="aspect-[2/3] max-w-xs mx-auto md:max-w-none rounded-2xl overflow-hidden border border-[#6B2822] bg-[#E5DCCD]">
                    <img
                      src="/images/about/rachel_photo.png"
                      alt="Rachel Goldberg"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="md:col-span-8">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
                    About the Artist
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl text-[#2D1F1C] leading-[0.95] mb-4">
                    Rachel Goldberg
                  </h2>
                  <p className="tight-sans text-base sm:text-lg text-[#2D1F1C]/80 leading-relaxed max-w-xl mb-7">
                    Artist, industrial designer, and educator based in Phnom Penh. Trained in fine
                    art and industrial design, she paints the places where architecture, geometry,
                    and the natural world{' '}
                    <span className="font-editorial-italic text-[#6B2822]">overlap</span>.
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#6B2822] text-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
                    >
                      Artist Statement <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/exhibition#past"
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#2D1F1C]/70 hover:text-[#6B2822] transition-colors"
                    >
                      Past Shows <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Compact Footer inside right stream on desktop */}
        <div className="hidden lg:block">
          <Footer compact />
        </div>
      </div>

      {/* Lightbox */}
      {lightboxPainting && (
        <Lightbox
          isOpen={!!lightboxPainting}
          onClose={() => setLightboxPainting(null)}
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
        />
      )}
    </div>
  );
}
