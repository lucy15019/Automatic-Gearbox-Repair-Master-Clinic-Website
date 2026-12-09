import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Droplets,
  Layers,
  Phone,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-24 bg-obsidian overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-panel-metal bg-navy">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                loading="lazy"
                className="w-full h-[340px] sm:h-[430px] object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3 bg-obsidian/85 backdrop-blur-md border border-white/10 rounded-lg p-4">
                <div>
                  <p className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                    {siteConfig.business.tagline}
                  </p>
                  <p className="text-xs text-silver-muted">{siteConfig.business.secondaryTagline}</p>
                </div>
                <span className="px-3 py-1 rounded bg-crimson/20 border border-crimson/40 text-crimson-bright text-xs font-bold uppercase tracking-wider">
                  Nairobi Specialist
                </span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold tracking-[0.22em] text-gold uppercase mb-3">
              {siteConfig.about.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-6">
              {siteConfig.about.heading}
            </h2>

            <div className="space-y-4 text-silver text-base leading-relaxed mb-8">
              {siteConfig.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                'Proper root-cause diagnosis first',
                'Clear, honest customer communication',
                'Careful specialist workmanship',
                'Convenient Racecourse, Ngong Rd location',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-sm text-silver-bright">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a
                href={buildWhatsAppUrl(siteConfig.whatsappMessages.specialist)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WHATSAPP A SPECIALIST</span>
              </a>
              <a
                href={`tel:${siteConfig.business.primaryPhoneE164}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/15 bg-navy hover:bg-panel text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
              >
                <Phone className="w-4 h-4 text-crimson-bright" />
                <span>CALL US TODAY</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProblemsSection: React.FC = () => {
  return (
    <section id="problems" className="relative py-20 sm:py-24 bg-navy border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-crimson-bright uppercase mb-3">
            <AlertTriangle className="w-4 h-4" />
            <span>AUTOMATIC GEARBOX WARNING SIGNS</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-4">
            IS YOUR AUTOMATIC GEARBOX SHOWING THESE SIGNS?
          </h2>
          <p className="text-silver text-base sm:text-lg">
            Early transmission symptoms often worsen with continued driving. Recognizing the signs
            early helps prevent avoidable internal damage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 mb-12">
          {siteConfig.problems.map((problem) => (
            <article
              key={problem.id}
              className="group bg-metal-surface border-metal rounded-xl p-5 flex flex-col justify-between hover:border-crimson/50 transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="w-9 h-9 rounded-lg bg-crimson/15 border border-crimson/35 flex items-center justify-center text-crimson-bright group-hover:bg-crimson group-hover:text-white transition-colors">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-semibold tracking-wider uppercase text-gold bg-gold/10 border border-gold/25 px-2 py-0.5 rounded">
                    {problem.severityLabel}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white uppercase mb-2 leading-snug">
                  {problem.title}
                </h3>
                <p className="text-xs sm:text-sm text-silver-muted leading-relaxed">
                  {problem.description}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Automatic Gearbox Repair Master Clinic, my vehicle is experiencing "${problem.title}". I would like to book a gearbox diagnosis.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-light transition-colors"
                >
                  <span>Check This Symptom</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Warning Callout */}
        <div className="rounded-xl bg-gradient-to-r from-obsidian via-panel to-obsidian border border-crimson/35 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-panel-metal">
          <div className="text-center md:text-left">
            <p className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide mb-1">
              Don&apos;t ignore the warning signs. Get your gearbox checked.
            </p>
            <p className="text-sm text-silver-muted">
              Speak directly with our transmission team or request a diagnostic inspection in Nairobi.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-crimson hover:bg-crimson-bright text-white font-display text-sm font-bold tracking-widest uppercase shadow-glow-red transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>BOOK A DIAGNOSIS</span>
            </a>
            <a
              href={buildWhatsAppUrl(siteConfig.whatsappMessages.diagnosis)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WHATSAPP US</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const EducationalSection: React.FC = () => {
  const pillarIcons = [
    <Layers key="layers" className="w-6 h-6 text-gold" />,
    <Droplets key="droplets" className="w-6 h-6 text-crimson-bright" />,
    <Cpu key="cpu" className="w-6 h-6 text-gold" />,
  ];

  return (
    <section className="py-20 sm:py-24 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-tech bg-[size:40px_40px] opacity-20" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-metal-surface border border-white/10 p-6 sm:p-10 lg:p-12 shadow-panel-metal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-bold tracking-[0.22em] text-gold uppercase mb-3">
                {siteConfig.educational.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase leading-tight mb-5">
                {siteConfig.educational.heading}
              </h2>
              <p className="text-silver text-base sm:text-lg leading-relaxed mb-4">
                {siteConfig.educational.leadCopy}
              </p>
              <p className="text-silver-muted text-sm sm:text-base leading-relaxed mb-7">
                {siteConfig.educational.supportingCopy}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-crimson hover:bg-crimson-bright text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
                >
                  <span>REQUEST A DIAGNOSIS</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.quote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/15 bg-navy hover:bg-panel text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  <span>ASK ABOUT MY GEARBOX</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {siteConfig.educational.pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-obsidian/80 border border-white/10"
                >
                  <div className="w-11 h-11 rounded-lg bg-navy border border-white/10 flex items-center justify-center shrink-0">
                    {pillarIcons[index]}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white uppercase mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-silver-muted leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
