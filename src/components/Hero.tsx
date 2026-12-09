import React from 'react';
import {
  CalendarCheck,
  MapPin,
  Phone,
  Search,
  Wrench,
  Car,
  Cog,
  ShieldCheck,
  Facebook,
  Instagram,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';

export const Hero: React.FC = () => {
  const renderTrustIcon = (icon: 'gear' | 'search' | 'wrench' | 'car') => {
    switch (icon) {
      case 'gear':
        return <Cog className="w-6 h-6 text-gold animate-gear-slow" />;
      case 'search':
        return <Search className="w-6 h-6 text-crimson-bright" />;
      case 'wrench':
        return <Wrench className="w-6 h-6 text-gold" />;
      case 'car':
        return <Car className="w-6 h-6 text-crimson-bright" />;
    }
  };

  return (
    <section id="home" className="relative pt-16 lg:pt-24">
      {/* Hero Visual Frame */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden">
        {/* Background Workshop Image */}
        <img
          src="/images/hero-workshop.jpg"
          alt="Automatic Gearbox Repair Master Clinic specialist workshop in Nairobi"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
          fetchPriority="high"
        />

        {/* Dark Cinematic Overlays for crisp typography contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/65"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-grid-tech bg-[size:48px_48px] opacity-30" aria-hidden="true" />

        {/* Subtle crimson top accent beam */}
        <div
          className="absolute top-0 left-0 w-96 h-96 bg-crimson/15 rounded-full blur-[120px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              {/* Specialist Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy/90 border border-gold/30 text-gold text-xs font-semibold tracking-widest uppercase mb-6 shadow-lg">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>Nairobi Automatic Transmission Specialists</span>
              </div>

              {/* H1 Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wide text-white uppercase leading-[1.04] mb-4">
                {siteConfig.business.name}
              </h1>

              {/* Main Supporting Headline */}
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wider uppercase mb-5">
                <span className="text-white">Diagnose.</span>{' '}
                <span className="text-crimson-bright">Repair.</span>{' '}
                <span className="text-gradient-gold">Restore.</span>
              </p>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-silver leading-relaxed max-w-2xl mb-8">
                Professional automatic gearbox diagnostics, repair, servicing and overhaul for a
                smoother, more reliable drive.
              </p>

              {/* Primary Hero CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-crimson hover:bg-crimson-bright text-white font-display text-base font-bold tracking-widest uppercase shadow-glow-red transition-all duration-200 hover:-translate-y-0.5"
                >
                  <CalendarCheck className="w-5 h-5" />
                  <span>BOOK A DIAGNOSIS</span>
                </a>

                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.diagnosis)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-display text-base font-bold tracking-widest uppercase shadow-lg shadow-emerald-950/60 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>WHATSAPP US</span>
                </a>
              </div>

              {/* Location & Primary Phone Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-silver bg-navy/75 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 mb-6 max-w-2xl">
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>{siteConfig.business.locationShort}</span>
                </a>
                <span className="hidden sm:inline text-white/20">|</span>
                <a
                  href={`tel:${siteConfig.business.primaryPhoneE164}`}
                  className="inline-flex items-center gap-2 font-semibold text-white hover:text-gold transition-colors shrink-0"
                >
                  <Phone className="w-4 h-4 text-crimson-bright shrink-0" />
                  <span>{siteConfig.business.primaryPhoneDisplay}</span>
                </a>
              </div>

              {/* Trust Statement */}
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-silver-muted">
                {siteConfig.business.trustStatement}
              </p>
            </div>

            {/* Official Brand Logo Showcase Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-navy/85 backdrop-blur-md border border-gold/30 p-3 sm:p-4 shadow-panel-metal">
                <div className="relative rounded-xl overflow-hidden border border-white/10 bg-obsidian">
                  <img
                    src={siteConfig.business.logoImage}
                    alt={siteConfig.business.logoAlt}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="pt-3.5 px-1 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-bold text-gold uppercase tracking-wider">
                      {siteConfig.business.secondaryTagline}
                    </p>
                    <p className="text-[11px] text-silver-muted">
                      Follow or message us directly
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={siteConfig.social.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook Profile"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600/20 hover:bg-blue-600 border border-blue-500/40 text-blue-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      <Facebook className="w-3.5 h-3.5" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href={siteConfig.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram Profile"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-pink-600/20 hover:bg-pink-600 border border-pink-500/40 text-pink-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Trust Bar */}
      <div className="relative z-20 bg-navy border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siteConfig.quickTrustBar.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 px-4 py-3 rounded-lg bg-panel/70 border border-white/5 hover:border-white/15 transition-colors"
              >
                <div className="w-11 h-11 rounded-md bg-obsidian/90 border border-white/10 flex items-center justify-center shrink-0">
                  {renderTrustIcon(item.icon)}
                </div>
                <div>
                  <h2 className="font-display text-sm sm:text-base font-bold tracking-wide text-white uppercase">
                    {item.title}
                  </h2>
                  <p className="text-xs text-silver-muted">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
