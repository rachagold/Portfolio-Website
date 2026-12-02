import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface FooterProps {
  compact?: boolean;
}

export function Footer({ compact = false }: FooterProps) {
  return (
    <footer
      className={cn(
        'bg-[#E5DCCD] border-t border-[#6B2822] text-[#2D1F1C]',
        compact ? 'px-6 md:px-10 py-12' : 'px-6 py-16 md:py-20'
      )}
    >
      <div className={cn(compact ? 'w-full' : 'max-w-7xl mx-auto')}>
        <div
          className={cn(
            'grid grid-cols-1 gap-10 pb-12 border-b border-[#6B2822]/25',
            compact ? 'sm:grid-cols-2' : 'md:grid-cols-12'
          )}
        >
          {/* Brand Column */}
          <div className={compact ? 'sm:col-span-2' : 'md:col-span-5'}>
            <Link
              to="/"
              className="font-display text-4xl md:text-5xl tracking-[0.1em] text-[#6B2822] block leading-none mb-4 hover:opacity-80 transition-opacity"
            >
              RACHAGOLD
            </Link>
            <p className="tight-sans text-sm text-[#2D1F1C]/75 max-w-sm leading-relaxed">
              Observed landscapes reimagined through{' '}
              <span className="font-editorial-italic text-base text-[#6B2822]">modern geometry</span>.
              Fine art, prints &amp; wearables by Rachel Goldberg — Phnom Penh, Cambodia.
            </p>
          </div>

          {/* Index Column */}
          <div className={compact ? '' : 'md:col-span-3'}>
            <h3 className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#6B2822] mb-4">
              Index
            </h3>
            <ul className="space-y-2.5 text-sm tight-sans">
              <li>
                <Link to="/portfolio/rusted-roams" className="hover:text-[#6B2822] transition-colors">
                  Rusted Roams
                </Link>
              </li>
              <li>
                <Link to="/portfolio/geo-graphics" className="hover:text-[#6B2822] transition-colors">
                  Geo Graphics
                </Link>
              </li>
              <li>
                <Link to="/portfolio/excess-paint" className="hover:text-[#6B2822] transition-colors">
                  Excess Paint
                </Link>
              </li>
              <li>
                <Link to="/portfolio/commissions" className="hover:text-[#6B2822] transition-colors">
                  Commissions
                </Link>
              </li>
              <li>
                <Link to="/exhibition" className="hover:text-[#6B2822] transition-colors">
                  Exhibitions
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#6B2822] transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#6B2822] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#6B2822] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className={compact ? '' : 'md:col-span-4'}>
            <h3 className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#6B2822] mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm tight-sans">
              <li>
                <a
                  href="https://instagram.com/rachagold.art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6B2822] transition-colors"
                >
                  Instagram — @rachagold.art <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/12406889866"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6B2822] transition-colors"
                >
                  WhatsApp <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/+17459164"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6B2822] transition-colors"
                >
                  Telegram <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:rachagold.art@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-[#6B2822] transition-colors"
                >
                  rachagold.art@gmail.com <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon Bar — echoes bottom line of brand cards */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[#6B2822]/80">
          <span>www.rachagold.art</span>
          <span>&copy; 2026 Rachel Goldberg Art</span>
          <a
            href="https://instagram.com/rachagold.art"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2D1F1C] transition-colors"
          >
            @rachagold.art
          </a>
        </div>
      </div>
    </footer>
  );
}
