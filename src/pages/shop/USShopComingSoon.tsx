import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

interface USShopComingSoonProps {
  onChangeLocation?: () => void;
}

export function USShopComingSoon({ onChangeLocation }: USShopComingSoonProps) {
  return (
    <div className="us-editorial">
      {/* Masthead */}
      <motion.header
        className="us-masthead"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <span className="us-masthead__eyebrow">United States</span>
        <span className="us-masthead__rule" aria-hidden="true" />
        {onChangeLocation && (
          <button
            type="button"
            onClick={onChangeLocation}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#6B2822]/40 hover:border-[#6B2822] bg-[#F3EEE8] text-[10px] uppercase tracking-[0.16em] text-[#6B2822] transition-colors cursor-pointer"
          >
            <MapPin className="w-3 h-3" /> Change Region
          </button>
        )}
        <span className="us-masthead__year">2027</span>
      </motion.header>

      {/* Hero strip */}
      <motion.div
        className="us-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <img
          src="/images/products/Geo Graphics/Russian Market/Russian Market - All.png"
          alt="Russian Market collection prints and merchandise"
          className="us-hero__img"
          draggable={false}
        />
        <div className="us-hero__overlay">
          <h1 className="us-hero__headline">US Merch Availability Paused</h1>
          <p className="us-hero__sub">Returning Summer 2027</p>
        </div>
      </motion.div>

      {/* Row A */}
      <div className="us-row-a">
        <motion.div
          className="us-row-a__text"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="us-row-a__statement">
            Currently&nbsp;creating
            <br />
            in&nbsp;Cambodia—
          </p>
          <p className="us-row-a__continue">
            US&nbsp;orders&nbsp;will&nbsp;reopen
            <br />
            next&nbsp;summer.
          </p>
        </motion.div>

        <motion.div
          className="us-row-a__img-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          <img
            src="/images/products/Excess Paint/Koh Rong EP/Koh Rong EP - Tee white 2.png"
            alt="Koh Rong EP Tee"
            className="us-row-a__img"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Three-up strip */}
      <div className="us-strip">
        {[
          '/images/products/Geo Graphics/Jeju/Jeju - Tote Beige.png',
          '/images/products/Geo Graphics/Phnom Penh/Phnom Penh - Print 2.png',
          '/images/products/Geo Graphics/Russian Market/Russian Market - Tote beige.png',
        ].map((src, i) => (
          <motion.div
            key={src}
            className="us-strip__cell"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <img src={src} alt="" className="us-strip__img" draggable={false} />
          </motion.div>
        ))}
      </div>

      {/* Row B */}
      <div className="us-row-b">
        <motion.div
          className="us-row-b__overlay-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <img
            src="/images/products/Geo Graphics/Phnom Penh/Phnom Penh - Tee White.png"
            alt="Phnom Penh Tee"
            className="us-row-b__img"
            draggable={false}
          />
          <div className="us-row-b__caption">
            <span className="us-row-b__caption-text">RACHAGOLD</span>
          </div>
        </motion.div>

        <motion.div
          className="us-row-b__portrait-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          <img
            src="/images/products/Geo Graphics/Jeju/Jeju - Tee Beige.png"
            alt="Jeju Tee"
            className="us-row-b__img"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Inquiry strip */}
      <motion.div
        className="us-inquiry"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="us-inquiry__inner">
          <span className="us-inquiry__label">Inquiries</span>
          <p className="us-inquiry__body">
            For special inquiries, custom commissions, or questions, please reach out via my{' '}
            <Link to="/contact" className="us-inquiry__link">
              contact page
            </Link>
            .
          </p>
        </div>

        <div className="us-inquiry__img-wrap">
          <img
            src="/images/products/Excess Paint/Koh Rong EP/Koh Rong EP - Postcard.png"
            alt="Koh Rong EP Postcard"
            className="us-inquiry__img"
            draggable={false}
          />
        </div>
      </motion.div>
    </div>
  );
}
