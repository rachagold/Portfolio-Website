import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { OrganicCurves } from '../components/OrganicCurves';

export function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    preferredContact: '',
    subject: 'Purchase Inquiry',
    message: '',
    subscribe: false,
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          preferredContact: '',
          subject: 'Purchase Inquiry',
          message: '',
          subscribe: false,
        });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  const pillInputClass =
    'w-full bg-[#F3EEE8] border border-[#6B2822] rounded-full px-6 py-3.5 text-sm text-[#2D1F1C] placeholder:text-[#2D1F1C]/45 focus:outline-none focus:ring-2 focus:ring-[#6B2822]/25 transition-all';

  return (
    <div className="relative overflow-hidden">
      <OrganicCurves variant="light" className="opacity-55" />

      <div className="relative z-10 max-w-2xl mx-auto px-6 pt-10 pb-24 md:pt-14 md:pb-28">
        {/* Centered danikabs.com/content/contact/ Editorial Header */}
        <AnimatedSection className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B2822] mb-3">
            Inquiries &amp; Commissions
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.94] mb-4">
            Get in <span className="font-editorial-italic text-[#2D1F1C]">Touch</span>
          </h1>
          <p className="tight-sans text-base text-[#2D1F1C]/75 max-w-lg mx-auto">
            Looking to purchase an original, commission a painting, or collaborate? Send a note
            below.
          </p>
        </AnimatedSection>

        {/* Minimalist Pill-Input Form */}
        <AnimatedSection delay={0.1}>
          {status === 'success' ? (
            <div className="bg-[#F3EEE8] border border-[#6B2822] rounded-3xl p-10 text-center">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5E7A70] mb-2">
                Message Sent
              </p>
              <h2 className="font-display text-4xl text-[#6B2822] mb-3">Thank you!</h2>
              <p className="tight-sans text-sm text-[#2D1F1C]/80 mb-8">
                Your note has been received. Rachel will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-7 py-3 rounded-full border border-[#6B2822] text-[#6B2822] hover:bg-[#6B2822] hover:text-[#F3EEE8] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="sr-only">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="First Name *"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className={pillInputClass}
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="sr-only">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Last Name *"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className={pillInputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={pillInputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Phone (Optional)"
                    value={formData.phone}
                    onChange={handleChange}
                    className={pillInputClass}
                  />
                </div>
              </div>

              {formData.phone && (
                <div className="px-5 py-3.5 rounded-2xl bg-[#F3EEE8]/85 border border-[#6B2822]/35 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#6B2822]">
                    Preferred App *
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    {['Telegram', 'Apple iMessage', 'WhatsApp'].map((method) => (
                      <label
                        key={method}
                        className="flex items-center gap-2 text-xs text-[#2D1F1C] cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          value={method}
                          checked={formData.preferredContact === method}
                          onChange={handleChange}
                          required={!!formData.phone}
                          className="accent-[#6B2822] cursor-pointer"
                        />
                        {method}
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="relative">
                <label htmlFor="subject" className="sr-only">
                  What is this about?
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`${pillInputClass} appearance-none cursor-pointer`}
                >
                  <option value="Purchase Inquiry">Purchase Inquiry</option>
                  <option value="Commission Request">Commission Request</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Exhibition / Event">Exhibition / Event</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B2822] pointer-events-none" />
              </div>

              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about the piece, commission, or project... *"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-[#F3EEE8] border border-[#6B2822] rounded-[28px] px-6 py-4 text-sm text-[#2D1F1C] placeholder:text-[#2D1F1C]/45 focus:outline-none focus:ring-2 focus:ring-[#6B2822]/25 transition-all resize-none"
                />
              </div>

              <label className="flex items-center gap-3 px-2 py-1 cursor-pointer">
                <input
                  type="checkbox"
                  id="subscribe"
                  name="subscribe"
                  checked={formData.subscribe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded accent-[#6B2822] cursor-pointer"
                />
                <span className="text-xs text-[#2D1F1C]/75">
                  Keep me updated on new work and upcoming exhibitions
                </span>
              </label>

              {status === 'error' && (
                <div className="text-[#6B2822] text-xs text-center">
                  There was an error sending your message. Please try again or reach out directly
                  below.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-[#6B2822] hover:bg-[#531E19] text-[#F3EEE8] py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-colors disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </AnimatedSection>

        {/* Direct Connect Strip (danikabs.com/content/contact/ bottom row) */}
        <AnimatedSection
          delay={0.2}
          className="mt-14 pt-8 border-t border-[#6B2822]/30 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[#6B2822]"
        >
          <a
            href="https://instagram.com/rachagold.art"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#5E7A70] transition-colors"
          >
            Instagram <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://wa.me/12406889866"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#5E7A70] transition-colors"
          >
            WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://t.me/+17459164"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#5E7A70] transition-colors"
          >
            Telegram <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="mailto:rachagold.art@gmail.com"
            className="inline-flex items-center gap-1 hover:text-[#5E7A70] transition-colors"
          >
            Email <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </AnimatedSection>
      </div>
    </div>
  );
}
