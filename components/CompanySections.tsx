'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import {
  GOLDMINE_LOGO_SRC,
  INVESTMENT_JOURNEY_STEPS,
  OFFICE_LOCATIONS,
  OPPORTUNITIES,
  TEAM_MEMBERS,
  WHY_INVEST_PILLARS,
} from '@/lib/data';

interface CompanySectionsProps {
  preselectedSubject: string;
  onExploreClick: () => void;
}

export default function CompanySections({
  preselectedSubject,
  onExploreClick,
}: CompanySectionsProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [sector, setSector] = useState(preselectedSubject || 'Own Your Business');
  const [office, setOffice] = useState(OFFICE_LOCATIONS[1].city);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setErrorMsg('Please provide your name and phone or email so our team can reach you.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <>
      {/* About Invest in Baku & Why Invest Section */}
      <section
        id="about"
        className="px-4 sm:px-6 lg:px-[clamp(20px,9.5vw,170px)] py-16 sm:py-24 border-t border-[#1d1a1c]/[0.08]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Who We Are + Chairman */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c98f2b] mb-2">
                A Gold Mine Group Company
              </p>
              <h2 className="font-serif-display text-[clamp(30px,3.2vw,42px)] leading-[1.15] text-[#1d1a1c] text-balance">
                Connecting investors with opportunity in Azerbaijan.
              </h2>
            </div>

            <p className="text-[15.5px] leading-[1.7] text-[#5c5156]">
              <strong className="font-semibold text-[#1d1a1c]">Invest in Baku</strong> is an
              Azerbaijan-focused business and investment platform of{' '}
              <strong className="font-semibold text-[#1d1a1c]">
                Goldmine Developers (Pvt) Ltd.
              </strong>{' '}
              We help international investors explore and establish opportunities across
              business, real estate, agriculture and transportation.
            </p>

            <p className="text-[15.5px] leading-[1.7] text-[#5c5156]">
              From your first consultation to company registration, corporate banking
              assistance, property acquisition, project development and operational support,
              we provide coordinated assistance throughout your investment journey.
            </p>

            {/* Chairman Spotlight */}
            <div className="pt-5 border-t border-[#1d1a1c]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#8a7f83]">
                  Leadership · Goldmine Group of Companies
                </div>
                <div className="font-serif-display text-2xl text-[#1d1a1c] mt-0.5">
                  Sarfraz Ahmed Gondal
                </div>
                <div className="text-sm text-[#5c5156]">
                  Chairman — Goldmine Group of companies &amp; Goldmine Developers (Pvt) Ltd.
                </div>
              </div>

              <button
                type="button"
                onClick={onExploreClick}
                className="min-h-[44px] px-5 py-2.5 rounded-full border-[1.4px] border-[#1d1a1c] text-sm font-semibold text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Explore Opportunities</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Why Invest in Baku - 5 Structured Pillars */}
          <div className="lg:col-span-6 bg-white/65 backdrop-blur-sm rounded-[20px] p-6 sm:p-8 border border-[#1d1a1c]/[0.07] shadow-[0_14px_40px_rgba(110,60,50,0.08)]">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c98f2b] mb-1">
                Why Invest in Baku
              </p>
              <h3 className="font-serif-display text-2xl sm:text-[28px] text-[#1d1a1c]">
                One platform. Multiple opportunities.
              </h3>
            </div>

            <div className="divide-y divide-[#1d1a1c]/[0.08]">
              {WHY_INVEST_PILLARS.map((pillar, idx) => (
                <div key={pillar.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                  <span className="text-sm font-semibold text-[#c98f2b] tabular-nums pt-0.5">
                    0{idx + 1}.
                  </span>
                  <div>
                    <h4 className="text-[16px] font-semibold text-[#1d1a1c]">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#5c5156] mt-0.5 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Team — The People Behind Goldmine (Native Website Palette) */}
        <div className="mt-14 sm:mt-16 pt-12 border-t border-[#1d1a1c]/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c98f2b] mb-1.5">
                Our Team
              </p>
              <h3 className="font-serif-display text-[clamp(26px,2.8vw,36px)] leading-[1.15] text-[#1d1a1c]">
                The People Behind Goldmine
              </h3>
            </div>
            <p className="text-sm text-[#5c5156] max-w-md">
              Executive leadership guiding land development, legal compliance, finance,
              overseas coordination, and investor relations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Featured Founder & Chairman Card */}
            <div className="lg:col-span-3 rounded-[18px] bg-white/65 backdrop-blur-sm border border-[#c98f2b]/35 p-4 flex flex-col justify-between shadow-[0_12px_36px_rgba(110,60,50,0.08)]">
              <div className="relative aspect-[212/320] w-full max-w-[260px] mx-auto lg:max-w-none rounded-[12px] overflow-hidden border border-[#c98f2b]/30 bg-[#fbe7da]/40">
                <Image
                  src={TEAM_MEMBERS[0].image}
                  alt={TEAM_MEMBERS[0].name}
                  fill
                  sizes="(max-width: 1024px) 260px, 24vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
              <div className="text-center pt-4 pb-1">
                <h4 className="font-serif-display text-[20px] text-[#1d1a1c] leading-snug">
                  {TEAM_MEMBERS[0].name}
                </h4>
                <p className="text-[13px] font-semibold text-[#c98f2b] mt-0.5">
                  {TEAM_MEMBERS[0].role}
                </p>
              </div>
            </div>

            {/* 6 Executive Directors Grid */}
            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {TEAM_MEMBERS.slice(1).map((member) => (
                <div
                  key={member.name}
                  className="rounded-[18px] bg-white/65 backdrop-blur-sm border border-[#c98f2b]/30 p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-[0_10px_28px_rgba(110,60,50,0.06)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative w-[88px] h-[88px] sm:w-[116px] sm:h-[116px] rounded-full border-2 border-[#c98f2b] p-0.5 bg-[#fdf0e7] shadow-sm overflow-hidden mb-3.5">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="120px"
                      referrerPolicy="no-referrer"
                      className="object-cover rounded-full"
                    />
                  </div>
                  <h4 className="text-[14.5px] sm:text-[16px] font-semibold text-[#1d1a1c] leading-snug">
                    {member.name}
                  </h4>
                  <p className="text-[11.5px] sm:text-[12.5px] font-medium text-[#c98f2b] mt-1 leading-snug">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8-Step Investment Journey */}
      <section
        id="journey"
        className="px-4 sm:px-6 lg:px-[clamp(20px,9.5vw,170px)] py-16 sm:py-24 border-t border-[#1d1a1c]/[0.08]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c98f2b] mb-2">
              Your Investment Journey
            </p>
            <h2 className="font-serif-display text-[clamp(28px,3vw,40px)] leading-[1.15] text-[#1d1a1c] text-balance">
              From first conversation to long-term growth.
            </h2>
          </div>
          <p className="text-sm text-[#5c5156] max-w-md">
            Every sector follows an eight-stage governance framework with clear contracts,
            local coordination, and milestone verification.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {INVESTMENT_JOURNEY_STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white/60 rounded-[16px] p-5 sm:p-6 border border-[#1d1a1c]/[0.07] flex flex-col justify-between"
            >
              <div>
                <div className="text-2xl font-serif-display text-[#c98f2b] tabular-nums mb-3">
                  {step.num}
                </div>
                <h3 className="text-[17px] font-semibold text-[#1d1a1c] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#5c5156]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Offices Section */}
      <section
        id="contact"
        className="px-4 sm:px-6 lg:px-[clamp(20px,9.5vw,170px)] py-16 sm:py-24 border-t border-[#1d1a1c]/[0.08]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Office Directory */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c98f2b] mb-2">
                Ready to Explore Azerbaijan?
              </p>
              <h2 className="font-serif-display text-[clamp(28px,3vw,40px)] leading-[1.15] text-[#1d1a1c] text-balance">
                Start with a consultation.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5c5156]">
                We review your objectives, budget and preferred sector across Pakistan
                and Baku before structuring your next step.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {OFFICE_LOCATIONS.map((loc) => (
                <div
                  key={loc.city}
                  className="p-4 rounded-[14px] bg-white/65 border border-[#1d1a1c]/[0.07]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#1d1a1c]">
                      {loc.city}
                    </h3>
                    <span className="text-xs font-medium text-[#8a7f83]">{loc.label}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[#5c5156] flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 text-[#c98f2b] mt-0.5" />
                    <span>{loc.address}</span>
                  </p>
                  {loc.phone && (
                    <a
                      href={`tel:${loc.phone.replace(/[^+\d]/g, '')}`}
                      className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#1d1a1c] hover:text-[#f39419] transition-colors tabular-nums min-h-[36px]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#c98f2b]" />
                      <span>{loc.phone}</span>
                    </a>
                  )}
                </div>
              ))}

              <a
                href="mailto:info@goldminedevelopersgoc.com"
                className="flex items-center gap-2.5 text-sm font-semibold text-[#1d1a1c] hover:text-[#f39419] transition-colors pt-1 min-h-[44px]"
              >
                <Mail className="w-4 h-4 text-[#c98f2b]" />
                <span>info@goldminedevelopersgoc.com</span>
              </a>
            </div>
          </div>

          {/* Consultation Request Form */}
          <div className="lg:col-span-7 bg-white rounded-[22px] p-6 sm:p-8 shadow-[0_18px_54px_rgba(100,55,45,0.1)] border border-[#1d1a1c]/[0.06]">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#2a8c57]/12 text-[#2a8c57] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-serif-display text-3xl text-[#1d1a1c]">
                  Consultation Request Received
                </h3>
                <p className="text-sm sm:text-base text-[#5c5156] max-w-md mx-auto">
                  Thank you, <strong className="text-[#1d1a1c]">{name}</strong>. Our{' '}
                  <strong className="text-[#1d1a1c]">{office}</strong> advisory desk will
                  contact you regarding <strong className="text-[#1d1a1c]">{sector}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setContact('');
                    setNotes('');
                  }}
                  className="mt-2 min-h-[44px] px-6 py-2.5 rounded-full border border-[#1d1a1c]/25 text-sm font-semibold text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#1d1a1c]/[0.08]">
                  <div>
                    <h3 className="font-serif-display text-2xl text-[#1d1a1c]">
                      Schedule an Investor Briefing
                    </h3>
                    <p className="text-xs text-[#8a7f83] mt-0.5">
                      Direct coordination with Goldmine Developers (Pvt) Ltd.
                    </p>
                  </div>
                  <Building2 className="w-5 h-5 text-[#c98f2b] shrink-0" />
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-[#ff4d5e]/10 text-[#b02232] text-xs font-medium">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-name" className="block text-xs font-semibold text-[#1d1a1c] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#fdf7f3] border border-[#1d1a1c]/15 text-sm text-[#1d1a1c] placeholder:text-[#8a7f83] focus:outline-none focus:border-[#f39419]"
                    />
                  </div>
                  <div>
                    <label htmlFor="consult-contact" className="block text-xs font-semibold text-[#1d1a1c] mb-1.5">
                      Phone or Email
                    </label>
                    <input
                      id="consult-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+92 300 0000000 or email"
                      className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#fdf7f3] border border-[#1d1a1c]/15 text-sm text-[#1d1a1c] placeholder:text-[#8a7f83] focus:outline-none focus:border-[#f39419]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-sector" className="block text-xs font-semibold text-[#1d1a1c] mb-1.5">
                      Investment Opportunity
                    </label>
                    <select
                      id="consult-sector"
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#fdf7f3] border border-[#1d1a1c]/15 text-sm text-[#1d1a1c] focus:outline-none focus:border-[#f39419]"
                    >
                      {OPPORTUNITIES.map((op) => (
                        <option key={op.id} value={op.name}>
                          {op.name} ({op.priceLabel})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="consult-office" className="block text-xs font-semibold text-[#1d1a1c] mb-1.5">
                      Preferred Desk
                    </label>
                    <select
                      id="consult-office"
                      value={office}
                      onChange={(e) => setOffice(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#fdf7f3] border border-[#1d1a1c]/15 text-sm text-[#1d1a1c] focus:outline-none focus:border-[#f39419]"
                    >
                      {OFFICE_LOCATIONS.map((loc) => (
                        <option key={loc.city} value={loc.city}>
                          {loc.city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-notes" className="block text-xs font-semibold text-[#1d1a1c] mb-1.5">
                    Investment Goals &amp; Budget (Optional)
                  </label>
                  <textarea
                    id="consult-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your target timeline, preferred sector, or Baku visit dates..."
                    className="w-full p-3.5 rounded-xl bg-[#fdf7f3] border border-[#1d1a1c]/15 text-sm text-[#1d1a1c] placeholder:text-[#8a7f83] focus:outline-none focus:border-[#f39419]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-full bg-[#f39419] hover:bg-[#de8412] text-white font-semibold text-[15px] shadow-md shadow-[#f39419]/20 transition-all active:scale-[0.99]"
                >
                  Request Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="px-4 sm:px-6 lg:px-[clamp(20px,9.5vw,170px)] py-12 border-t border-[#1d1a1c]/10 bg-[#f7d9c6]/45">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#1d1a1c]/10">
          <div className="space-y-2">
            <Image
              src={GOLDMINE_LOGO_SRC}
              alt="Goldmine Developers (Pvt) Ltd."
              width={260}
              height={78}
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain"
              style={{ filter: 'drop-shadow(0 1px 2px rgba(29,26,28,0.28))' }}
            />
            <p className="text-xs font-semibold tracking-[0.18em] text-[#5c5156] uppercase">
              BUILD. INVEST. GROW.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-[#5c5156]">
            <a href="#opportunities" className="hover:text-[#1d1a1c] transition-colors">
              Opportunities
            </a>
            <a href="#about" className="hover:text-[#1d1a1c] transition-colors">
              Who We Are
            </a>
            <a href="#journey" className="hover:text-[#1d1a1c] transition-colors">
              Your Journey
            </a>
            <a href="#contact" className="hover:text-[#1d1a1c] transition-colors">
              Contact Us
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#8a7f83]">
          <span>© 2026 Invest in Baku · Goldmine Developers (Pvt) Ltd.</span>
          <span>All rights reserved by Gold Mine Group.</span>
        </div>
      </footer>
    </>
  );
}
