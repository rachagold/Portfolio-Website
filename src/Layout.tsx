import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CartProvider } from './components/CartProvider';

export function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#E5DCCD] text-[#2D1F1C] font-sans selection:bg-[#6B2822]/20 selection:text-[#2D1F1C]">
        {/*
          On desktop Home (lg+), the 50/50 split-screen provides its own permanent
          left-panel masthead & bottom nav dock (danikabs.com style).
          On all subpages AND on mobile/tablet Home, render the floating pill navbar.
        */}
        <div className={isHome ? 'lg:hidden' : 'block'}>
          <Navigation />
        </div>

        <main className={isHome ? 'flex-grow pt-20 lg:pt-0' : 'flex-grow pt-24 md:pt-28'}>
          <Outlet />
        </main>

        {/* On desktop Home, Footer renders inside the scrolling right stream so the left 50% stays locked at 100vh */}
        <div className={isHome ? 'lg:hidden' : 'block'}>
          <Footer />
        </div>

        <CartDrawer />

        {/* Subtle tactile paper grain overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30"
          style={{ opacity: 0.03, mixBlendMode: 'multiply' as React.CSSProperties['mixBlendMode'] }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <filter id="grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.65"
                numOctaves={3}
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#grain)" />
          </svg>
        </div>
      </div>
    </CartProvider>
  );
}
