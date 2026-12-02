import React from 'react';
import { motion } from 'motion/react';
import { MapPin, X } from 'lucide-react';
import { useCart, Location, Region } from './CartProvider';
import { OrganicCurves } from './OrganicCurves';

interface LocationSelectorProps {
  onClose?: () => void;
  forceOpen?: boolean;
}

export function LocationSelector({ onClose, forceOpen }: LocationSelectorProps) {
  const { location, setRegion, clearCart, items } = useCart();

  const handleSelect = (newRegion: Region, newLocation: Location) => {
    if (items.length > 0 && location && location !== newLocation) {
      if (
        window.confirm(
          'Switching your location will reset your bag to match the new region. Continue?'
        )
      ) {
        clearCart();
      } else {
        return;
      }
    }

    setRegion(newRegion, newLocation);
    onClose?.();
  };

  if (!forceOpen && location) return null;

  const locations = [
    { name: 'United States', sub: 'Browse US preview', loc: 'US', reg: 'International' },
    { name: 'Cambodia', sub: 'Local Phnom Penh stock & Grab', loc: 'KH', reg: 'Cambodia' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-[#1D1412]/65 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-[#E5DCCD] border border-[#6B2822] w-full max-w-3xl rounded-3xl overflow-hidden relative z-10"
      >
        <OrganicCurves variant="light" className="opacity-65" />

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location modal"
            className="absolute top-6 right-6 z-20 p-2.5 text-[#6B2822]/70 hover:text-[#6B2822] border border-[#6B2822]/25 hover:border-[#6B2822] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="relative z-10 p-8 sm:p-12 md:p-14">
          <header className="text-center pb-8 mb-8 border-b border-[#6B2822]/30">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B2822] mb-2">
              RACHAGOLD Shop
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#6B2822] leading-none mb-3">
              Select Your <span className="font-editorial-italic text-[#2D1F1C]">Location</span>
            </h2>
            <p className="tight-sans text-sm sm:text-base text-[#2D1F1C]/75 max-w-md mx-auto">
              Choose your region so we can show accurate availability and delivery options.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {locations.map((item, index) => (
              <motion.button
                key={item.loc}
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => handleSelect(item.reg as Region, item.loc as Location)}
                className="group flex items-center gap-5 p-6 rounded-2xl bg-[#F3EEE8] border border-[#6B2822]/40 hover:border-[#6B2822] hover:bg-[#6B2822] transition-colors text-left cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full border border-[#6B2822]/30 group-hover:border-[#F3EEE8]/40 bg-[#E5DCCD] group-hover:bg-[#F3EEE8]/15 flex items-center justify-center text-[#6B2822] group-hover:text-[#F3EEE8] transition-colors shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-2xl text-[#2D1F1C] group-hover:text-[#F3EEE8] transition-colors leading-none mb-1">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#2D1F1C]/60 group-hover:text-[#F3EEE8]/75 transition-colors">
                    {item.sub}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => handleSelect('Other', 'Other')}
              className="text-xs uppercase tracking-[0.18em] text-[#6B2822] hover:text-[#2D1F1C] px-6 py-2.5 rounded-full border border-[#6B2822]/35 hover:border-[#6B2822] transition-colors cursor-pointer"
            >
              Outside US / Cambodia (Browse Only)
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
