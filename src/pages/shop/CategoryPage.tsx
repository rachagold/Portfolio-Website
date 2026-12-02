import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatedSection } from '../../components/AnimatedSection';
import { products } from '../../data/products';
import { useCart } from '../../components/CartProvider';
import { getPriceRange } from '../../lib/pricing';
import { ChevronRight, ArrowLeft } from 'lucide-react';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const { region, location, cambodiaInventory } = useCart();

  const categoryProducts = products
    .filter((p) => p.category.toLowerCase() === categorySlug?.toLowerCase())
    .filter((p) => {
      if (location !== 'KH' || p.category === 'Originals') return true;
      const inv = cambodiaInventory[p.id];
      return inv && inv.inStock && inv.totalQty > 0;
    });

  const title =
    categoryProducts.length > 0
      ? categoryProducts[0].category
      : categorySlug
        ? categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1)
        : 'Category';

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6B2822]/75 mb-8">
        <Link to="/shop" className="hover:text-[#2D1F1C] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2D1F1C] font-medium">{title}</span>
      </nav>

      <AnimatedSection className="pb-6 border-b border-[#6B2822] mb-12">
        <h1 className="font-display text-5xl sm:text-6xl text-[#6B2822] leading-[0.94] mb-2">
          All <span className="font-editorial-italic text-[#2D1F1C]">{title}</span>
        </h1>
        <p className="tight-sans text-base text-[#2D1F1C]/75">
          Complete catalog of {title.toLowerCase()}.
        </p>
      </AnimatedSection>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-7">
        {categoryProducts.map((product, i) => (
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
                    referrerPolicy="no-referrer"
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
      </div>

      {categoryProducts.length === 0 && (
        <div className="text-center py-24">
          <p className="text-[#2D1F1C]/55">No products found for this category.</p>
        </div>
      )}

      <AnimatedSection delay={0.2} className="mt-16 pt-8 border-t border-[#6B2822]/25 text-center">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6B2822] hover:text-[#5E7A70] transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
        </Link>
      </AnimatedSection>
    </div>
  );
}
