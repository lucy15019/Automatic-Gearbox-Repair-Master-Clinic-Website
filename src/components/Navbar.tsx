import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Facebook, Instagram } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const sectionIds = siteConfig.navigation.map((item) => item.href.replace('#', ''));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollMarker = window.scrollY + 140;
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-obsidian/95 backdrop-blur-md border-b border-white/10 shadow-2xl'
            : 'bg-obsidian/80 backdrop-blur-sm border-b border-white/5'
        }`}
      >
        {/* Top utility strip on larger screens */}
        <div className="hidden lg:block border-b border-white/5 bg-navy/80 text-xs text-silver-muted">
          <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>{siteConfig.business.locationShort}</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`tel:${siteConfig.business.primaryPhoneE164}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-crimson-bright" />
                <span className="font-medium text-silver">{siteConfig.business.primaryPhoneDisplay}</span>
              </a>
              <span className="text-white/20">|</span>
              <a
                href={`tel:${siteConfig.business.secondaryPhoneE164}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <span>{siteConfig.business.secondaryPhoneDisplay}</span>
              </a>
              <span className="text-white/20">|</span>
              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Automatic Gearbox Repair Master Clinic on Facebook"
                  className="inline-flex items-center justify-center w-6 h-6 rounded bg-white/5 hover:bg-blue-600 text-blue-400 hover:text-white transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Automatic Gearbox Repair Master Clinic on Instagram"
                  className="inline-flex items-center justify-center w-6 h-6 rounded bg-white/5 hover:bg-pink-600 text-pink-400 hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-18">
            <a
              href="#home"
              onClick={closeMenu}
              className="flex items-center gap-3 group focus:outline-none"
              aria-label={siteConfig.business.name}
            >
              <img
                src={siteConfig.business.logoImage}
                alt={siteConfig.business.logoAlt}
                className="w-14 h-9 sm:w-16 sm:h-10 rounded-md object-cover border border-gold/45 shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0"
              />
              <div className="leading-tight">
                <span className="block font-display text-sm sm:text-base font-bold tracking-wider text-white uppercase">
                  Automatic Gearbox
                </span>
                <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                  Repair Master Clinic
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-5" aria-label="Primary navigation">
              {siteConfig.navigation.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`text-xs font-semibold tracking-wider transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-crimson after:transition-all after:duration-200 ${
                      isActive
                        ? 'text-gold after:w-full'
                        : 'text-silver hover:text-white after:w-0 hover:after:w-full'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Medium-Large Desktop Condensed Nav */}
            <nav className="hidden lg:flex xl:hidden items-center gap-3.5" aria-label="Primary navigation">
              {siteConfig.navigation.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`text-[11px] font-semibold tracking-wider transition-colors ${
                      isActive ? 'text-gold' : 'text-silver hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Desktop WhatsApp CTA + Mobile Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wider uppercase shadow-lg shadow-emerald-950/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WHATSAPP US</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-white/10 bg-navy/80 text-silver hover:text-white hover:border-white/25 transition-colors"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-obsidian/98 backdrop-blur-xl">
          <nav className="max-w-7xl mx-auto px-4 py-5 pb-24 space-y-1" aria-label="Mobile navigation">
            {siteConfig.navigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`block px-3 py-2.5 rounded-md text-sm font-semibold tracking-wider transition-colors ${
                    isActive
                      ? 'bg-crimson/20 text-gold border-l-2 border-crimson-bright'
                      : 'text-silver hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold tracking-wider uppercase"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WHATSAPP US</span>
              </a>
              <a
                href={`tel:${siteConfig.business.primaryPhoneE164}`}
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-white/15 bg-navy text-white text-sm font-bold tracking-wider uppercase"
              >
                <Phone className="w-4 h-4 text-crimson-bright" />
                <span>CALL {siteConfig.business.primaryPhoneDisplay}</span>
              </a>
            </div>

            <div className="pt-3 grid grid-cols-2 gap-2.5">
              <a
                href={siteConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs font-bold uppercase tracking-wider"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-pink-600/20 border border-pink-500/40 text-pink-300 text-xs font-bold uppercase tracking-wider"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
