import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from './CartProvider';
import { OrganicCurves } from './OrganicCurves';
import { cn } from '../lib/utils';

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const { items, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsPortfolioOpen(false);
  }, [location.pathname]);

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  const portfolioLinks = [
    { name: 'Rusted Roams', path: '/portfolio/rusted-roams' },
    { name: 'Geo Graphics', path: '/portfolio/geo-graphics' },
    { name: 'Excess Paint', path: '/portfolio/excess-paint' },
    { name: 'Commissions', path: '/portfolio/commissions' },
  ];

  const isPortfolioActive = location.pathname.startsWith('/portfolio');
  const isShopActive = location.pathname.startsWith('/shop');

  return (
    <header className="fixed top-3 md:top-4 left-0 right-0 z-40 px-3 md:px-6 pointer-events-none">
      {/* Floating danikabs.com-inspired 1px-bordered sticky pill bar */}
      <div className="max-w-7xl mx-auto pointer-events-auto relative z-50">
        <div className="h-12 md:h-[52px] px-4 md:px-7 rounded-full bg-[#F3EEE8]/92 backdrop-blur-md border border-[#6B2822] flex items-center justify-between transition-all">
          {/* Wordmark */}
          <Link
            to="/"
            className="font-display text-xl md:text-2xl tracking-[0.14em] text-[#6B2822] hover:opacity-75 transition-opacity z-50 leading-none"
          >
            RACHAGOLD
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            <Link
              to="/"
              className={cn(
                'text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                location.pathname === '/'
                  ? 'text-[#5E7A70] font-semibold underline underline-offset-4 decoration-[#79968B]'
                  : 'text-[#2D1F1C] hover:text-[#6B2822]'
              )}
            >
              Home
            </Link>

            {/* Portfolio Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsPortfolioOpen(true)}
              onMouseLeave={() => setIsPortfolioOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsPortfolioOpen((o) => !o)}
                className={cn(
                  'flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors py-3 cursor-pointer',
                  isPortfolioActive
                    ? 'text-[#5E7A70] font-semibold underline underline-offset-4 decoration-[#79968B]'
                    : 'text-[#2D1F1C] hover:text-[#6B2822]'
                )}
              >
                Portfolio
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    isPortfolioOpen && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {isPortfolioOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-52"
                  >
                    <div className="bg-[#F3EEE8] border border-[#6B2822] rounded-2xl overflow-hidden divide-y divide-[#6B2822]/15">
                      {portfolioLinks.map((dropLink) => (
                        <Link
                          key={dropLink.path}
                          to={dropLink.path}
                          className={cn(
                            'block px-5 py-3 text-xs uppercase tracking-[0.14em] transition-colors',
                            location.pathname === dropLink.path
                              ? 'bg-[#6B2822]/8 text-[#5E7A70] font-medium'
                              : 'text-[#2D1F1C] hover:bg-[#6B2822] hover:text-[#F3EEE8]'
                          )}
                        >
                          {dropLink.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/exhibition"
              className={cn(
                'text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                location.pathname === '/exhibition'
                  ? 'text-[#5E7A70] font-semibold underline underline-offset-4 decoration-[#79968B]'
                  : 'text-[#2D1F1C] hover:text-[#6B2822]'
              )}
            >
              Exhibitions
            </Link>

            <Link
              to="/shop"
              className={cn(
                'text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                isShopActive
                  ? 'text-[#5E7A70] font-semibold underline underline-offset-4 decoration-[#79968B]'
                  : 'text-[#2D1F1C] hover:text-[#6B2822]'
              )}
            >
              Shop
            </Link>

            <Link
              to="/about"
              className={cn(
                'text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                location.pathname === '/about'
                  ? 'text-[#5E7A70] font-semibold underline underline-offset-4 decoration-[#79968B]'
                  : 'text-[#2D1F1C] hover:text-[#6B2822]'
              )}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={cn(
                'text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                location.pathname === '/contact'
                  ? 'text-[#5E7A70] font-semibold underline underline-offset-4 decoration-[#79968B]'
                  : 'text-[#2D1F1C] hover:text-[#6B2822]'
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Right Controls: Cart + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:gap-3 z-50">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#6B2822]/40 hover:border-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] text-[#6B2822] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium uppercase tracking-[0.12em]">
                {cartItemCount > 0 ? cartItemCount : 'Bag'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              className="md:hidden p-1.5 text-[#6B2822] hover:opacity-70 transition-opacity cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-[#E5DCCD] z-30 pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto pointer-events-auto"
          >
            <OrganicCurves variant="light" />

            <div className="relative z-10 divide-y divide-[#6B2822]/25 border-t border-b border-[#6B2822]/25">
              <Link
                to="/"
                className="block py-4 font-display text-3xl text-[#6B2822] tracking-[0.08em]"
              >
                Home
              </Link>

              <div className="py-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822]/70 mb-3">
                  Portfolio
                </p>
                <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 pl-2">
                  {portfolioLinks.map((dropLink) => (
                    <Link
                      key={dropLink.path}
                      to={dropLink.path}
                      className={cn(
                        'font-display text-xl tracking-[0.06em] transition-colors',
                        location.pathname === dropLink.path
                          ? 'text-[#5E7A70]'
                          : 'text-[#2D1F1C]'
                      )}
                    >
                      {dropLink.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/exhibition"
                className="block py-4 font-display text-3xl text-[#6B2822] tracking-[0.08em]"
              >
                Exhibitions
              </Link>
              <Link
                to="/shop"
                className="block py-4 font-display text-3xl text-[#6B2822] tracking-[0.08em]"
              >
                Shop
              </Link>
              <Link
                to="/about"
                className="block py-4 font-display text-3xl text-[#6B2822] tracking-[0.08em]"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="block py-4 font-display text-3xl text-[#6B2822] tracking-[0.08em]"
              >
                Contact
              </Link>
            </div>

            <div className="relative z-10 pt-8 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#6B2822]">
              <span>www.rachagold.art</span>
              <a
                href="https://instagram.com/rachagold.art"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                @rachagold.art
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
