import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  Outlet,
  useNavigate,
} from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { RustedRoams } from './pages/portfolio/RustedRoams';
import { GeoGraphics } from './pages/portfolio/GeoGraphics';
import { ExcessPaint } from './pages/portfolio/ExcessPaint';
import { Commissions } from './pages/portfolio/Commissions';
import { Exhibition } from './pages/Exhibition';
import { Shop } from './pages/shop/Shop';
import { CollectionPage } from './pages/shop/CollectionPage';
import { OriginalsGallery } from './pages/shop/OriginalsGallery';
import { CategoryPage } from './pages/shop/CategoryPage';
import { ProductDetail } from './pages/shop/ProductDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Success } from './pages/Success';
import { useCart } from './components/CartProvider';
import { LocationSelector } from './components/LocationSelector';
import { AnimatePresence } from 'motion/react';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function LocationGate() {
  const { location } = useCart();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [showSelector, setShowSelector] = React.useState(false);

  React.useEffect(() => {
    const isShopPath = pathname.startsWith('/shop');
    if (isShopPath && !location) {
      setShowSelector(true);
    } else {
      setShowSelector(false);
    }
  }, [location, pathname]);

  React.useEffect(() => {
    if (location === 'US' && pathname.startsWith('/shop') && pathname !== '/shop') {
      navigate('/shop', { replace: true });
    }
  }, [location, pathname, navigate]);

  return (
    <>
      <Outlet />
      <AnimatePresence>{showSelector && <LocationSelector />}</AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          {/* Series-first Portfolio Routes */}
          <Route path="portfolio/rusted-roams" element={<RustedRoams />} />
          <Route path="portfolio/geo-graphics" element={<GeoGraphics />} />
          <Route path="portfolio/excess-paint" element={<ExcessPaint />} />
          <Route path="portfolio/commissions" element={<Commissions />} />

          {/* Legacy country routes redirect cleanly to Geo Graphics filtered tabs */}
          <Route
            path="portfolio/cambodia"
            element={<Navigate to="/portfolio/geo-graphics?region=cambodia" replace />}
          />
          <Route
            path="portfolio/korea"
            element={<Navigate to="/portfolio/geo-graphics?region=korea" replace />}
          />
          <Route
            path="portfolio/other-countries"
            element={<Navigate to="/portfolio/geo-graphics?region=other" replace />}
          />

          <Route path="exhibition" element={<Exhibition />} />

          <Route element={<LocationGate />}>
            <Route path="shop" element={<Shop />} />
            <Route path="shop/collection/:collectionSlug" element={<CollectionPage />} />
            <Route path="shop/originals" element={<OriginalsGallery />} />
            <Route path="shop/category/:categorySlug" element={<CategoryPage />} />
            <Route path="shop/:slug" element={<ProductDetail />} />
          </Route>

          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="success" element={<Success />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
