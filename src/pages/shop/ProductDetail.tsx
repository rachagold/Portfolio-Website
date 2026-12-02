import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatedSection } from '../../components/AnimatedSection';
import { Lens } from '../../components/Lens';
import { products } from '../../data/products';
import { COLLECTIONS } from '../../data/collections';
import { useCart } from '../../components/CartProvider';
import { getPrice, getPriceRange, getCurrencyPrefix } from '../../lib/pricing';
import { ChevronRight, ChevronDown, Minus, Plus, ArrowLeft } from 'lucide-react';

function resolveCollectionBreadcrumb(slug: string): { name: string; href: string } | null {
  for (const col of COLLECTIONS) {
    const typeMap = col.tiles;
    if (
      typeMap.prints.slug === slug ||
      typeMap.tees.slug === slug ||
      typeMap.totes.slug === slug ||
      typeMap.postcards?.slug === slug ||
      typeMap.original.slug === slug
    ) {
      return { name: col.displayName, href: `/shop/collection/${col.slug}` };
    }
  }
  return null;
}

function resolveTypeLabel(slug: string): string {
  for (const col of COLLECTIONS) {
    if (col.tiles.prints.slug === slug) return 'Prints';
    if (col.tiles.tees.slug === slug) return 'Tees';
    if (col.tiles.totes.slug === slug) return 'Totes';
    if (col.tiles.postcards?.slug === slug) return 'Postcards';
    if (col.tiles.original.slug === slug) return 'Original';
  }
  return '';
}

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);
  const { addToCart, region, location, soldOriginalNames, cambodiaInventory } = useCart();
  const currencyPrefix = getCurrencyPrefix(location);

  const getStockForSelection = (color?: string, size?: string): number => {
    if (!product || location !== 'KH' || product.category === 'Originals') {
      return Infinity;
    }
    const inv = cambodiaInventory[product.id];
    if (!inv) return 0;

    const normalizeSize = (sz: string): string => {
      const s = sz.toLowerCase().trim();
      if (s === 'small' || s === 's') return 's';
      if (s === 'medium' || s === 'm') return 'm';
      if (s === 'large' || s === 'l') return 'l';
      if (s === 'x-large' || s === 'xl') return 'xl';
      if (s === 'xx-large' || s === 'xxl') return 'xxl';
      if (s.includes('standard')) return 'standard';
      if (s.includes('large')) return 'large';
      if (s.includes('a3')) return 'a3';
      if (s.includes('a4')) return 'a4';
      if (s.includes('a2')) return 'a2';
      if (s.includes('postcard') || s.includes('post card') || s === 'a6') return 'postcard';
      return s;
    };
    const normalizeColor = (col: string): string => col.toLowerCase().trim();

    if (product.category === 'T-shirts' || product.category === 'Totes') {
      if (!color || !size) return inv.totalQty;
      const key = `${normalizeColor(color)}_${normalizeSize(size)}`;
      return inv.quantities[key] || 0;
    }

    if (product.category === 'Prints') {
      if (!size) return inv.totalQty;
      const key = normalizeSize(size);
      return inv.quantities[key] || 0;
    }

    if (product.category === 'Postcards') {
      return inv.quantities['single'] || 0;
    }

    return 0;
  };

  const isSizeOOS = (size: string): boolean => {
    if (!product || location !== 'KH' || product.category === 'Originals') return false;
    if (product.category === 'Prints') return getStockForSelection(undefined, size) === 0;
    if (product.category === 'T-shirts' || product.category === 'Totes') {
      if (selectedColor) return getStockForSelection(selectedColor, size) === 0;
      return (product.colors || []).every((c) => getStockForSelection(c, size) === 0);
    }
    return false;
  };

  const isColorOOS = (color: string): boolean => {
    if (!product || location !== 'KH' || product.category === 'Originals') return false;
    if (product.category === 'T-shirts' || product.category === 'Totes') {
      if (selectedSize) return getStockForSelection(color, selectedSize) === 0;
      return (product.sizes || []).every((s) => getStockForSelection(color, s) === 0);
    }
    return false;
  };

  const isSoldOriginal =
    product?.category === 'Originals' && soldOriginalNames.includes(product.name);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'Sizing' | 'Shipping'>('Sizing');
  const [displayPrice, setDisplayPrice] = useState(product?.price || 0);

  const findVersion2 = (baseImg: string) => {
    if (!product) return baseImg;
    const dotIdx = baseImg.lastIndexOf('.');
    if (dotIdx === -1) return baseImg;
    const pathWithoutExt = baseImg.substring(0, dotIdx);
    const ext = baseImg.substring(dotIdx);
    const altPath = `${pathWithoutExt} 2${ext}`;
    const foundAlt = product.images.find((img) => img.toLowerCase() === altPath.toLowerCase());
    return foundAlt || baseImg;
  };

  useEffect(() => {
    if (product) {
      setDisplayPrice(getPrice(product, region, selectedSize || undefined, location));
    }
  }, [selectedSize, product, region, location]);

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
    if (product?.sizeImages && product.sizeImages[size]) {
      const targetImg = findVersion2(product.sizeImages[size]);
      const idx = product.images.indexOf(targetImg);
      if (idx >= 0) setActiveImage(idx);
    }
  };

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    if (product?.colorImages && product.colorImages[color]) {
      const targetImg = findVersion2(product.colorImages[color]);
      const idx = product.images.indexOf(targetImg);
      if (idx >= 0) setActiveImage(idx);
    }
  };

  useEffect(() => {
    if (product) {
      setSelectedColor('');
      setSelectedSize('');
      setQuantity(1);

      const isPrintOverview =
        product.category === 'Prints' &&
        (product.images[0]?.toLowerCase().includes('all prints') ||
          product.images[0]?.toLowerCase().includes('all posters') ||
          product.images[0]?.toLowerCase().includes(' - all.png') ||
          product.images[0]?.toLowerCase().includes(' - all.jpg'));

      if (isPrintOverview) {
        setActiveImage(0);
      } else {
        const altIdx = product.images.findIndex(
          (img) =>
            img.toLowerCase().includes(' 2.png') ||
            img.toLowerCase().includes(' 2.jpg') ||
            img.toLowerCase().includes(' 2.webp')
        );
        setActiveImage(altIdx !== -1 ? altIdx : 0);
      }
    }
  }, [product?.slug]);

  useEffect(() => {
    if (product && location === 'KH' && product.category !== 'Originals') {
      const currentStock = getStockForSelection(selectedColor, selectedSize);
      if (currentStock !== Infinity && quantity > currentStock) {
        setQuantity(Math.max(1, currentStock));
      }
    }
  }, [selectedColor, selectedSize, cambodiaInventory, location, product, quantity]);

  const inv = cambodiaInventory[product?.id || ''];
  const isKHHidden =
    location === 'KH' &&
    product?.category !== 'Originals' &&
    (!inv || !inv.inStock || inv.totalQty === 0);

  if (!product || isKHHidden) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <p className="text-[#2D1F1C]/65 mb-6">Product not found.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6B2822] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
        </Link>
      </div>
    );
  }

  const collectionCrumb = resolveCollectionBreadcrumb(product.slug);
  const typeLabel = resolveTypeLabel(product.slug);
  const hasImages = product.images.length > 0 && product.image !== '';
  const safeActiveImage = Math.min(activeImage, Math.max(0, product.images.length - 1));

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize, displayPrice);
  };

  // Related Products
  let leftItems: typeof products = [];
  if (product.category === 'Originals') {
    const allOriginals = products.filter((p) => p.category === 'Originals' && p.id !== product.id);
    const getSeriesBase = (name: string) => {
      const series = [
        'Russian Market',
        'Phnom Aoral',
        'Jeju',
        'Koh Rong',
        'Independence',
        'Phnom Penh',
        'Battambang',
        'Nowon-Gu',
        'Nami Island',
        'Dobongsan',
        'Myeongdong',
        'Bangkok',
        'Golden Ganesha',
        'Rocky Mountains',
      ];
      for (const s of series) if (name.includes(s)) return s;
      return name.split(' ').slice(0, 2).join(' ');
    };
    const currentSeries = getSeriesBase(product.name);
    const matchingOriginals = allOriginals.filter((p) => p.name.includes(currentSeries));
    if (matchingOriginals.length >= 2) {
      leftItems = matchingOriginals.slice(0, 2);
    } else {
      const remaining = allOriginals.filter((p) => !matchingOriginals.find((m) => m.id === p.id));
      leftItems = [...matchingOriginals, ...remaining].slice(0, 2);
    }
  } else {
    leftItems = products
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 2);
  }

  let rightItems: typeof products = [];
  if (collectionCrumb) {
    const collectionSlug = collectionCrumb.href.split('/').pop();
    const currentCollection = COLLECTIONS.find((c) => c.slug === collectionSlug);
    if (currentCollection) {
      const artworkSlugs = [
        currentCollection.tiles.prints.slug,
        currentCollection.tiles.tees.slug,
        currentCollection.tiles.totes.slug,
        currentCollection.tiles.postcards?.slug,
        currentCollection.tiles.original.slug,
      ].filter(Boolean) as string[];

      rightItems = products
        .filter(
          (p) =>
            p.id !== product.id &&
            artworkSlugs.includes(p.slug) &&
            !leftItems.find((li) => li.id === p.id)
        )
        .slice(0, 2);
    }
  }

  const finalRelated = [...leftItems, ...rightItems];
  if (finalRelated.length < 4) {
    const fallback = products.filter(
      (p) => p.id !== product.id && !finalRelated.find((r) => r.id === p.id)
    );
    finalRelated.push(...fallback.slice(0, 4 - finalRelated.length));
  }

  const increaseQuantity = () => {
    const currentStock = getStockForSelection(selectedColor, selectedSize);
    setQuantity((prev) => (currentStock !== Infinity && prev >= currentStock ? prev : prev + 1));
  };
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6B2822]/75 mb-10 flex-wrap">
        <Link to="/shop" className="hover:text-[#2D1F1C] transition-colors">
          Shop
        </Link>
        {collectionCrumb && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={collectionCrumb.href} className="hover:text-[#2D1F1C] transition-colors">
              {collectionCrumb.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2D1F1C] font-medium">{typeLabel || product.category}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24">
        {/* Images */}
        <AnimatedSection direction="right">
          {hasImages ? (
            <>
              <Lens zoomFactor={2.5} lensSize={200}>
                <div className="aspect-square bg-[#F3EEE8] border border-[#6B2822]/35 rounded-3xl p-6 mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.images[safeActiveImage]}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain transition-opacity duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </Lens>

              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 pt-1 snap-x no-scrollbar scroll-smooth">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`w-20 h-20 flex-shrink-0 bg-[#F3EEE8] rounded-xl p-1.5 border transition-all duration-200 snap-start cursor-pointer ${
                        safeActiveImage === i
                          ? 'border-[#6B2822] ring-1 ring-[#6B2822]'
                          : 'border-[#6B2822]/20 hover:border-[#6B2822]/60'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="aspect-square bg-[#F3EEE8] border border-[#6B2822]/30 rounded-3xl flex items-center justify-center">
              <p className="text-[#6B2822]/50 text-xs uppercase tracking-[0.2em]">
                Preview coming soon
              </p>
            </div>
          )}
        </AnimatedSection>

        {/* Details */}
        <AnimatedSection direction="left" delay={0.1}>
          <div className="pb-6 border-b border-[#6B2822] mb-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-2">
              {product.category}
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-[#6B2822] leading-[0.96] mb-3">
              {product.name}
            </h1>
            <p className="tight-sans text-2xl font-medium text-[#2D1F1C]">
              {currencyPrefix}
              {displayPrice.toFixed(2)}
            </p>
          </div>

          <div className="tight-sans text-[#2D1F1C]/80 text-sm mb-8 leading-relaxed space-y-1.5">
            {product.category === 'T-shirts' && (
              <>
                <p>Relaxed, oversized silhouette.</p>
                <p>100% cotton · 250 GSM heavyweight fabric.</p>
              </>
            )}
            {product.category === 'Prints' && (
              <p className="text-[#6B2822]">High-quality glossy 300gsm archival prints.</p>
            )}
            {product.category !== 'T-shirts' && product.category !== 'Prints' && (
              <p>{product.description}</p>
            )}
          </div>

          {!product.inStock && (
            <div className="mb-6 px-5 py-3 bg-[#6B2822]/10 border border-[#6B2822]/25 rounded-2xl text-[#6B2822] text-sm">
              This product is coming soon — studio assets are being prepared.
            </div>
          )}

          {isSoldOriginal && (
            <div className="mb-6 px-5 py-3 bg-[#2D1F1C]/10 border border-[#2D1F1C]/20 rounded-2xl text-[#2D1F1C] text-sm">
              This original artwork has been sold and remains part of the portfolio archive.
            </div>
          )}

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-5">
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6B2822] mb-2">
                Size
              </label>
              <div className="relative">
                <select
                  value={selectedSize}
                  onChange={(e) => handleSizeChange(e.target.value)}
                  className={`w-full appearance-none bg-[#F3EEE8] border border-[#6B2822] rounded-full px-6 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6B2822]/30 cursor-pointer ${
                    !selectedSize ? 'text-[#2D1F1C]/50' : 'text-[#2D1F1C]'
                  }`}
                >
                  <option value="" disabled>
                    Select a size...
                  </option>
                  {product.sizes.map((size) => {
                    const oos = isSizeOOS(size);
                    return (
                      <option key={size} value={size} disabled={oos}>
                        {size} {oos ? '(Out of Stock)' : ''}
                      </option>
                    );
                  })}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B2822] pointer-events-none" />
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-7">
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6B2822] mb-2">
                Color
              </label>
              <div className="relative">
                <select
                  value={selectedColor}
                  onChange={(e) => handleColorChange(e.target.value)}
                  className={`w-full appearance-none bg-[#F3EEE8] border border-[#6B2822] rounded-full px-6 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6B2822]/30 cursor-pointer ${
                    !selectedColor ? 'text-[#2D1F1C]/50' : 'text-[#2D1F1C]'
                  }`}
                >
                  <option value="" disabled>
                    Select a color...
                  </option>
                  {product.colors.map((color) => {
                    const oos = isColorOOS(color);
                    return (
                      <option key={color} value={color} disabled={oos}>
                        {color} {oos ? '(Out of Stock)' : ''}
                      </option>
                    );
                  })}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B2822] pointer-events-none" />
              </div>
            </div>
          )}

          {/* Add to Bag / Contact */}
          {region === 'Other' ? (
            <div className="flex flex-col gap-3 mb-10">
              <Link
                to="/contact"
                className="w-full bg-[#6B2822] hover:bg-[#531E19] text-[#F3EEE8] py-4 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors text-center"
              >
                Contact Rachel for Special Order
              </Link>
              <p className="text-[#2D1F1C]/55 text-xs text-center">
                Special shipping arrangements available upon inquiry.
              </p>
            </div>
          ) : isSoldOriginal ? (
            <div className="mb-10">
              <button
                type="button"
                disabled
                className="w-full py-4 rounded-full text-xs uppercase tracking-[0.18em] font-medium bg-[#2D1F1C]/15 cursor-not-allowed text-[#2D1F1C]/50"
              >
                Sold
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3.5 mb-10">
              {product.category !== 'Originals' && (
                <div className="flex items-center bg-[#F3EEE8] border border-[#6B2822] rounded-full px-4 py-2.5">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    className="text-[#6B2822] hover:text-[#2D1F1C] p-1 transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm text-[#2D1F1C] font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={increaseQuantity}
                    className="text-[#6B2822] hover:text-[#2D1F1C] p-1 transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {(() => {
                const noOptionsSelected =
                  (product.sizes?.length && !selectedSize) ||
                  (product.colors?.length && !selectedColor);
                const isOutOfStock =
                  location === 'KH' &&
                  product.category !== 'Originals' &&
                  !noOptionsSelected &&
                  getStockForSelection(selectedColor, selectedSize) === 0;
                const disabled = Boolean(noOptionsSelected) || !product.inStock || isOutOfStock;
                return (
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={disabled}
                    className={`flex-1 py-4 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors ${
                      disabled
                        ? 'bg-[#79968B]/45 cursor-not-allowed text-[#F3EEE8]/80'
                        : 'bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] cursor-pointer'
                    }`}
                  >
                    {!product.inStock || isOutOfStock
                      ? 'Out of Stock'
                      : noOptionsSelected
                        ? 'Select Options'
                        : 'Add to Bag'}
                  </button>
                );
              })()}
            </div>
          )}

          {/* Hairline Tabs */}
          <div className="border-t border-[#6B2822]">
            <div className="flex gap-8 border-b border-[#6B2822]/25">
              {(['Sizing', 'Shipping'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 text-xs uppercase tracking-[0.18em] font-medium transition-colors relative cursor-pointer ${
                    activeTab === tab
                      ? 'text-[#6B2822]'
                      : 'text-[#2D1F1C]/55 hover:text-[#2D1F1C]'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#6B2822]" />
                  )}
                </button>
              ))}
            </div>

            <div className="py-6 tight-sans text-[#2D1F1C]/80 leading-relaxed text-sm">
              {activeTab === 'Sizing' && (
                <div className="space-y-2">
                  {product.category === 'T-shirts' && (
                    <ul className="space-y-1.5">
                      <li>
                        <span className="font-medium text-[#2D1F1C]">Small:</span> Length 66 &times;
                        Width 50 cm
                      </li>
                      <li>
                        <span className="font-medium text-[#2D1F1C]">Medium:</span> Length 71 &times;
                        Width 53 cm
                      </li>
                      <li>
                        <span className="font-medium text-[#2D1F1C]">Large:</span> Length 73 &times;
                        Width 55 cm
                      </li>
                      <li>
                        <span className="font-medium text-[#2D1F1C]">X-Large:</span> Length 74
                        &times; Width 57 cm
                      </li>
                      <li>
                        <span className="font-medium text-[#2D1F1C]">XX-Large:</span> Length 77
                        &times; Width 64 cm
                      </li>
                    </ul>
                  )}
                  {product.category === 'Totes' && (
                    <ul className="space-y-1.5">
                      <li>
                        <span className="font-medium text-[#2D1F1C]">Standard:</span> 38 &times; 42
                        cm
                      </li>
                      <li>
                        <span className="font-medium text-[#2D1F1C]">Large:</span> 44 &times; 34 cm
                      </li>
                    </ul>
                  )}
                  {product.category === 'Prints' && (
                    <ul className="space-y-1.5">
                      <li>
                        <span className="font-medium text-[#2D1F1C]">A2 (Large):</span> 42 &times;
                        59.4 cm
                      </li>
                      <li>
                        <span className="font-medium text-[#2D1F1C]">A3 (Medium):</span> 29.7 &times;
                        42 cm
                      </li>
                      <li>
                        <span className="font-medium text-[#2D1F1C]">A4 (Small):</span> 21 &times;
                        29.7 cm
                      </li>
                    </ul>
                  )}
                  {product.category === 'Postcards' && (
                    <p>
                      <span className="font-medium text-[#2D1F1C]">A6 Postcard:</span> 10.5 &times;
                      14.8 cm
                    </p>
                  )}
                  {product.category !== 'T-shirts' &&
                    product.category !== 'Totes' &&
                    product.category !== 'Prints' &&
                    product.category !== 'Postcards' && (
                      <p>Please refer to the artwork description for exact canvas dimensions.</p>
                    )}
                </div>
              )}

              {activeTab === 'Shipping' && (
                <div className="space-y-3">
                  {region === 'Cambodia' ? (
                    <>
                      <p>
                        Local Phnom Penh delivery available via Grab, or studio/exhibition pickup by
                        arrangement.
                      </p>
                      <p>
                        Share your Google Maps link or Grab pin at checkout to coordinate delivery.
                      </p>
                    </>
                  ) : (
                    <p>
                      International orders are coordinated personally — Rachel will reach out after
                      checkout to confirm packaging and delivery timelines.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Related Products */}
      {finalRelated.length > 0 && (
        <AnimatedSection>
          <div className="pt-12 border-t border-[#6B2822] mb-10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <h2 className="font-display text-3xl sm:text-4xl text-[#6B2822]">
                You Might Also <span className="font-editorial-italic text-[#2D1F1C]">Like</span>
              </h2>
              <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-[#6B2822]">
                {product.category === 'Originals' ? (
                  <Link to="/shop/originals" className="hover:text-[#5E7A70] transition-colors">
                    All Originals
                  </Link>
                ) : (
                  <Link
                    to={`/shop/category/${product.category.toLowerCase()}`}
                    className="hover:text-[#5E7A70] transition-colors"
                  >
                    All {product.category}
                  </Link>
                )}
                {collectionCrumb && (
                  <Link to={collectionCrumb.href} className="hover:text-[#5E7A70] transition-colors">
                    More from {collectionCrumb.name.replace(' Collection', '')}
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {finalRelated.map((rp) => (
              <Link
                key={rp.id}
                to={`/shop/${rp.slug}`}
                className="group rounded-2xl overflow-hidden border border-[#6B2822]/30 hover:border-[#6B2822] bg-[#F3EEE8] transition-colors"
              >
                <div className="aspect-square overflow-hidden bg-[#E5DCCD]/45 p-3">
                  {rp.image ? (
                    <img
                      src={rp.image}
                      alt={rp.name}
                      className="w-full h-full object-cover rounded-xl group-hover:scale-[1.04] transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-[#6B2822]/35 text-xs uppercase tracking-[0.16em]">
                        Coming soon
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 border-t border-[#6B2822]/15">
                  <h3 className="font-display text-base text-[#2D1F1C] group-hover:text-[#6B2822] transition-colors mb-0.5 truncate">
                    {rp.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6B2822]">
                    {getPriceRange(rp, region, location)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      )}
    </div>
  );
}
