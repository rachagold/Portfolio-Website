import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, animate } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COLLECTIONS } from '../data/collections';

interface LightboxProps {
  image: string;
  title: string;
  description?: string;
  year?: string;
  medium?: string;
  dimensions?: string;
  status?: 'Available' | 'Sold' | 'Commissioned';
  isOpen: boolean;
  onClose: () => void;
  price?: number;
}

export function Lightbox({
  image,
  title,
  description,
  year,
  medium,
  dimensions,
  status,
  isOpen,
  onClose,
  price,
}: LightboxProps) {
  const [zoomLevel, setZoomLevel] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const scale = useMotionValue(1);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const smoothScale = useSpring(scale, springConfig);
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const [constraints, setConstraints] = useState({ left: 0, right: 0, top: 0, bottom: 0 });

  const updateConstraints = useCallback(() => {
    if (!containerRef.current || !imageRef.current) return;
    const container = containerRef.current.getBoundingClientRect();
    const currentScale = scale.get();

    const imgWidth = imageRef.current.offsetWidth * currentScale;
    const imgHeight = imageRef.current.offsetHeight * currentScale;

    const overflowX = Math.max(0, (imgWidth - container.width) / 2);
    const overflowY = Math.max(0, (imgHeight - container.height) / 2);

    setConstraints({
      left: -overflowX,
      right: overflowX,
      top: -overflowY,
      bottom: overflowY,
    });
  }, [scale]);

  useEffect(() => {
    if (isOpen) {
      updateConstraints();
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('resize', updateConstraints);
      window.addEventListener('keydown', handleKey);
      return () => {
        window.removeEventListener('resize', updateConstraints);
        window.removeEventListener('keydown', handleKey);
      };
    }
  }, [isOpen, updateConstraints, onClose]);

  if (!isOpen) return null;

  const hasDetails = description || year || medium || dimensions || status;
  const detailLine = [year, medium, dimensions].filter(Boolean).join(' · ');

  const matchingCollection = COLLECTIONS.find(
    (c) =>
      title.toLowerCase().includes(c.name.toLowerCase()) ||
      c.name.toLowerCase().includes(title.toLowerCase())
  );
  const showShopLink = status !== 'Sold' && matchingCollection;

  const getTargetScale = (level: number) => {
    switch (level) {
      case 1:
        return 2;
      case 2:
        return 3.5;
      case 3:
        return 5;
      default:
        return 1;
    }
  };

  const syncZoomToScale = (newScale: number) => {
    if (newScale <= 1.1) setZoomLevel(0);
    else if (newScale <= 2.5) setZoomLevel(1);
    else if (newScale <= 4) setZoomLevel(2);
    else setZoomLevel(3);
  };

  const handleImageClick = (e: React.MouseEvent) => {
    if (isDragging) return;
    e.stopPropagation();

    const nextLevel = (zoomLevel + 1) % 4;
    const targetScale = getTargetScale(nextLevel);

    if (nextLevel === 0) {
      animate(scale, 1, springConfig);
      animate(x, 0, springConfig);
      animate(y, 0, springConfig);
    } else {
      if (!imageRef.current) return;
      const rect = imageRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      const relX = clickX / rect.width;
      const relY = clickY / rect.height;

      const targetX = (0.5 - relX) * imageRef.current.offsetWidth * (targetScale - 1);
      const targetY = (0.5 - relY) * imageRef.current.offsetHeight * (targetScale - 1);

      animate(scale, targetScale, springConfig);
      animate(x, targetX, springConfig);
      animate(y, targetY, springConfig);
    }
    setZoomLevel(nextLevel);
    setTimeout(updateConstraints, 50);
  };

  const handleWheel = (e: React.WheelEvent) => {
    const delta = -e.deltaY * 0.005;
    const newScale = Math.min(Math.max(scale.get() + delta, 1), 6);
    scale.set(newScale);
    syncZoomToScale(newScale);
    updateConstraints();

    if (newScale === 1) {
      x.set(0);
      y.set(0);
    }
  };

  let initialDist = 0;
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      initialDist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && initialDist > 0) {
      const dist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
      const delta = dist / initialDist;
      const newScale = Math.min(Math.max(scale.get() * delta, 1), 6);
      scale.set(newScale);
      syncZoomToScale(newScale);
      updateConstraints();
      initialDist = dist;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1412]/96 backdrop-blur-md p-4 pt-16 md:p-14 md:pt-16 overflow-hidden touch-none"
        onClick={onClose}
        onWheel={handleWheel}
      >
        <button
          type="button"
          className="absolute top-5 right-5 z-50 text-[#E5DCCD]/70 hover:text-[#F3EEE8] transition-colors p-2.5 border border-[#E5DCCD]/25 hover:border-[#E5DCCD] rounded-full cursor-pointer"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className={
            hasDetails
              ? 'relative w-full h-full flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 pointer-events-none'
              : 'relative w-full h-full flex flex-col items-center pointer-events-none'
          }
        >
          {/* Image Container */}
          <div
            ref={containerRef}
            className="relative flex-1 w-full h-full overflow-hidden border border-[#E5DCCD]/15 flex items-center justify-center pointer-events-auto cursor-zoom-in active:cursor-grabbing bg-black/25"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
          >
            <motion.img
              ref={imageRef}
              src={image}
              alt={title}
              style={{
                scale: smoothScale,
                x: smoothX,
                y: smoothY,
              }}
              drag={zoomLevel > 0 || scale.get() > 1.05}
              dragConstraints={constraints}
              dragElastic={0.1}
              dragMomentum={true}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => {
                setTimeout(() => setIsDragging(false), 50);
                updateConstraints();
              }}
              className={
                hasDetails
                  ? 'max-w-[90%] max-h-[90%] object-contain select-none'
                  : 'max-w-[95%] max-h-[95%] object-contain select-none'
              }
              onClick={handleImageClick}
              referrerPolicy="no-referrer"
            />

            <div className="absolute bottom-4 right-4 bg-[#1D1412]/80 text-[#E5DCCD]/80 text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full border border-[#E5DCCD]/20 pointer-events-none">
              {zoomLevel > 0 ? `Zoom ${zoomLevel}x — Click or Scroll` : 'Click to Zoom'}
            </div>
          </div>

          {/* Swiss Editorial Info Panel */}
          {hasDetails ? (
            <div className="w-full md:w-[360px] md:max-h-full flex flex-col flex-shrink-0 pointer-events-auto border border-[#E5DCCD]/20 bg-[#251A17]">
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#79968B] mb-2">
                  Artwork Details
                </p>
                <h2 className="font-display text-[#E5DCCD] text-3xl tracking-[0.04em] leading-tight">
                  {title}
                </h2>

                {detailLine && (
                  <p className="text-[#E5DCCD]/55 text-[11px] mt-3 tracking-[0.16em] uppercase">
                    {detailLine}
                  </p>
                )}

                {description && (
                  <p className="tight-sans text-[#F3EEE8]/80 text-sm leading-relaxed mt-6">
                    {description}
                  </p>
                )}

                <div className="mt-8 pt-5 border-t border-[#E5DCCD]/15">
                  <p className="font-display text-[#E5DCCD] text-2xl tracking-[0.04em]">
                    {status === 'Sold' ? (
                      <span className="font-editorial-italic text-[#E5DCCD]/45 text-lg">Sold</span>
                    ) : price ? (
                      `$${price.toLocaleString()}`
                    ) : (
                      <span className="font-editorial-italic text-[#E5DCCD]/55 text-base">
                        Inquire for Price
                      </span>
                    )}
                  </p>
                </div>
              </div>

              {showShopLink && (
                <div className="p-6 md:px-8 border-t border-[#E5DCCD]/15">
                  <Link
                    to={`/shop/collection/${matchingCollection.slug}`}
                    onClick={onClose}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] transition-colors text-[11px] uppercase tracking-[0.18em] font-medium"
                  >
                    <span>View in Shop</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 pointer-events-auto">
              <p className="font-display text-[#E5DCCD] text-xl tracking-[0.06em]">{title}</p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
