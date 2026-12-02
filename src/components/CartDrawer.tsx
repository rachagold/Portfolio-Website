import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, ShoppingBag, QrCode } from 'lucide-react';
import { stripePromise } from '../utils/stripe';
import { useCart } from './CartProvider';
import { getCurrencyPrefix } from '../lib/pricing';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, removeFromCart, cartTotal, region, location } =
    useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [preorderData, setPreorderData] = useState({
    name: '',
    email: '',
    phone: '',
    contactMethod: 'whatsapp' as 'whatsapp' | 'phone',
  });
  const [preorderStatus, setPreorderStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [hasAcknowledgedDelivery, setHasAcknowledgedDelivery] = useState(false);

  // Cambodia Checkout State
  const [cambodiaStep, setCambodiaStep] = useState<'contact' | 'payment' | 'aba_scan' | 'success'>(
    'contact'
  );
  const [cambodiaDetails, setCambodiaDetails] = useState({
    name: '',
    email: '',
    phone: '',
    deliveryLocation: '',
    contactMethod: 'whatsapp',
  });
  const [isSubmittingCambodia, setIsSubmittingCambodia] = useState(false);
  const [cambodiaToken, setCambodiaToken] = useState<string | null>(null);
  const currencyPrefix = getCurrencyPrefix(location);

  const handleCheckout = async () => {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({
            name: item.product.name,
            price: item.unitPrice || item.product.price,
            quantity: item.quantity,
            category: item.product.category,
            selectedSize: item.selectedSize,
            selectedColor: item.selectedColor,
            image:
              item.product.image ||
              (item.product.images && item.product.images.length > 0 ? item.product.images[0] : ''),
          })),
          region,
          location,
        }),
      });

      const session = await response.json();
      if (session.error) throw new Error(session.error);

      if (session.url) {
        window.location.href = session.url;
      } else {
        const stripe = await stripePromise;
        if (!stripe) throw new Error('Stripe failed to load.');
        const result = await (stripe as any).redirectToCheckout({ sessionId: session.id });
        if (result?.error) console.error(result.error);
      }
    } catch (err: any) {
      console.error('Checkout error:', err);
      alert(`Checkout failed: ${err.message || 'Unknown error'}`);
    }
  };

  if (!isCartOpen) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-[#1D1412]/40 z-40 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 220 }}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-[#E5DCCD] border-l border-[#6B2822] z-50 flex flex-col"
      >
        <div className="px-6 py-5 border-b border-[#6B2822] flex justify-between items-center bg-[#F3EEE8]">
          <h2 className="font-display text-3xl text-[#6B2822] leading-none">Your Bag</h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-[#6B2822]/10 rounded-full transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5 text-[#6B2822]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-[#2D1F1C]/55 space-y-4">
              <ShoppingBag className="w-10 h-10 opacity-40 text-[#6B2822]" />
              <p className="text-xs uppercase tracking-[0.18em]">Your bag is empty</p>
            </div>
          ) : (
            <div className="divide-y divide-[#6B2822]/20">
              {items.map((item, index) => (
                <div key={`${item.product.id}-${index}`} className="flex gap-4 items-start py-4 first:pt-0">
                  <div className="w-20 h-20 rounded-xl border border-[#6B2822]/25 bg-[#F3EEE8] p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={item.product.image || item.product.images?.[0] || ''}
                      alt={item.product.name}
                      className="max-w-full max-h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg text-[#2D1F1C] leading-snug">
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-[#2D1F1C]/65 mt-0.5">
                      {item.selectedSize && `Size: ${item.selectedSize}`}
                      {item.selectedSize && item.selectedColor && ' · '}
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                    </p>
                    <p className="text-sm font-medium text-[#6B2822] mt-1.5">
                      {currencyPrefix}
                      {(item.unitPrice || item.product.price).toFixed(2)} &times; {item.quantity}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart(item.product.id, item.selectedColor, item.selectedSize)
                    }
                    className="p-1.5 hover:bg-[#6B2822]/10 rounded-full text-[#2D1F1C]/45 hover:text-[#6B2822] transition-colors cursor-pointer"
                    aria-label="Remove item"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#6B2822] bg-[#F3EEE8]">
            <div className="space-y-2 mb-5">
              <div className="flex justify-between items-center text-sm text-[#2D1F1C]/70">
                <span>Subtotal</span>
                <span>
                  {currencyPrefix}
                  {cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2.5 border-t border-[#6B2822]/20">
                <div className="flex flex-col">
                  <span className="font-display text-xl text-[#2D1F1C]">Total</span>
                  <span className="text-[11px] text-[#2D1F1C]/50">
                    Shipping coordinated at checkout
                  </span>
                </div>
                <span className="text-xl font-medium text-[#6B2822]">
                  {currencyPrefix}
                  {cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {!showCheckout ? (
              <button
                type="button"
                onClick={() => {
                  setShowCheckout(true);
                  setHasAcknowledgedDelivery(false);
                }}
                className="w-full py-3.5 bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
              >
                Checkout
              </button>
            ) : region === 'International' || region === 'Canada' ? (
              <div className="space-y-3.5">
                {!hasAcknowledgedDelivery && (
                  <div className="bg-[#E5DCCD]/70 p-4 rounded-2xl border border-[#6B2822]/25">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        className="mt-0.5 accent-[#6B2822] w-4 h-4 shrink-0"
                        checked={hasAcknowledgedDelivery}
                        onChange={(e) => setHasAcknowledgedDelivery(e.target.checked)}
                      />
                      <span className="text-xs leading-relaxed text-[#2D1F1C]">
                        I understand international shipping is coordinated personally by Rachel
                        after checkout.
                      </span>
                    </label>
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={!hasAcknowledgedDelivery}
                  className="w-full py-3.5 bg-[#6B2822] hover:bg-[#531E19] disabled:opacity-45 disabled:cursor-not-allowed text-[#F3EEE8] rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                >
                  Pay with Card ({location === 'CA' ? 'CAD' : 'USD'})
                </button>
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="w-full text-xs uppercase tracking-[0.16em] text-[#2D1F1C]/60 hover:text-[#6B2822] transition-colors cursor-pointer"
                >
                  Back to Bag
                </button>
              </div>
            ) : region === 'Cambodia' ? (
              <div className="space-y-4">
                {cambodiaStep === 'contact' && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setIsSubmittingCambodia(true);
                      try {
                        const res = await fetch('/api/cambodia-checkout', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            ...cambodiaDetails,
                            items: items.map((item) => ({
                              name: item.product.name,
                              quantity: item.quantity,
                              price: item.unitPrice || item.product.price,
                              size: item.selectedSize,
                              color: item.selectedColor,
                              category: item.product.category,
                              image:
                                item.product.image ||
                                (item.product.images && item.product.images.length > 0
                                  ? item.product.images[0]
                                  : ''),
                            })),
                            cartTotal,
                          }),
                        });
                        const data = await res.json();
                        if (res.ok) {
                          setCambodiaToken(data.token);
                          setCambodiaStep('payment');
                        } else {
                          alert(data.message || 'Failed to save details. Please try again.');
                        }
                      } catch {
                        alert('An error occurred. Please try again.');
                      } finally {
                        setIsSubmittingCambodia(false);
                      }
                    }}
                    className="space-y-3"
                  >
                    <h3 className="font-display text-xl text-[#6B2822]">Delivery Details</h3>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={cambodiaDetails.name}
                      onChange={(e) =>
                        setCambodiaDetails((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full bg-[#E5DCCD]/45 border border-[#6B2822]/40 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-[#6B2822]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={cambodiaDetails.email}
                      onChange={(e) =>
                        setCambodiaDetails((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full bg-[#E5DCCD]/45 border border-[#6B2822]/40 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-[#6B2822]"
                    />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B2822] mb-1.5 px-1">
                        Preferred Contact
                      </p>
                      <div className="flex gap-4 px-1 mb-2.5">
                        {['whatsapp', 'telegram', 'imessage'].map((method) => (
                          <label
                            key={method}
                            className="flex items-center gap-1.5 cursor-pointer text-xs text-[#2D1F1C]"
                          >
                            <input
                              type="radio"
                              value={method}
                              checked={cambodiaDetails.contactMethod === method}
                              onChange={(e) =>
                                setCambodiaDetails((prev) => ({
                                  ...prev,
                                  contactMethod: e.target.value,
                                }))
                              }
                              className="accent-[#6B2822]"
                            />
                            <span className="capitalize">
                              {method === 'imessage' ? 'iMessage' : method}
                            </span>
                          </label>
                        ))}
                      </div>
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={cambodiaDetails.phone}
                        onChange={(e) =>
                          setCambodiaDetails((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        className="w-full bg-[#E5DCCD]/45 border border-[#6B2822]/40 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-[#6B2822]"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Delivery Location (Address / Grab pin)"
                        value={cambodiaDetails.deliveryLocation}
                        onChange={(e) =>
                          setCambodiaDetails((prev) => ({
                            ...prev,
                            deliveryLocation: e.target.value,
                          }))
                        }
                        className="w-full bg-[#E5DCCD]/45 border border-[#6B2822]/40 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-[#6B2822]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmittingCambodia}
                      className="w-full py-3.5 bg-[#79968B] hover:bg-[#5E7A70] disabled:opacity-50 text-[#F3EEE8] rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                    >
                      {isSubmittingCambodia ? 'Processing...' : 'Continue to Payment'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="w-full text-xs uppercase tracking-[0.16em] text-[#2D1F1C]/60 hover:text-[#6B2822] cursor-pointer"
                    >
                      Back to Bag
                    </button>
                  </form>
                )}

                {cambodiaStep === 'payment' && (
                  <div className="space-y-3">
                    <h3 className="font-display text-xl text-[#6B2822]">Select Payment</h3>
                    <button
                      id="stripe_test_id"
                      type="button"
                      onClick={handleCheckout}
                      className="w-full py-3.5 bg-[#2D1F1C] hover:bg-black text-[#F3EEE8] rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                    >
                      Credit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setCambodiaStep('aba_scan')}
                      className="w-full py-3.5 bg-[#005a92] hover:bg-[#004875] text-white rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors flex items-center justify-center gap-3 cursor-pointer"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>ABA Pay</span>
                      <img
                        src="/images/cambodia-qr-code.png"
                        alt="KHQR"
                        className="w-5 h-5 rounded-sm bg-white p-0.5"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="w-full text-xs uppercase tracking-[0.16em] text-[#2D1F1C]/60 hover:text-[#6B2822] mt-1 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {cambodiaStep === 'aba_scan' && (
                  <div className="space-y-4 text-center">
                    <h3 className="font-display text-xl text-[#6B2822]">Scan to Pay</h3>
                    <div className="flex justify-center bg-white p-4 rounded-2xl border border-[#6B2822]/25">
                      <img
                        src="/images/cambodia-qr-code.png"
                        alt="KHQR"
                        className="w-48 h-48 sm:w-56 sm:h-56 rounded-md object-contain"
                      />
                    </div>
                    <p className="text-xs text-[#2D1F1C]/80">
                      Open your ABA app and scan the QR code above to complete payment.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        window.location.href = `/success?token=${cambodiaToken}`;
                      }}
                      className="w-full py-3.5 bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                    >
                      I have completed payment
                    </button>
                    <button
                      type="button"
                      onClick={() => setCambodiaStep('payment')}
                      className="w-full text-xs uppercase tracking-[0.16em] text-[#2D1F1C]/60 hover:text-[#6B2822] cursor-pointer"
                    >
                      Back to Payment Options
                    </button>
                  </div>
                )}

                {cambodiaStep === 'success' && (
                  <div className="space-y-4 text-center py-6">
                    <div className="w-14 h-14 bg-[#79968B]/20 text-[#5E7A70] rounded-full flex items-center justify-center mx-auto">
                      <QrCode className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl text-[#6B2822]">Order Placed</h3>
                    <p className="text-sm text-[#2D1F1C]/80">
                      We&apos;ll reach out shortly to confirm payment and coordinate delivery.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsCartOpen(false)}
                      className="w-full py-3 bg-[#79968B] text-[#F3EEE8] rounded-full text-xs uppercase tracking-[0.18em] cursor-pointer"
                    >
                      Close Bag
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <h3 className="font-display text-xl text-[#6B2822]">Preorder Inquiry</h3>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setPreorderStatus('submitting');
                    try {
                      const res = await fetch('/api/waitlist', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          name: preorderData.name,
                          email: preorderData.email,
                          phone: preorderData.phone,
                          contactMethod: preorderData.contactMethod,
                          items: items.map((item) => ({
                            name: item.product.name,
                            quantity: item.quantity,
                          })),
                          cartTotal,
                        }),
                      });
                      if (res.ok) {
                        setPreorderStatus('success');
                        setPreorderData({
                          name: '',
                          email: '',
                          phone: '',
                          contactMethod: 'whatsapp',
                        });
                      } else {
                        setPreorderStatus('error');
                      }
                    } catch {
                      setPreorderStatus('error');
                    }
                  }}
                  className="space-y-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    value={preorderData.name}
                    onChange={(e) =>
                      setPreorderData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full bg-[#E5DCCD]/45 border border-[#6B2822]/40 rounded-full px-5 py-2.5 text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    value={preorderData.email}
                    onChange={(e) =>
                      setPreorderData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full bg-[#E5DCCD]/45 border border-[#6B2822]/40 rounded-full px-5 py-2.5 text-sm"
                  />
                  {preorderStatus === 'success' && (
                    <p className="text-xs text-[#5E7A70]">Inquiry received — thank you!</p>
                  )}
                  {preorderStatus === 'error' && (
                    <p className="text-xs text-[#6B2822]">Something went wrong. Please try again.</p>
                  )}
                  <button
                    type="submit"
                    disabled={preorderStatus === 'submitting'}
                    className="w-full py-3.5 bg-[#79968B] hover:bg-[#5E7A70] text-[#F3EEE8] rounded-full text-xs uppercase tracking-[0.18em] font-medium cursor-pointer"
                  >
                    {preorderStatus === 'submitting' ? 'Sending...' : 'Place Inquiry'}
                  </button>
                </form>
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="w-full text-xs uppercase tracking-[0.16em] text-[#2D1F1C]/60 hover:text-[#6B2822] cursor-pointer"
                >
                  Back to Bag
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </>
  );
}
