import React from 'react';
import {
  Activity,
  Award,
  CheckCircle,
  Cog,
  Cpu,
  Droplets,
  Gauge,
  MapPin,
  MessageSquare,
  Search,
  Settings,
  Shield,
  Wrench,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl, ServiceItem, WhyChooseItem } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';

const serviceIconMap: Record<ServiceItem['iconKey'], React.ReactNode> = {
  diagnostics: <Search className="w-6 h-6 text-gold" />,
  repair: <Wrench className="w-6 h-6 text-crimson-bright" />,
  overhaul: <Cog className="w-6 h-6 text-gold" />,
  servicing: <Settings className="w-6 h-6 text-crimson-bright" />,
  tcu: <Cpu className="w-6 h-6 text-gold" />,
  atf: <Droplets className="w-6 h-6 text-crimson-bright" />,
  fault: <Activity className="w-6 h-6 text-gold" />,
  performance: <Gauge className="w-6 h-6 text-crimson-bright" />,
};

const whyIconMap: Record<WhyChooseItem['iconKey'], React.ReactNode> = {
  specialist: <Shield className="w-6 h-6 text-gold" />,
  diagnosis: <Search className="w-6 h-6 text-crimson-bright" />,
  workmanship: <Award className="w-6 h-6 text-gold" />,
  communication: <MessageSquare className="w-6 h-6 text-crimson-bright" />,
  modern: <Cpu className="w-6 h-6 text-gold" />,
  location: <MapPin className="w-6 h-6 text-crimson-bright" />,
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 sm:py-24 bg-navy border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.22em] text-gold uppercase mb-3">
              SPECIALIST CAPABILITIES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-3">
              AUTOMATIC GEARBOX SERVICES
            </h2>
            <p className="text-silver text-base sm:text-lg">
              Focused automatic transmission diagnostics, repair, servicing, overhaul and electronic
              TCU solutions in Nairobi.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(siteConfig.whatsappMessages.quote)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-crimson hover:bg-crimson-bright text-white font-display text-sm font-bold tracking-widest uppercase shadow-glow-red transition-all shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>GET A QUOTE</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.services.map((service) => (
            <article
              key={service.id}
              className="group bg-metal-surface border-metal rounded-xl p-6 flex flex-col justify-between hover:border-gold/40 transition-all duration-300 hover:-translate-y-1 shadow-panel-metal"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-12 h-12 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center group-hover:border-gold/40 transition-colors">
                    {serviceIconMap[service.iconKey]}
                  </div>
                  {service.highlight && (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-silver-muted bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                      {service.highlight}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-white uppercase mb-2.5 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-silver-muted leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-md bg-emerald-600/15 hover:bg-emerald-600 border border-emerald-500/35 hover:border-emerald-500 text-emerald-300 hover:text-white text-xs font-bold tracking-wider uppercase transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 sm:py-24 bg-obsidian relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.22em] text-crimson-bright uppercase mb-3">
            SYSTEMATIC WORKFLOW
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-4">
            OUR REPAIR PROCESS
          </h2>
          <p className="text-silver text-base sm:text-lg">
            Every vehicle follows a disciplined six-stage engineering sequence from initial symptom
            review to post-repair road testing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {siteConfig.process.map((step) => (
            <div
              key={step.stepNumber}
              className="relative bg-metal-surface border-metal rounded-xl p-6 hover:border-white/25 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-3xl font-bold text-gradient-gold">
                  STEP {step.stepNumber}
                </span>
                <span className="w-8 h-8 rounded-full bg-crimson/15 border border-crimson/40 flex items-center justify-center text-xs font-bold text-crimson-bright">
                  {step.stepNumber}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white uppercase mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-silver-muted leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-md bg-crimson hover:bg-crimson-bright text-white font-display text-base font-bold tracking-widest uppercase shadow-glow-red transition-all hover:-translate-y-0.5"
          >
            <CheckCircle className="w-5 h-5" />
            <span>START YOUR DIAGNOSIS</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export const WhyChooseAndMakesSection: React.FC = () => {
  return (
    <>
      {/* Why Choose Us */}
      <section className="py-20 sm:py-24 bg-navy border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs font-bold tracking-[0.22em] text-gold uppercase mb-3">
              THE MASTER CLINIC STANDARD
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight">
              WHY CHOOSE AUTOMATIC GEARBOX REPAIR MASTER CLINIC?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.whyChooseUs.map((item) => (
              <div
                key={item.id}
                className="bg-metal-surface border-metal rounded-xl p-6 hover:border-gold/35 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center mb-4">
                  {whyIconMap[item.iconKey]}
                </div>
                <h3 className="font-display text-xl font-bold text-white uppercase mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-silver-muted leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Makes */}
      <section className="py-20 sm:py-24 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block text-xs font-bold tracking-[0.22em] text-crimson-bright uppercase mb-3">
              VEHICLE COVERAGE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-4">
              WE WORK WITH A WIDE RANGE OF VEHICLES
            </h2>
            <p className="text-silver text-base sm:text-lg">
              Automatic transmission services for a wide range of makes and models.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5 mb-10">
            {siteConfig.vehicleMakes.map((make) => (
              <div
                key={make}
                className="bg-panel/80 border border-white/10 hover:border-gold/40 rounded-lg px-4 py-4 text-center transition-colors"
              >
                <span className="font-display text-base font-bold tracking-wider text-white uppercase">
                  {make}
                </span>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto rounded-xl bg-navy/90 border border-white/10 p-6 sm:p-8 text-center">
            <p className="text-silver text-sm sm:text-base mb-5">
              Not sure if we can handle your vehicle? WhatsApp us and tell us your vehicle make,
              model and gearbox symptoms.
            </p>
            <a
              href={buildWhatsAppUrl(siteConfig.whatsappMessages.vehicleCheck)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>CHECK YOUR VEHICLE ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
