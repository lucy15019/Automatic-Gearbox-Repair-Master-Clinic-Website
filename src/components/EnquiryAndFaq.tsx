import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';

interface EnquiryFormState {
  fullName: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  gearboxType: string;
  problem: string;
  preferredContact: 'WhatsApp' | 'Phone Call';
}

type FormErrors = Partial<Record<keyof EnquiryFormState, string>>;

const initialFormState: EnquiryFormState = {
  fullName: '',
  phone: '',
  vehicleMake: '',
  vehicleModel: '',
  vehicleYear: '',
  gearboxType: '',
  problem: '',
  preferredContact: 'WhatsApp',
};

export const EnquirySection: React.FC = () => {
  const [form, setForm] = useState<EnquiryFormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/\s+/g, '');
    if (!cleanPhone) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (!/^[+]?[0-9()-]{8,16}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (e.g., 0704 358 226).';
    }
    if (!form.vehicleMake.trim()) {
      nextErrors.vehicleMake = 'Please enter your vehicle make (e.g., Toyota, Subaru).';
    }
    if (!form.vehicleModel.trim()) {
      nextErrors.vehicleModel = 'Please enter your vehicle model (e.g., Harrier, Forester).';
    }
    const yearTrim = form.vehicleYear.trim();
    if (!yearTrim) {
      nextErrors.vehicleYear = 'Please enter the vehicle year.';
    } else if (!/^(19[7-9][0-9]|20[0-3][0-9])$/.test(yearTrim)) {
      nextErrors.vehicleYear = 'Enter a valid 4-digit year (e.g., 2016).';
    }
    if (!form.problem.trim() || form.problem.trim().length < 10) {
      nextErrors.problem = 'Please briefly describe the gearbox symptom (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof EnquiryFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    const gearboxValue = form.gearboxType.trim() || 'Not specified';
    const message = [
      `Hello ${siteConfig.business.name},`,
      '',
      'I would like to enquire about my vehicle.',
      '',
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Vehicle: ${form.vehicleMake.trim()} ${form.vehicleModel.trim()}`,
      `Year: ${form.vehicleYear.trim()}`,
      `Gearbox: ${gearboxValue}`,
      `Preferred Contact: ${form.preferredContact}`,
      `Problem: ${form.problem.trim()}`,
      '',
      'I would like to know more about diagnosis and repair.',
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full rounded-md bg-obsidian/90 border border-white/15 px-3.5 py-3 text-sm text-white placeholder:text-silver-muted/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors';

  return (
    <section id="enquiry" className="py-20 sm:py-24 bg-navy border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Conversion Column */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold tracking-[0.22em] text-gold uppercase mb-3">
              DIRECT SPECIALIST ENQUIRY
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-5">
              NEED HELP WITH YOUR GEARBOX?
            </h2>
            <p className="text-silver text-base leading-relaxed mb-6">
              Tell us your vehicle details and what symptoms you are experiencing. No account or
              registration is required—your enquiry opens directly in WhatsApp so our specialist
              team can advise you promptly.
            </p>

            <div className="space-y-4 bg-obsidian/65 border border-white/10 rounded-xl p-5 mb-6">
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide">
                What Happens Next?
              </h3>
              <ul className="space-y-3 text-sm text-silver-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>We review your vehicle make, model, year, and transmission symptoms.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    We advise whether computer diagnostics or workshop inspection is recommended.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    You can drive in or arrange a visit at {siteConfig.business.locationShort}.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={`tel:${siteConfig.business.primaryPhoneE164}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md border border-crimson/50 bg-crimson/15 hover:bg-crimson text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>CALL {siteConfig.business.primaryPhoneE164}</span>
              </a>
              <a
                href={`tel:${siteConfig.business.secondaryPhoneE164}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md border border-white/15 bg-obsidian/70 hover:bg-panel text-silver hover:text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>ALT LINE: {siteConfig.business.secondaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-metal-surface border border-white/10 rounded-2xl p-6 sm:p-8 shadow-panel-metal"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-silver mb-1.5">
                    Full Name <span className="text-crimson-bright">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g., David Kamau"
                    className={inputBase}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-crimson-bright flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-silver mb-1.5">
                    Phone Number <span className="text-crimson-bright">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g., 0712 345 678"
                    className={inputBase}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-crimson-bright flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Vehicle Make */}
                <div>
                  <label htmlFor="vehicleMake" className="block text-xs font-bold uppercase tracking-wider text-silver mb-1.5">
                    Vehicle Make <span className="text-crimson-bright">*</span>
                  </label>
                  <input
                    id="vehicleMake"
                    name="vehicleMake"
                    type="text"
                    value={form.vehicleMake}
                    onChange={handleChange}
                    placeholder="e.g., Toyota, Nissan, Mercedes-Benz"
                    className={inputBase}
                    aria-invalid={Boolean(errors.vehicleMake)}
                  />
                  {errors.vehicleMake && (
                    <p className="mt-1.5 text-xs text-crimson-bright flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.vehicleMake}</span>
                    </p>
                  )}
                </div>

                {/* Vehicle Model */}
                <div>
                  <label htmlFor="vehicleModel" className="block text-xs font-bold uppercase tracking-wider text-silver mb-1.5">
                    Vehicle Model <span className="text-crimson-bright">*</span>
                  </label>
                  <input
                    id="vehicleModel"
                    name="vehicleModel"
                    type="text"
                    value={form.vehicleModel}
                    onChange={handleChange}
                    placeholder="e.g., Harrier, X-Trail, Forester"
                    className={inputBase}
                    aria-invalid={Boolean(errors.vehicleModel)}
                  />
                  {errors.vehicleModel && (
                    <p className="mt-1.5 text-xs text-crimson-bright flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.vehicleModel}</span>
                    </p>
                  )}
                </div>

                {/* Vehicle Year */}
                <div>
                  <label htmlFor="vehicleYear" className="block text-xs font-bold uppercase tracking-wider text-silver mb-1.5">
                    Vehicle Year <span className="text-crimson-bright">*</span>
                  </label>
                  <input
                    id="vehicleYear"
                    name="vehicleYear"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={form.vehicleYear}
                    onChange={handleChange}
                    placeholder="e.g., 2016"
                    className={inputBase}
                    aria-invalid={Boolean(errors.vehicleYear)}
                  />
                  {errors.vehicleYear && (
                    <p className="mt-1.5 text-xs text-crimson-bright flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.vehicleYear}</span>
                    </p>
                  )}
                </div>

                {/* Gearbox / Transmission Type (optional) */}
                <div>
                  <label htmlFor="gearboxType" className="block text-xs font-bold uppercase tracking-wider text-silver mb-1.5">
                    Gearbox / Transmission Type <span className="text-silver-muted font-normal">(Optional)</span>
                  </label>
                  <select
                    id="gearboxType"
                    name="gearboxType"
                    value={form.gearboxType}
                    onChange={handleChange}
                    className={inputBase}
                  >
                    <option value="">Select transmission type (optional)</option>
                    {siteConfig.gearboxTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferred Contact Method */}
              <div className="mb-5">
                <span className="block text-xs font-bold uppercase tracking-wider text-silver mb-2">
                  Preferred Contact Method
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(['WhatsApp', 'Phone Call'] as const).map((method) => {
                    const checked = form.preferredContact === method;
                    return (
                      <label
                        key={method}
                        className={`flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                          checked
                            ? 'border-gold bg-gold/15 text-gold'
                            : 'border-white/15 bg-obsidian/70 text-silver-muted hover:text-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          value={method}
                          checked={checked}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <span>{method}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Describe the Problem */}
              <div className="mb-6">
                <label htmlFor="problem" className="block text-xs font-bold uppercase tracking-wider text-silver mb-1.5">
                  Describe the Problem <span className="text-crimson-bright">*</span>
                </label>
                <textarea
                  id="problem"
                  name="problem"
                  rows={4}
                  value={form.problem}
                  onChange={handleChange}
                  placeholder="Describe symptoms such as slipping gears, delayed engagement, jerking, warning lights, leaks, or unusual noises..."
                  className={inputBase}
                  aria-invalid={Boolean(errors.problem)}
                />
                {errors.problem && (
                  <p className="mt-1.5 text-xs text-crimson-bright flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.problem}</span>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-display text-base font-bold tracking-widest uppercase shadow-lg shadow-emerald-950/60 transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>SEND ENQUIRY ON WHATSAPP</span>
                  <Send className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${siteConfig.business.primaryPhoneE164}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-md border border-white/15 bg-obsidian hover:bg-panel text-white font-display text-sm font-bold tracking-widest uppercase transition-all"
                >
                  <Phone className="w-4 h-4 text-crimson-bright" />
                  <span>CALL {siteConfig.business.primaryPhoneE164}</span>
                </a>
              </div>

              {/* Success Confirmation */}
              {submittedUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-lg bg-emerald-950/70 border border-emerald-500/40 p-4 text-sm text-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Your WhatsApp enquiry has been prepared. If WhatsApp did not open
                      automatically, click the button to launch it directly.
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-24 bg-obsidian">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-gold uppercase mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>COMMON QUESTIONS</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-4">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-silver text-base">
            Clear answers about automatic gearbox diagnostics, repairs, overhauls, and visiting our
            Nairobi workshop.
          </p>
        </div>

        <div className="space-y-3">
          {siteConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'bg-metal-surface border-gold/40'
                    : 'bg-navy/70 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span className="font-display text-lg sm:text-xl font-bold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-silver leading-relaxed border-t border-white/5 mt-1 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
