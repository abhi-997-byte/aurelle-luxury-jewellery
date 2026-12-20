import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Gem, Gift, Sparkles } from 'lucide-react';
import { validateNewsletterEmail } from '../utils/catalog';
import { ChampagneRule, EditorialMaskLine, LUXURY_EASE } from './EditorialMotion';

const TRUST_PILLARS = [
  {
    numeral: 'I',
    icon: Gem,
    title: 'Exceptional Craftsmanship',
    detail: 'Each piece is individually hand-finished and inspected beneath master loupe magnification.',
  },
  {
    numeral: 'II',
    icon: Gift,
    title: 'Thoughtful Presentation',
    detail: 'Delivered inside our carved antique-gold treasure chest lined in midnight royal blue velvet with archival provenance card.',
  },
  {
    numeral: 'III',
    icon: Sparkles,
    title: 'Timeless Elegance',
    detail: 'Quiet, enduring silhouettes conceived to accompany milestones across generations.',
  },
];

export const TrustAndNewsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Section 08: Open Editorial Brand Assurance Band */}
      <section className="bg-[#FAF8F5] py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.12,
                    ease: LUXURY_EASE,
                  }}
                  className="group flex flex-col border-t border-[#30203C]/14 pt-8 transition-colors duration-500 hover:border-[#C6A46A]"
                >
                  <div className="flex items-center justify-between mb-7">
                    <span
                      className="text-xl italic text-[#9E7D46]"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {pillar.numeral}
                    </span>
                    <Icon
                      className="w-[18px] h-[18px] text-[#30203C]/75 group-hover:text-[#9E7D46] transition-colors duration-300"
                      strokeWidth={1.25}
                    />
                  </div>
                  <h3
                    className="text-[1.7rem] font-light text-[#242124] mb-3 leading-snug"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-[1.8] text-[#665E64] font-light max-w-xs">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 09: Newsletter / Final Editorial Invitation */}
      <section id="newsletter" className="relative bg-[#E9E0F1]/42 py-28 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E7D46] mb-5"
          >
            Private Dispatch
          </motion.p>
          <h2
            className="text-[clamp(2.65rem,5vw,4.5rem)] font-light leading-[1.04] text-[#242124] mb-6"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            <EditorialMaskLine>
              Stay Close to <span className="italic text-[#30203C]">Beauty.</span>
            </EditorialMaskLine>
          </h2>
          <div className="flex justify-center mb-7">
            <ChampagneRule className="w-16" delay={0.18} />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.16, ease: LUXURY_EASE }}
            className="text-[15px] sm:text-[16px] leading-[1.8] text-[#4C454A] font-light max-w-md mx-auto mb-11"
          >
            Discover new collections, timeless inspirations, and exclusive stories from AURELLE.
          </motion.p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 border border-[#C6A46A]/65 bg-[#FAF8F5] px-7 py-4 text-[11px] tracking-[0.2em] uppercase text-[#30203C]"
              role="status"
            >
              <Check className="w-4 h-4 text-[#9E7D46]" strokeWidth={1.6} />
              <span>Thank you — welcome to the Aurelle journal</span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto max-w-lg"
              aria-label="Newsletter invitation"
            >
              <div className="flex flex-col sm:flex-row items-stretch border-b border-[#30203C]/35 focus-within:border-[#30203C] transition-colors">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your email address"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                  className="flex-1 bg-transparent py-4 px-2 text-[15px] text-[#242124] placeholder:text-[#665E64]/75 focus:outline-none"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2.5 py-4 px-6 text-[11px] font-medium tracking-[0.24em] uppercase text-[#30203C] hover:text-[#9E7D46] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-3 text-[13px] text-[#641E35] text-left sm:text-center"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
};
