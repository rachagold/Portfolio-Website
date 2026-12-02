import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../../components/AnimatedSection';
import {
  COLLECTIONS,
  ORIGINALS_BOX,
  RUSTED_ROAMS_COMING_SOON,
  UpcomingCollectionDef,
} from '../../data/collections';
import { useCart } from '../../components/CartProvider';
import { products } from '../../data/products';
import { getPriceRange } from '../../lib/pricing';
import { Filter, ArrowRight, MapPin } from 'lucide-react';
import { USShopComingSoon } from './USShopComingSoon';
import { LocationSelector } from '../../components/LocationSelector';

function OOSBadge() {
  return (
    <span className="absolute top-3 right-3 z-10 bg-[#1D1412]/80 text-[#F3EEE8] text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full backdrop-blur-sm">
      Out of Stock
    </span>
  );
}

function CollectionBox({ col }: { col: (typeof COLLECTIONS)[number] }) {
  return (
    <Link
      to={`/shop/collection/${col.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden border border-[#6B2822] bg-[#F3EEE8] transition-colors"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#E5DCCD]">
        {col.coverImage ? (
          <img
            src={col.coverImage}
            alt={col.displayName}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[#6B2822]/40 text-xs font-medium uppercase tracking-[0.18em]">
              {col.name}
            </span>
          </div>
        )}
        {!col.coverImage && <OOSBadge />}
      </div>

      <div className="px-4 py-3.5 border-t border-[#6B2822]/25 flex items-center justify-between gap-2 bg-[#F3EEE8] group-hover:bg-[#6B2822] transition-colors">
        <div className="min-w-0">
          <span className="block text-[9.5px] uppercase tracking-[0.18em] text-[#6B2822]/75 group-hover:text-[#E5DCCD]/80 transition-colors mb-0.5">
            {col.series}
          </span>
          <p className="font-display text-lg md:text-xl text-[#2D1F1C] group-hover:text-[#F3EEE8] leading-tight transition-colors truncate">
            {col.displayName}
          </p>
        </div>
        <ArrowRight className="w-4 h-4 text-[#6B2822] group-hover:text-[#F3EEE8] shrink-0 transition-all group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

function OriginalsBox() {
  return (
    <Link
      to={ORIGINALS_BOX.href}
      className="group flex flex-col rounded-2xl overflow-hidden border border-[#6B2822] bg-[#1D1412]"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden">
        <img
          src={ORIGINALS_BOX.thumbnail}
          alt="See More Originals"
          className="w-full h-full object-cover opacity-80 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-65"
        />
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <span className="px-6 py-2.5 bg-[#F3EEE8] text-[#6B2822] text-[11px] font-medium uppercase tracking-[0.18em] rounded-full border border-[#6B2822] transition-colors group-hover:bg-[#6B2822] group-hover:text-[#F3EEE8] text-center whitespace-nowrap">
            Explore Original Paintings
          </span>
        </div>
      </div>

      <div className="px-4 py-3.5 border-t border-[#E5DCCD]/20 flex items-center justify-between gap-2 text-[#F3EEE8]">
        <p className="font-display text-lg md:text-xl leading-tight">One-of-a-Kind Originals</p>
        <ArrowRight className="w-4 h-4 text-[#79968B] shrink-0 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

const UpcomingRustedRoamsCard: React.FC<{ item: UpcomingCollectionDef }> = ({ item }) => {
  return (
    <Link
      to="/portfolio/rusted-roams"
      className="group flex flex-col rounded-2xl overflow-hidden border border-dashed border-[#6B2822]/45 hover:border-[#6B2822] bg-[#F3EEE8]/75 transition-colors"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#E5DCCD]/60 p-3 flex items-center justify-center">
        <img
          src={item.previewImage}
          alt={item.displayName}
          loading="lazy"
          className="max-w-full max-h-full object-contain opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#6B2822] text-[#F3EEE8] text-[9.5px] uppercase tracking-[0.16em]">
          Coming Soon
        </span>
      </div>
      <div className="px-4 py-3 border-t border-[#6B2822]/20 flex items-center justify-between gap-2">
        <div>
          <p className="font-display text-lg text-[#2D1F1C] group-hover:text-[#6B2822] leading-tight transition-colors">
            {item.displayName}
          </p>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#2D1F1C]/55 mt-0.5">
            Prints &middot; Tees &middot; Totes
          </p>
        </div>
        <ArrowRight className="w-3.5 h-3.5 text-[#6B2822]/60 group-hover:text-[#6B2822] shrink-0" />
      </div>
    </Link>
  );
}

export function Shop() {
  const { region, location, soldOriginalNames, cambodiaInventory } = useCart();
  const [activeFilter, setActiveFilter] = useState('Show All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  if (location === 'US') {
    return (
      <>
        <USShopComingSoon onChangeLocation={() => setShowLocationModal(true)} />
        {showLocationModal && (
          <LocationSelector forceOpen onClose={() => setShowLocationModal(false)} />
        )}
      </>
    );
  }

  const filterOptions = [
    'Show All',
    'All Tees',
    'All Totes',
    'All Prints',
    'All Postcards',
    'All Originals',
  ];

  const getCategoryFromFilter = (filter: string) => {
    switch (filter) {
      case 'All Tees':
        return 'T-shirts';
      case 'All Totes':
        return 'Totes';
      case 'All Prints':
        return 'Prints';
      case 'All Postcards':
        return 'Postcards';
      case 'All Originals':
        return 'Originals';
      default:
        return null;
    }
  };

  const currentCategory = getCategoryFromFilter(activeFilter);
  const filteredProducts = currentCategory
    ? products
        .filter((p) => p.category === currentCategory)
        .filter((p) => p.category !== 'Originals' || !soldOriginalNames.includes(p.name))
        .filter((p) => {
          if (location !== 'KH' || p.category === 'Originals') return true;
          const inv = cambodiaInventory[p.id];
          return inv && inv.inStock && inv.totalQty > 0;
        })
    : [];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      {/* Swiss Header */}
      <AnimatedSection className="pb-6 border-b border-[#6B2822] mb-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
              RACHAGOLD Studio Editions
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.92]">
              The <span className="font-editorial-italic text-[#2D1F1C]">Shop</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setShowLocationModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6B2822]/40 hover:border-[#6B2822] bg-[#F3EEE8] text-[11px] uppercase tracking-[0.16em] text-[#6B2822] transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Region: {region || 'Select'}</span>
          </button>
        </div>
      </AnimatedSection>

      {/* Evergreen Region Notices */}
      {region === 'Cambodia' && (
        <AnimatedSection className="mb-10">
          <div className="bg-[#F3EEE8] border border-[#6B2822]/35 rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <p className="tight-sans text-sm text-[#2D1F1C]/85">
              <span className="font-medium uppercase tracking-[0.14em] text-xs text-[#6B2822] mr-2">
                Cambodia —
              </span>
              Local Phnom Penh delivery via Grab or studio pickup · Payment via ABA Pay or card.
            </p>
          </div>
        </AnimatedSection>
      )}
      {region === 'International' && (
        <AnimatedSection className="mb-10">
          <div className="bg-[#F3EEE8] border border-[#6B2822]/35 rounded-2xl px-6 py-4">
            <p className="tight-sans text-sm text-[#2D1F1C]/85">
              <span className="font-medium uppercase tracking-[0.14em] text-xs text-[#6B2822] mr-2">
                International Orders —
              </span>
              Rachel will reach out directly after checkout to confirm your shipping timeline.
            </p>
          </div>
        </AnimatedSection>
      )}
      {region === 'Other' && (
        <AnimatedSection className="mb-10">
          <div className="bg-[#F3EEE8] border border-[#6B2822]/35 rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <p className="tight-sans text-sm text-[#2D1F1C]/85">
              <span className="font-medium uppercase tracking-[0.14em] text-xs text-[#6B2822] mr-2">
                Browse Only —
              </span>
              Contact Rachel directly to arrange a special order for your region.
            </p>
            <div className="flex gap-5 text-[11px] uppercase tracking-[0.16em] font-medium text-[#6B2822]">
              <a
                href="https://instagram.com/rachagold.art"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#5E7A70]"
              >
                Instagram
              </a>
              <a
                href="https://t.me/+17459164"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#5E7A70]"
              >
                Telegram
              </a>
              <a
                href="https://wa.me/12406889866"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#5E7A70]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </AnimatedSection>
      )}

      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar / Filter Rail */}
        <aside className="md:w-52 shrink-0">
          <div className="md:hidden mb-4">
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 text-[#6B2822] font-medium uppercase tracking-[0.16em] text-xs bg-[#F3EEE8] px-5 py-3 rounded-full w-full justify-center border border-[#6B2822] cursor-pointer"
            >
              <Filter className="w-3.5 h-3.5" />
              Filter: {activeFilter}
            </button>
          </div>

          <div
            className={`${isFilterOpen ? 'block' : 'hidden'} md:block sticky top-24 md:border-r md:border-[#6B2822]/25 md:pr-6`}
          >
            <p className="hidden md:block text-[10px] uppercase tracking-[0.22em] text-[#6B2822]/65 mb-4">
              Filter By
            </p>
            <ul className="flex flex-col gap-3 pb-4">
              {filterOptions.map((option) => (
                <li key={option}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter(option);
                      setIsFilterOpen(false);
                    }}
                    className={`text-xs uppercase tracking-[0.16em] transition-colors text-left w-full py-1 cursor-pointer ${
                      activeFilter === option
                        ? 'text-[#5E7A70] font-semibold'
                        : 'text-[#2D1F1C]/65 hover:text-[#6B2822]'
                    }`}
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Dynamic Content */}
        <div className="flex-1">
          {activeFilter === 'Show All' ? (
            <div className="space-y-16">
              <AnimatedSection>
                <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-[#6B2822]/30">
                  <h2 className="font-display text-2xl sm:text-3xl text-[#6B2822]">
                    Geo Graphics &amp; Excess Paint
                  </h2>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#2D1F1C]/55">
                    Available Editions
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {COLLECTIONS.map((col, i) => (
                    <AnimatedSection key={col.slug} delay={i * 0.04}>
                      <CollectionBox col={col} />
                    </AnimatedSection>
                  ))}
                  <AnimatedSection delay={COLLECTIONS.length * 0.04}>
                    <OriginalsBox />
                  </AnimatedSection>
                </div>
              </AnimatedSection>

              {/* Rusted Roams — Coming Soon Filler Section */}
              <AnimatedSection>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-6 border-b border-[#6B2822]/30">
                  <h2 className="font-display text-2xl sm:text-3xl text-[#6B2822]">
                    Rusted <span className="font-editorial-italic text-[#2D1F1C]">Roams</span>
                  </h2>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#79968B] font-medium">
                    Prints &amp; Merch Coming Soon
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {RUSTED_ROAMS_COMING_SOON.map((item) => (
                    <UpcomingRustedRoamsCard key={item.name} item={item} />
                  ))}
                </div>
              </AnimatedSection>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
              {filteredProducts.map((product, i) => (
                <AnimatedSection key={product.id} delay={i * 0.04} className="break-inside-avoid mb-6">
                  <Link
                    to={`/shop/${product.slug}`}
                    className="group block rounded-2xl overflow-hidden border border-[#6B2822]/30 hover:border-[#6B2822] bg-[#F3EEE8] transition-colors"
                  >
                    <div className="overflow-hidden bg-[#E5DCCD]/45 p-3">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full aspect-square flex items-center justify-center">
                          <span className="text-[#6B2822]/35 text-xs uppercase tracking-[0.16em]">
                            No preview
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-4 border-t border-[#6B2822]/15">
                      <h3 className="font-display text-lg text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors mb-1">
                        {product.name}
                      </h3>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6B2822]">
                        {getPriceRange(product, region, location)}
                      </p>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}

              {filteredProducts.length === 0 && (
                <div className="text-center py-24 text-[#2D1F1C]/55 w-full col-span-full">
                  No products currently available in this category.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {showLocationModal && (
        <LocationSelector forceOpen onClose={() => setShowLocationModal(false)} />
      )}
    </div>
  );
}
