import React from 'react';
import {
  Clock,
  Compass,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';

export const ContactAndMapSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-navy border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <span className="inline-block text-xs font-bold tracking-[0.22em] text-crimson-bright uppercase mb-3">
            VISIT OR CONTACT US
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-4">
            LET&apos;S GET YOUR VEHICLE SHIFTING SMOOTHLY AGAIN
          </h2>
          <p className="text-silver text-base sm:text-lg">
            Reach us directly via WhatsApp or phone, or visit our workshop along Ngong Road in
            Nairobi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-metal-surface border-metal rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-panel-metal">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-white uppercase mb-1">
                  {siteConfig.business.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  {siteConfig.business.tagline}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-silver-muted">
                      Workshop Location
                    </p>
                    <p className="text-sm sm:text-base text-white font-medium">
                      {siteConfig.business.locationShort}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-crimson-bright" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-silver-muted">
                      Phone &amp; WhatsApp Lines
                    </p>
                    <div className="flex flex-col gap-1 mt-0.5">
                      <a
                        href={`tel:${siteConfig.business.primaryPhoneE164}`}
                        className="text-base font-semibold text-white hover:text-gold transition-colors"
                      >
                        {siteConfig.business.primaryPhoneDisplay}{' '}
                        <span className="text-xs text-emerald-400 font-normal">(Primary WhatsApp)</span>
                      </a>
                      <a
                        href={`tel:${siteConfig.business.secondaryPhoneE164}`}
                        className="text-base font-semibold text-white hover:text-gold transition-colors"
                      >
                        {siteConfig.business.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-silver-muted">
                      Direct Messaging
                    </p>
                    <p className="text-sm text-white">WhatsApp Available for Diagnosis &amp; Quotes</p>
                  </div>
                </div>

                {siteConfig.business.openingHours && (
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-silver-muted">
                        Opening Hours
                      </p>
                      <p className="text-sm text-white">{siteConfig.business.openingHours}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-7 mt-7 border-t border-white/10 space-y-4">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] whitespace-nowrap inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-display text-xs font-bold tracking-wider uppercase transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WHATSAPP US</span>
                </a>
                <a
                  href={`tel:${siteConfig.business.primaryPhoneE164}`}
                  className="flex-1 min-w-[110px] whitespace-nowrap inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-crimson hover:bg-crimson-bright text-white font-display text-xs font-bold tracking-wider uppercase transition-all"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>CALL US</span>
                </a>
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[145px] whitespace-nowrap inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-white/15 bg-obsidian hover:bg-panel text-white font-display text-xs font-bold tracking-wider uppercase transition-all"
                >
                  <Navigation className="w-4 h-4 text-gold shrink-0" />
                  <span>GET DIRECTIONS</span>
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/5">
                <span className="text-xs font-semibold uppercase tracking-wider text-silver-muted">
                  Follow Us
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={siteConfig.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open our Facebook page"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-blue-600/20 hover:bg-blue-600 border border-blue-500/40 text-blue-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={siteConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open our Instagram profile"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-pink-600/20 hover:bg-pink-600 border border-pink-500/40 text-pink-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Card */}
          <div
            id="location"
            className="lg:col-span-7 bg-metal-surface border-metal rounded-2xl overflow-hidden flex flex-col shadow-panel-metal"
          >
            <div className="px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-white uppercase flex items-center gap-2">
                  <Compass className="w-5 h-5 text-gold" />
                  <span>Find Us Easily</span>
                </h3>
                <p className="text-xs sm:text-sm text-silver-muted">
                  Visit us at {siteConfig.business.locationShort}.
                </p>
              </div>
              <a
                href={siteConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-gold hover:bg-gold-light text-obsidian font-display text-xs font-bold tracking-widest uppercase transition-all shrink-0"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
              </a>
            </div>

            <div className="relative flex-1 min-h-[340px] bg-obsidian">
              <iframe
                title={siteConfig.maps.embedTitle}
                src={siteConfig.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 w-full h-full min-h-[340px] border-0"
                allowFullScreen
              />
              {/* Floating Landmark Pin Card (always visible over map frame) */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20 max-w-sm rounded-xl bg-obsidian/92 backdrop-blur-md border border-white/15 p-3.5 shadow-2xl flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <MapPin className="w-5 h-5 text-crimson-bright shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-white uppercase truncate">
                      Be Energy Petrol Station
                    </p>
                    <p className="text-xs text-silver-muted truncate">
                      Racecourse, Ngong Road, Nairobi
                    </p>
                  </div>
                </div>
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-gold hover:bg-gold-light text-obsidian font-display text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open Map</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const EmergencyCtaSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-obsidian via-crimson-deep/40 to-obsidian border-t border-crimson/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-block text-xs font-bold tracking-[0.24em] text-gold uppercase mb-3">
          PROTECT YOUR TRANSMISSION
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase tracking-wide mb-4">
          GEARBOX TROUBLE? LET&apos;S TALK.
        </h2>
        <p className="text-silver text-base sm:text-lg max-w-2xl mx-auto mb-8">
          Don&apos;t keep driving while a transmission problem is getting worse. Contact our team
          and tell us what your vehicle is experiencing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-display text-base font-bold tracking-widest uppercase shadow-lg transition-all hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>WHATSAPP NOW</span>
          </a>
          <a
            href={`tel:${siteConfig.business.primaryPhoneE164}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-md bg-crimson hover:bg-crimson-bright text-white font-display text-base font-bold tracking-widest uppercase shadow-glow-red transition-all hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5" />
            <span>CALL NOW</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  const { facebookUrl, instagramUrl } = siteConfig.social;

  return (
    <footer className="bg-obsidian border-t border-white/10 pt-14 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={siteConfig.business.logoImage}
                alt={siteConfig.business.logoAlt}
                loading="lazy"
                className="w-20 h-13 rounded-lg object-cover border border-gold/40 shadow-md shrink-0"
              />
              <div>
                <p className="font-display text-base font-bold text-white uppercase leading-tight">
                  {siteConfig.business.name}
                </p>
                <p className="text-[11px] font-semibold text-gold uppercase tracking-wider">
                  {siteConfig.business.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-silver-muted leading-relaxed mb-3">
              Specialist automatic gearbox and transmission diagnostics, repair, servicing, overhaul
              and TCU electronic solutions in Nairobi.
            </p>
            <p className="text-xs font-semibold text-silver italic">
              {siteConfig.business.secondaryTagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {siteConfig.navigation.map((link) => {
                const formattedLabel =
                  link.label === 'FAQ'
                    ? 'FAQ'
                    : link.label
                        .toLowerCase()
                        .replace(/\b\w/g, (ch) => ch.toUpperCase());
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-silver-muted hover:text-gold transition-colors"
                    >
                      {formattedLabel}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4">
              Contact &amp; Location
            </h3>
            <div className="space-y-2.5 text-sm text-silver-muted">
              <p>
                <a
                  href={`tel:${siteConfig.business.primaryPhoneE164}`}
                  className="text-white hover:text-gold transition-colors font-medium"
                >
                  {siteConfig.business.primaryPhoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${siteConfig.business.secondaryPhoneE164}`}
                  className="text-white hover:text-gold transition-colors font-medium"
                >
                  {siteConfig.business.secondaryPhoneDisplay}
                </a>
              </p>
              <p className="leading-relaxed pt-1">
                Be Energy Petrol Station,
                <br />
                Racecourse, along Ngong Road,
                <br />
                Nairobi, Kenya
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4">
              Connect With Us
            </h3>
            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-emerald-600/15 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-600 hover:text-white text-sm font-medium transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              {facebookUrl ? (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-navy border border-white/10 text-silver hover:text-white hover:border-white/25 text-sm font-medium transition-all"
                >
                  <Facebook className="w-4 h-4 text-blue-400" />
                  <span>Facebook</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  title="Facebook page URL configurable in siteConfig.ts"
                  className="inline-flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-md bg-navy/70 border border-white/10 text-silver-muted hover:text-white text-sm transition-all"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Facebook className="w-4 h-4 text-blue-400" />
                    <span>Facebook</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-silver-muted/70">
                    Link Pending
                  </span>
                </a>
              )}

              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-navy border border-white/10 text-silver hover:text-white hover:border-white/25 text-sm font-medium transition-all"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>Instagram</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  title="Instagram page URL configurable in siteConfig.ts"
                  className="inline-flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-md bg-navy/70 border border-white/10 text-silver-muted hover:text-white text-sm transition-all"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Instagram className="w-4 h-4 text-pink-400" />
                    <span>Instagram</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-silver-muted/70">
                    Link Pending
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 md:pr-44 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-silver-muted">
          <p>
            &copy; {siteConfig.business.copyrightYear} {siteConfig.business.name}. All Rights
            Reserved.
          </p>
          <p>Racecourse, Ngong Road, Nairobi, Kenya</p>
        </div>
      </div>
    </footer>
  );
};

export const FloatingContactControls: React.FC = () => {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Automatic Gearbox Repair Master Clinic"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-display text-sm font-bold tracking-wider uppercase shadow-2xl shadow-emerald-950/80 border border-emerald-400/30 transition-all duration-200 hover:-translate-y-1"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Fixed Bottom Contact Bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-obsidian/95 backdrop-blur-md border-t border-white/15 px-2 py-2 shadow-2xl"
        role="region"
        aria-label="Quick contact bar"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-md bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`tel:${siteConfig.business.primaryPhoneE164}`}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-md bg-crimson text-white text-xs font-bold uppercase tracking-wider"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call</span>
          </a>

          <a
            href={siteConfig.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-md bg-navy border border-white/15 text-gold text-xs font-bold uppercase tracking-wider"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </>
  );
};
