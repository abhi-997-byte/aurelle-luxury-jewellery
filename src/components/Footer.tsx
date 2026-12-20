import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Mail, MapPin } from 'lucide-react';
import { AurelleLogo } from './AurelleLogo';
import type { CareTopicKey } from '../data/jewellery';
import { validateNewsletterEmail } from '../utils/catalog';
import { ChampagneRule } from './EditorialMotion';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenCareTopic: (topic: CareTopicKey) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenCareTopic,
}) => {
  const [footerEmail, setFooterEmail] = useState('');
  const [footerStatus, setFooterStatus] = useState<'idle' | 'error' | 'done'>('idle');

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateNewsletterEmail(footerEmail).valid) {
      setFooterStatus('error');
      return;
    }
    setFooterStatus('done');
    setFooterEmail('');
  };

  return (
    <footer className="relative bg-[#30203C] text-[#FAF8F5] pt-24 pb-12">
      <ChampagneRule className="absolute top-0 inset-x-0" delay={0.05} />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-[#FAF8F5]/14">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <AurelleLogo tone="light" />
            <p
              className="text-xl italic text-[#E9E0F1] font-light"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              “The Art of Being Timeless.”
            </p>
            <p className="text-[13.5px] leading-[1.75] text-[#E9E0F1]/82 font-light max-w-xs">
              An exclusive fine-jewellery house dedicated to rare stones, quiet geometry, and
              heirloom craftsmanship.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenCareTopic('world')}
                aria-label="Follow Aurelle on Instagram"
                className="w-9 h-9 flex items-center justify-center border border-[#FAF8F5]/20 text-[#E9E0F1] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.35} />
              </button>
              <button
                type="button"
                onClick={() => onOpenCareTopic('contact')}
                aria-label="Contact Aurelle Concierge"
                className="w-9 h-9 flex items-center justify-center border border-[#FAF8F5]/20 text-[#E9E0F1] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.35} />
              </button>
              <button
                type="button"
                onClick={() => onOpenCareTopic('world')}
                aria-label="Locate Aurelle Salons"
                className="w-9 h-9 flex items-center justify-center border border-[#FAF8F5]/20 text-[#E9E0F1] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <MapPin className="w-4 h-4" strokeWidth={1.35} />
              </button>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#D6B77A] mb-6">
              Explore
            </h3>
            <ul className="space-y-3.5 text-[14px] text-[#E9E0F1]/82 font-light">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('collections')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('masterpiece')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Fine Jewellery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('campaign')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  High Jewellery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('story')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Our Story
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#D6B77A] mb-6">
              Customer Care
            </h3>
            <ul className="space-y-3.5 text-[14px] text-[#E9E0F1]/82 font-light">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCareTopic('contact')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCareTopic('faqs')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCareTopic('shipping')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Shipping
                </button>
              </li>
            </ul>
          </div>

          {/* Compact Footer Newsletter Column */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#D6B77A] mb-6">
              The Journal
            </h3>
            <p className="text-[13.5px] leading-[1.7] text-[#E9E0F1]/82 font-light mb-5 max-w-sm">
              Seasonal previews, atelier notes, and private salon invitations.
            </p>
            {footerStatus === 'done' ? (
              <p className="inline-flex items-center gap-2 text-[13px] text-[#C6A46A]">
                <Check className="w-4 h-4" strokeWidth={1.5} />
                <span>You are invited to our next dispatch.</span>
              </p>
            ) : (
              <form onSubmit={handleFooterSubmit} noValidate>
                <div className="flex items-center border-b border-[#FAF8F5]/28 focus-within:border-[#C6A46A] transition-colors">
                  <label htmlFor="footer-email" className="sr-only">
                    Journal email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={footerEmail}
                    onChange={(e) => {
                      setFooterEmail(e.target.value);
                      if (footerStatus === 'error') setFooterStatus('idle');
                    }}
                    placeholder="Email address"
                    className="flex-1 bg-transparent py-3 text-[14px] text-[#FAF8F5] placeholder:text-[#E9E0F1]/65 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Join Aurelle journal"
                    className="p-2.5 text-[#C6A46A] hover:text-[#FAF8F5] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                </div>
                {footerStatus === 'error' && (
                  <p role="alert" className="mt-2 text-[12px] text-[#D6B77A]">
                    Please provide a valid email address.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] tracking-[0.14em] uppercase text-[#E9E0F1]/80">
          <span>Copyright © 2026 AURELLE</span>
          <span>Mumbai · Paris · Private Atelier</span>
        </div>
      </div>
    </footer>
  );
};
