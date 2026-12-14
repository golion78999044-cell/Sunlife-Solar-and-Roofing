import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Building2,
  Check,
  Home,
  Loader2,
  MapPin,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import {
  calculateSolarRoofEstimate,
  formatCurrency,
  lookupOcZip,
  type EstimatorInput,
} from '../lib/estimatorMath';
import {
  submitSolarQuote,
  VALIDATION_LIMITS,
  VALIDATION_PATTERNS,
  type HomeType,
  type ProjectScope,
  type RoofStyle,
} from '../lib/firebase';
import { AnimatedCounter } from './AnimatedCounter';
import { PrintableProposalReport } from './PrintableProposalReport';

interface SolarRoofEstimatorProps {
  initialZip?: string;
  fullPage?: boolean;
  onBookAudit?: () => void;
}

const STEPS = [
  { id: 1, label: 'Location & Home' },
  { id: 2, label: 'Project Scope' },
  { id: 3, label: 'Electric Bill' },
  { id: 4, label: 'Results & Report' },
] as const;

export function SolarRoofEstimator({
  initialZip = '92612',
  fullPage = false,
  onBookAudit = () => {},
}: SolarRoofEstimatorProps) {
  const [step, setStep] = useState(1);
  const [paymentMode, setPaymentMode] = useState<'financing' | 'cash'>('financing');

  const [input, setInput] = useState<EstimatorInput>({
    zipCode: initialZip || '92612',
    homeType: 'single_family',
    roofStyle: 'tile',
    scope: 'bundle',
    homeSqFt: 2400,
    monthlyBill: 340,
    includeBattery: true,
  });

  useEffect(() => {
    if (initialZip && VALIDATION_PATTERNS.zip.test(initialZip.trim())) {
      setInput((prev) => ({ ...prev, zipCode: initialZip.trim() }));
    }
  }, [initialZip]);

  const [contact, setContact] = useState({
    fullName: '',
    phone: '',
    email: '',
    streetAddress: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedQuoteId, setSubmittedQuoteId] = useState<string | null>(null);

  const estimate = useMemo(() => calculateSolarRoofEstimate(input), [input]);
  const zipInfo = useMemo(() => lookupOcZip(input.zipCode), [input.zipCode]);

  const handleNextStep = () => {
    if (step === 1 && !VALIDATION_PATTERNS.zip.test(input.zipCode.trim())) {
      setFormErrors({ zipCode: 'Enter a valid 5-digit Orange County ZIP code (e.g., 92612).' });
      return;
    }
    setFormErrors({});
    setStep((s) => Math.min(4, s + 1));
  };

  const handlePrevStep = () => {
    setFormErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const validateLeadForm = (): boolean => {
    const errors: Record<string, string> = {};
    const name = contact.fullName.trim();
    const phone = contact.phone.trim();
    const email = contact.email.trim();
    const street = contact.streetAddress.trim();
    const zip = input.zipCode.trim();

    if (name.length < VALIDATION_LIMITS.fullNameMin || name.length > VALIDATION_LIMITS.fullNameMax) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!VALIDATION_PATTERNS.phone.test(phone)) {
      errors.phone = 'Enter a valid phone number (e.g., (949) 555-0192).';
    }
    if (!VALIDATION_PATTERNS.email.test(email) || email.length > VALIDATION_LIMITS.emailMax) {
      errors.email = 'Enter a valid email address.';
    }
    if (
      street.length < VALIDATION_LIMITS.streetAddressMin ||
      street.length > VALIDATION_LIMITS.streetAddressMax
    ) {
      errors.streetAddress = 'Enter your Irvine or Orange County street address.';
    }
    if (!VALIDATION_PATTERNS.zip.test(zip)) {
      errors.zipCode = 'Enter a valid 5-digit ZIP code.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validateLeadForm()) return;

    setSubmitting(true);
    try {
      const id = await submitSolarQuote({
        fullName: contact.fullName,
        phone: contact.phone,
        email: contact.email,
        streetAddress: contact.streetAddress,
        zipCode: input.zipCode,
        homeType: input.homeType,
        roofStyle: input.roofStyle,
        scope: input.scope,
        homeSqFt: input.homeSqFt,
        monthlyBill: input.monthlyBill,
        includeBattery: input.scope !== 'roof_only' && input.includeBattery,
        estimatedSystemKw: estimate.estimatedSystemKw,
        grossInvestment: estimate.grossInvestment,
        bundleDiscount: estimate.bundleDiscount,
        federalTaxCredit: estimate.federalTaxCredit,
        netInvestment: estimate.netInvestment,
        estimatedMonthlyPayment: estimate.estimatedMonthlyPayment,
        estimated25YrSavings: estimate.estimated25YrSavings,
        annualOffsetPercent: estimate.annualOffsetPercent,
      });
      setSubmittedQuoteId(id);
    } catch {
      setSubmitError(
        'We could not save your quote right now. Please try again or call us directly at (949) 377-1451.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartOver = () => {
    setSubmittedQuoteId(null);
    setSubmitError(null);
    setFormErrors({});
    setStep(1);
  };

  if (submittedQuoteId) {
    return (
      <PrintableProposalReport
        quoteId={submittedQuoteId}
        contact={{
          ...contact,
          zipCode: input.zipCode,
        }}
        input={input}
        estimate={estimate}
        paymentMode={paymentMode}
        onStartOver={handleStartOver}
        onBookAudit={onBookAudit}
      />
    );
  }

  return (
    <div className={`grid gap-8 ${fullPage ? 'lg:grid-cols-12' : 'lg:grid-cols-12'}`}>
      {/* Left Interactive Stepper Panel */}
      <div className="glass-dark rounded-2xl p-6 text-white shadow-2xl sm:p-8 lg:col-span-7">
        {/* Progress Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-2">
            {STEPS.map((s) => {
              const active = step === s.id;
              const completed = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id <= step) setStep(s.id);
                  }}
                  className={`flex flex-1 flex-col items-start gap-1.5 text-left transition-opacity ${
                    s.id <= step ? 'cursor-pointer opacity-100' : 'cursor-default opacity-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors ${
                        completed
                          ? 'bg-[#10B981] text-[#0B1120]'
                          : active
                            ? 'bg-[#F59E0B] text-[#0F172A]'
                            : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {completed ? <Check className="h-3.5 w-3.5" /> : s.id}
                    </span>
                    <span className="hidden text-xs font-medium text-slate-200 sm:inline whitespace-nowrap">
                      {s.label}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full transition-all duration-300 ${
                        completed ? 'w-full bg-[#10B981]' : active ? 'w-full bg-[#F59E0B]' : 'w-0'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 1: Orange County Location & Home Type */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  Where is your Orange County property located?
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  We calibrate sun-hours and electric rates automatically for SCE and SDG&amp;E territories.
                </p>
              </div>

              <div>
                <label htmlFor="est-zip" className="block text-xs font-medium text-slate-300">
                  Orange County ZIP Code
                </label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F59E0B]" />
                    <input
                      id="est-zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={10}
                      value={input.zipCode}
                      onChange={(e) => setInput((prev) => ({ ...prev, zipCode: e.target.value }))}
                      placeholder="92612"
                      className="w-full rounded-xl border border-white/15 bg-[#0B1120]/70 py-3 pl-10 pr-4 font-mono text-base text-white placeholder:text-slate-500 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                  </div>
                  <div className="text-xs text-slate-300">
                    <p className="font-medium text-white">{zipInfo.city}</p>
                    <p className="font-mono text-[#10B981]">Utility Rate: {zipInfo.utility}</p>
                  </div>
                </div>
                {formErrors.zipCode && (
                  <p className="mt-1.5 text-xs text-amber-300">{formErrors.zipCode}</p>
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-slate-300">Home Type</p>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: 'single_family', label: 'Single-Family Detached', icon: Home },
                      { id: 'townhome_hoa', label: 'Townhome / HOA', icon: Building2 },
                      { id: 'commercial', label: 'Commercial', icon: Building2 },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const selected = input.homeType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setInput((prev) => ({ ...prev, homeType: item.id as HomeType }))}
                        className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-colors ${
                          selected
                            ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-white'
                            : 'border-white/10 bg-[#0B1120]/40 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${selected ? 'text-[#F59E0B]' : 'text-slate-400'}`} />
                        <span className="text-sm font-semibold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-300">Existing Roof Style</p>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {(
                    [
                      { id: 'tile', label: 'Tile', sub: 'Concrete / Clay' },
                      { id: 'shingle', label: 'Shingle', sub: 'Composition' },
                      { id: 'flat', label: 'Flat', sub: 'Low-Slope / TPO' },
                    ] as const
                  ).map((item) => {
                    const selected = input.roofStyle === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setInput((prev) => ({ ...prev, roofStyle: item.id as RoofStyle }))}
                        className={`rounded-xl border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-white'
                            : 'border-white/10 bg-[#0B1120]/40 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <p className="text-sm font-semibold">{item.label}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{item.sub}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Scope of Project & Square Footage */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  What would you like to upgrade?
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Bundling your roof replacement with solar unlocks 15% combined savings and one unified warranty.
                </p>
              </div>

              <div className="space-y-3">
                {(
                  [
                    {
                      id: 'bundle',
                      title: 'Roof + Solar Bundle',
                      note: 'Save 15% Combined · Single Permit & Warranty',
                      desc: 'Replace your aging roof with Title 24 cool roofing and mount flush all-black solar simultaneously.',
                    },
                    {
                      id: 'solar_battery',
                      title: 'Solar + Battery System',
                      note: 'NEM 3.0 Ready · 30% Federal ITC Eligible',
                      desc: 'High-efficiency monocrystalline solar panels paired with smart evening peak backup storage.',
                    },
                    {
                      id: 'roof_only',
                      title: 'Full Roof Replacement',
                      note: 'Class-A Fire Rated · Title 24 Compliant',
                      desc: 'Complete tear-off, waterproof underlayment, and cool-roof shingle, tile, or metal upgrade.',
                    },
                  ] as const
                ).map((option) => {
                  const selected = input.scope === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setInput((prev) => ({ ...prev, scope: option.id as ProjectScope }))}
                      className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-white'
                          : 'border-white/10 bg-[#0B1120]/40 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <div>
                        <p className="font-display text-base font-bold text-white">{option.title}</p>
                        <p className="mt-0.5 font-mono text-xs text-[#10B981]">{option.note}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{option.desc}</p>
                      </div>
                      <span
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#F59E0B] bg-[#F59E0B] text-[#0F172A]'
                            : 'border-white/25 bg-transparent'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <div className="flex items-end justify-between">
                  <label htmlFor="est-sqft" className="text-sm font-medium text-slate-200">
                    Home Square Footage
                  </label>
                  <span className="font-mono text-xl font-bold text-[#F59E0B]">
                    {input.homeSqFt >= 5000 ? '5,000+' : input.homeSqFt.toLocaleString('en-US')} sq. ft.
                  </span>
                </div>
                <input
                  id="est-sqft"
                  type="range"
                  min={1200}
                  max={5000}
                  step={100}
                  value={input.homeSqFt}
                  onChange={(e) => setInput((prev) => ({ ...prev, homeSqFt: Number(e.target.value) }))}
                  className="solar-slider mt-4 w-full bg-white/15"
                  style={{
                    background: `linear-gradient(to right, #F59E0B ${((input.homeSqFt - 1200) / 3800) * 100}%, rgba(255,255,255,0.16) ${((input.homeSqFt - 1200) / 3800) * 100}%)`,
                  }}
                />
                <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>1,200 sq. ft.</span>
                  <span>3,000 sq. ft.</span>
                  <span>5,000+ sq. ft.</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Monthly Electric Bill & Battery Storage */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  What is your average monthly electric bill?
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Use your summer-adjusted average for {estimate.utilityLabel} so we size your system accurately.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0B1120]/50 p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="est-bill" className="text-sm font-medium text-slate-200">
                    Current Monthly Electric Bill
                  </label>
                  <span className="font-mono text-3xl font-bold text-[#F59E0B]">
                    ${input.monthlyBill >= 800 ? '800+' : input.monthlyBill}
                    <span className="text-sm font-normal text-slate-400">/mo</span>
                  </span>
                </div>

                <input
                  id="est-bill"
                  type="range"
                  min={150}
                  max={800}
                  step={10}
                  value={input.monthlyBill}
                  onChange={(e) => setInput((prev) => ({ ...prev, monthlyBill: Number(e.target.value) }))}
                  className="solar-slider mt-5 w-full"
                  style={{
                    background: `linear-gradient(to right, #F59E0B ${((input.monthlyBill - 150) / 650) * 100}%, rgba(255,255,255,0.16) ${((input.monthlyBill - 150) / 650) * 100}%)`,
                  }}
                />
                <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>$150/mo</span>
                  <span>$450/mo</span>
                  <span>$800+/mo</span>
                </div>
              </div>

              {/* NEM 3.0 Battery Storage Toggle */}
              <div
                className={`rounded-xl border p-5 transition-colors ${
                  input.scope === 'roof_only'
                    ? 'border-white/10 bg-[#0B1120]/30 opacity-60'
                    : input.includeBattery
                      ? 'border-[#10B981]/50 bg-[#10B981]/10'
                      : 'border-white/15 bg-[#0B1120]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <BatteryCharging className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        Add Home Backup Battery (Recommended for California NEM 3.0)
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {input.scope === 'roof_only'
                          ? 'Available when you select Solar + Battery or the Roof + Solar Bundle.'
                          : 'Boosts your annual bill offset from ~62% to ~86–91% by storing midday sun to avoid expensive 4 PM – 9 PM SCE rates.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    disabled={input.scope === 'roof_only'}
                    aria-checked={input.includeBattery && input.scope !== 'roof_only'}
                    onClick={() => setInput((prev) => ({ ...prev, includeBattery: !prev.includeBattery }))}
                    className={`relative mt-1 inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors disabled:cursor-not-allowed ${
                      input.includeBattery && input.scope !== 'roof_only' ? 'bg-[#10B981]' : 'bg-white/20'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        input.includeBattery && input.scope !== 'roof_only' ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Lead Capture Gate & Proposal Report Generation */}
          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  Unlock your full printable savings report
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Enter your details below to save your custom estimate and open your printable Irvine proposal report.
                </p>
              </div>

              <form onSubmit={handleLeadSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-name" className="block text-xs font-medium text-slate-300">
                      Full Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      maxLength={VALIDATION_LIMITS.fullNameMax}
                      value={contact.fullName}
                      onChange={(e) => setContact((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Alex Ramirez"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {formErrors.fullName && (
                      <p className="mt-1 text-xs text-amber-300">{formErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-phone" className="block text-xs font-medium text-slate-300">
                      Phone Number
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      maxLength={VALIDATION_LIMITS.phoneMax}
                      value={contact.phone}
                      onChange={(e) => setContact((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="(949) 555-0192"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-amber-300">{formErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="lead-email" className="block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    maxLength={VALIDATION_LIMITS.emailMax}
                    value={contact.email}
                    onChange={(e) => setContact((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="alex@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-xs text-amber-300">{formErrors.email}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="lead-address" className="block text-xs font-medium text-slate-300">
                      Street Address (Irvine / OC)
                    </label>
                    <input
                      id="lead-address"
                      type="text"
                      maxLength={VALIDATION_LIMITS.streetAddressMax}
                      value={contact.streetAddress}
                      onChange={(e) => setContact((prev) => ({ ...prev, streetAddress: e.target.value }))}
                      placeholder="14200 Culver Dr"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {formErrors.streetAddress && (
                      <p className="mt-1 text-xs text-amber-300">{formErrors.streetAddress}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-zip" className="block text-xs font-medium text-slate-300">
                      ZIP Code
                    </label>
                    <input
                      id="lead-zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={VALIDATION_LIMITS.zipMax}
                      value={input.zipCode}
                      onChange={(e) => setInput((prev) => ({ ...prev, zipCode: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-3.5 py-2.5 font-mono text-sm text-white focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {formErrors.zipCode && (
                      <p className="mt-1 text-xs text-amber-300">{formErrors.zipCode}</p>
                    )}
                  </div>
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-bold text-[#0F172A] shadow-lg shadow-[#F59E0B]/20 transition-all hover:bg-[#D97706] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating Your Report…
                    </>
                  ) : (
                    <>
                      Generate Printable Savings Report
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                  No spam, no call centers. Your estimate stays strictly with Sunlife Irvine.
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Step Controls (Steps 1–3) */}
        {step < 4 && (
          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={handlePrevStep}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#D97706]"
            >
              {step === 3 ? 'Review Final Estimate' : 'Continue'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Right Live Animated Results Preview Panel */}
      <aside className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0F172A] p-6 text-white shadow-2xl sm:p-8 lg:col-span-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-[#F59E0B]" />
              <span className="font-mono text-xs font-medium text-slate-300">Live OC Estimate</span>
            </div>

            {/* $0-Down Financing vs Cash Toggle */}
            <div className="flex items-center rounded-lg bg-[#0B1120] p-1">
              <button
                type="button"
                onClick={() => setPaymentMode('financing')}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  paymentMode === 'financing'
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                $0-Down Fin.
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode('cash')}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  paymentMode === 'cash'
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Cash
              </button>
            </div>
          </div>

          {/* Primary Savings Callout */}
          <div className="mt-6">
            <p className="text-xs font-medium text-slate-400">Projected 25-Year California Utility Savings</p>
            <p className="mt-1 font-mono text-4xl font-bold tracking-tight text-[#10B981]">
              <AnimatedCounter value={estimate.estimated25YrSavings} prefix="$" />
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Based on {estimate.utilityLabel} rates in {estimate.cityHint} (4.5%/yr utility inflation)
            </p>
          </div>

          {/* Cost Breakdown Lines */}
          <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-400">Estimated Project Investment</dt>
              <dd className="font-mono font-semibold text-white">
                <AnimatedCounter value={estimate.grossInvestment} prefix="$" />
              </dd>
            </div>

            {estimate.bundleDiscount > 0 && (
              <div className="flex justify-between gap-2 text-[#10B981]">
                <dt>15% Roof + Solar Bundle Discount</dt>
                <dd className="font-mono font-semibold">
                  -<AnimatedCounter value={estimate.bundleDiscount} prefix="$" />
                </dd>
              </div>
            )}

            <div className="flex justify-between gap-2 text-[#10B981]">
              <dt>30% Federal ITC Tax Credit</dt>
              <dd className="font-mono font-semibold">
                {estimate.federalTaxCredit > 0 ? (
                  <>
                    -<AnimatedCounter value={estimate.federalTaxCredit} prefix="$" />
                  </>
                ) : (
                  '$0'
                )}
              </dd>
            </div>

            <div className="flex justify-between gap-2 border-t border-white/10 pt-3">
              <dt className="font-semibold text-white">
                {paymentMode === 'financing' ? 'Est. Net Total ($0 Down)' : 'Est. Net Cash Investment'}
              </dt>
              <dd className="font-mono text-lg font-bold text-white">
                <AnimatedCounter value={estimate.netInvestment} prefix="$" />
              </dd>
            </div>
          </dl>

          {/* Monthly Bill Comparison */}
          <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#0B1120]/70 p-4">
            <div>
              <p className="text-[11px] text-slate-400">Current Utility Bill</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-200 line-through decoration-slate-500">
                {formatCurrency(input.monthlyBill)}
                <span className="text-xs font-normal">/mo</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#10B981]">
                {paymentMode === 'financing' ? 'Est. New Monthly Payment' : 'Est. New Utility Bill'}
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-[#F59E0B]">
                <AnimatedCounter
                  value={
                    paymentMode === 'financing'
                      ? estimate.estimatedMonthlyPayment
                      : estimate.newEstimatedUtilityBill
                  }
                  prefix="$"
                />
                <span className="text-xs font-normal text-slate-400">/mo</span>
              </p>
            </div>
          </div>
        </div>

        {/* System Sizing Footer Meta */}
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 text-center">
          <div>
            <p className="font-mono text-base font-bold text-white">
              {input.scope === 'roof_only' ? `${estimate.roofSqFtEstimate}` : `${estimate.estimatedSystemKw} kW`}
            </p>
            <p className="text-[11px] text-slate-400">
              {input.scope === 'roof_only' ? 'Roof Sq. Ft.' : 'Solar Size'}
            </p>
          </div>
          <div>
            <p className="font-mono text-base font-bold text-[#10B981]">
              {estimate.annualOffsetPercent}%
            </p>
            <p className="text-[11px] text-slate-400">Bill Offset</p>
          </div>
          <div>
            <p className="font-mono text-base font-bold text-white">
              {estimate.batteryKwh > 0 ? `${estimate.batteryKwh} kWh` : 'None'}
            </p>
            <p className="text-[11px] text-slate-400">Backup Storage</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
