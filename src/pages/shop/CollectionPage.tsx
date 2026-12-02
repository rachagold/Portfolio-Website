import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatedSection } from '../../components/AnimatedSection';
import { COLLECTIONS, CollectionDef, CollectionTileDef } from '../../data/collections';
import { products } from '../../data/products';
import { useCart } from '../../components/CartProvider';
import { getPriceRange } from '../../lib/pricing';
import { ChevronRight, ArrowLeft } from 'lucide-react';

function OOSBadge({ small }: { small?: boolean }) {
  return (
    <span
      className={`absolute z-10 bg-[#1D1412]/80 text-[#F3EEE8] uppercase tracking-[0.16em] rounded-full backdrop-blur-sm ${
        small ? 'top-2 right-2 text-[9px] px-2.5 py-0.5' : 'top-3 right-3 text-[10px] px-3 py-1'
      }`}
    >
      Out of Stock
    </span>
  );
}

interface TileProps {
  label: string;
  tile: CollectionTileDef;
}

function ProductTile({ label, tile }: TileProps) {
  const { region, location } = useCart();
  const product = products.find((p) => p.slug === tile.slug);
  const priceStr = product ? getPriceRange(product, region, location) : '';

  return (
    <Link
      to={`/shop/${tile.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden border border-[#6B2822]/35 hover:border-[#6B2822] bg-[#F3EEE8] transition-colors"
    >
      <div className="relative overflow-hidden aspect-square bg-[#E5DCCD]/50">
        {tile.thumbnail ? (
          <img
            src={tile.thumbnail}
            alt={label}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[#6B2822]/35 text-xs uppercase tracking-[0.18em]">{label}</span>
          </div>
        )}
        {!tile.thumbnail && <OOSBadge small />}
      </div>

      <div className="p-4 border-t border-[#6B2822]/15">
        <p className="font-display text-lg text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
          {label}
        </p>
        {priceStr && (
          <p className="text-xs uppercase tracking-[0.14em] text-[#6B2822]/80 mt-0.5">{priceStr}</p>
        )}
      </div>
    </Link>
  );
}

export function CollectionPage() {
  const { collectionSlug } = useParams<{ collectionSlug: string }>();
  const { soldOriginalNames, location, cambodiaInventory } = useCart();

  const col: CollectionDef | undefined = COLLECTIONS.find((c) => c.slug === collectionSlug);

  if (!col) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <p className="text-[#2D1F1C]/65 mb-6">Collection not found.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#6B2822] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
        </Link>
      </div>
    );
  }

  const tiles: { label: string; tile: CollectionTileDef | undefined }[] = [
    { label: 'Prints', tile: col.tiles.prints },
    { label: 'Postcards', tile: col.tiles.postcards },
    { label: 'Tees', tile: col.tiles.tees },
    { label: 'Totes', tile: col.tiles.totes },
    { label: 'Original', tile: col.tiles.original },
  ].filter(({ label, tile }) => {
    if (!tile || !tile.slug) return false;
    const product = products.find((p) => p.slug === tile.slug);
    if (!product) return false;

    if (label === 'Original') {
      if (soldOriginalNames.includes(product.name)) return false;
    } else if (location === 'KH') {
      const inv = cambodiaInventory[product.id];
      if (!inv || !inv.inStock || inv.totalQty === 0) return false;
    }
    return true;
  }) as { label: string; tile: CollectionTileDef }[];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6B2822]/75 mb-8">
        <Link to="/shop" className="hover:text-[#2D1F1C] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2D1F1C] font-medium">{col.displayName}</span>
      </nav>

      {/* Banner */}
      <AnimatedSection className="mb-12">
        <div className="relative rounded-3xl overflow-hidden border border-[#6B2822] bg-[#F3EEE8]">
          {col.coverImage ? (
            <img
              src={col.coverImage}
              alt={col.displayName}
              className="w-full max-h-[460px] object-cover"
            />
          ) : (
            <div className="w-full h-64 flex items-center justify-center">
              <span className="text-[#6B2822]/40 text-xs uppercase tracking-[0.2em]">
                Cover coming soon
              </span>
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-[#1D1412]/80 via-[#1D1412]/25 to-transparent">
            <h1 className="font-display text-4xl md:text-6xl text-[#F3EEE8] leading-none">
              {col.displayName}
            </h1>
          </div>
        </div>
      </AnimatedSection>

      {/* Product Type Grid */}
      <AnimatedSection delay={0.1}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
          {tiles.map(({ label, tile }, i) => (
            <AnimatedSection key={label} delay={i * 0.05}>
              <ProductTile label={label} tile={tile} />
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.25} className="mt-16 pt-8 border-t border-[#6B2822]/25 text-center">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6B2822] hover:text-[#5E7A70] transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to all collections
        </Link>
      </AnimatedSection>
    </div>
  );
}
