import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../../components/AnimatedSection';
import { originalArtworks } from '../../data/originalArtworks';
import { useCart } from '../../components/CartProvider';
import { getPriceRange } from '../../lib/pricing';
import { ChevronRight, ArrowLeft } from 'lucide-react';

export function OriginalsGallery() {
  const { region, location, soldOriginalNames } = useCart();

  const availableOriginals = originalArtworks.filter((p) => !soldOriginalNames.includes(p.name));

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6B2822]/75 mb-8">
        <Link to="/shop" className="hover:text-[#2D1F1C] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2D1F1C] font-medium">Originals</span>
      </nav>

      <AnimatedSection className="pb-6 border-b border-[#6B2822] mb-12">
        <h1 className="font-display text-5xl sm:text-6xl text-[#6B2822] leading-[0.94] mb-3">
          Original <span className="font-editorial-italic text-[#2D1F1C]">Artworks</span>
        </h1>
        <p className="tight-sans text-base text-[#2D1F1C]/75 max-w-2xl leading-relaxed">
          One-of-a-kind acrylic paintings on canvas or panel — each signed and accompanied by a
          certificate of authenticity.
        </p>
      </AnimatedSection>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-7">
        {availableOriginals.map((product, i) => (
          <AnimatedSection key={product.id} delay={i * 0.04} className="break-inside-avoid mb-7">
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
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full aspect-square flex items-center justify-center">
                    <span className="text-[#6B2822]/35 text-xs uppercase tracking-[0.18em]">
                      No preview
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-[#6B2822]/15 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-lg text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6B2822] shrink-0">
                  {getPriceRange(product, region, location)}
                </p>
              </div>
            </Link>
          </AnimatedSection>
        ))}

        {availableOriginals.length === 0 && (
          <div className="text-center py-24 text-[#2D1F1C]/55 w-full">
            All original artworks have been sold. Check back soon for new works.
          </div>
        )}
      </div>

      <AnimatedSection delay={0.2} className="mt-16 pt-8 border-t border-[#6B2822]/25 text-center">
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
