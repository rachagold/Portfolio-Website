import React, { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useCart } from '../components/CartProvider';
import { AnimatedSection } from '../components/AnimatedSection';
import { OrganicCurves } from '../components/OrganicCurves';
import { ArrowRight, ArrowUpRight, Loader2 } from 'lucide-react';
import { CartItem } from '../lib/types';

export function Success() {
  const { clearCart } = useCart();
  const [orderSummary, setOrderSummary] = useState<CartItem[]>([]);
  const [orderRegion, setOrderRegion] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verifySession = async () => {
      const sessionId = searchParams.get('session_id');
      const token = searchParams.get('token');
      const regionParam = searchParams.get('region');

      if (!sessionId && !token) {
        navigate('/shop');
        return;
      }

      try {
        const query = sessionId
          ? `session_id=${sessionId}&region=${regionParam || ''}`
          : `token=${encodeURIComponent(token!)}`;

        const res = await fetch(`/api/verify-session?${query}`);
        if (!res.ok) throw new Error('Verification failed');

        const data = await res.json();
        setOrderSummary(data.items);
        setOrderRegion(data.region);
        clearCart();
        setLoading(false);
      } catch (err) {
        console.error('Session verification error:', err);
        navigate('/shop');
      }
    };

    verifySession();
  }, [searchParams, navigate, clearCart]);

  if (loading) {
    return (
      <div className="min-h-[75vh] bg-[#E5DCCD] flex items-center justify-center">
        <Loader2 className="w-7 h-7 text-[#6B2822] animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative min-h-[78vh] flex flex-col items-center justify-center py-16 px-6 overflow-hidden">
      <OrganicCurves variant="light" className="opacity-65" />

      <AnimatedSection className="relative z-10 w-full max-w-2xl bg-[#F3EEE8] rounded-3xl p-8 md:p-12 border border-[#6B2822] text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#79968B] font-medium mb-3">
          Order Confirmed
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-[#6B2822] leading-[0.96] mb-6">
          Thank you for supporting <span className="font-editorial-italic text-[#2D1F1C]">my art</span>
        </h1>

        <div className="bg-[#E5DCCD]/65 rounded-2xl p-6 mb-8 border border-[#6B2822]/25">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#6B2822] mb-2">
            Delivery Information
          </h3>
          {orderRegion === 'Cambodia' ? (
            <p className="tight-sans text-sm text-[#2D1F1C]/80">
              Rachel will reach out shortly via your chosen contact method to confirm payment and
              coordinate Grab delivery or pickup in Phnom Penh.
            </p>
          ) : (
            <p className="tight-sans text-sm text-[#2D1F1C]/80">
              Rachel will reach out personally to confirm your order and international shipping
              timeline. Thank you for your patience!
            </p>
          )}
        </div>

        {orderSummary.length > 0 && (
          <div className="text-left mb-10 bg-[#E5DCCD]/45 rounded-2xl p-6 border border-[#6B2822]/20">
            <h3 className="font-display text-2xl text-[#2D1F1C] mb-5 pb-3 border-b border-[#6B2822]/20">
              Order Summary
            </h3>
            <div className="space-y-4">
              {orderSummary.map((item, index) => (
                <div key={index} className="flex gap-4 items-center">
                  <div className="w-16 h-16 bg-[#F3EEE8] rounded-xl border border-[#6B2822]/20 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image || item.product.images?.[0] || ''}
                      alt={item.product.name}
                      className="max-w-full max-h-full object-contain p-1"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-base text-[#2D1F1C]">{item.product.name}</h4>
                    <p className="text-xs text-[#2D1F1C]/60">
                      {item.selectedSize && `Size: ${item.selectedSize}`}
                      {item.selectedSize && item.selectedColor && ' · '}
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#6B2822]">
                      ${(item.unitPrice || item.product.price).toFixed(2)}
                    </p>
                    <p className="text-xs text-[#2D1F1C]/60">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center mb-8">
          <Link
            to="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors"
          >
            Return to Shop <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#6B2822] text-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors"
          >
            Get in Touch
          </Link>
        </div>

        <div className="pt-6 border-t border-[#6B2822]/20 flex items-center justify-center">
          <a
            href="https://instagram.com/rachagold.art"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#6B2822] hover:text-[#5E7A70] transition-colors"
          >
            Follow @rachagold.art <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </AnimatedSection>
    </div>
  );
}
