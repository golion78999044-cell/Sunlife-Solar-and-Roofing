import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { BUSINESS_INFO, FAQ_ITEMS, OC_SERVICE_AREAS } from '../data/sunlifeData';
import {
  submitAuditBooking,
  VALIDATION_LIMITS,
  VALIDATION_PATTERNS,
  type AuditProjectType,
  type AuditTimeSlot,
} from '../lib/firebase';

const TIME_SLOTS: { id: AuditTimeSlot; label: string; group: 'Morning' | 'Afternoon' }[] = [
  { id: '7:00 AM - 9:00 AM', label: '7:00 AM – 9:00 AM', group: 'Morning' },
  { id: '9:00 AM - 11:00 AM', label: '9:00 AM – 11:00 AM', group: 'Morning' },
  { id: '11:00 AM - 1:00 PM', label: '11:00 AM – 1:00 PM', group: 'Morning' },
  { id: '1:30 PM - 3:30 PM', label: '1:30 PM – 3:30 PM', group: 'Afternoon' },
  { id: '3:30 PM - 5:30 PM', label: '3:30 PM – 5:30 PM', group: 'Afternoon' },
];

const PROJECT_TYPES: { id: AuditProjectType; label: string }[] = [
  { id: 'solar_roof_bundle', label: 'Roof + Solar Bundle (Save 15%)' },
  { id: 'solar_battery', label: 'Solar + NEM 3.0 Battery Storage' },
  { id: 'roof_replacement', label: 'Full Roof Replacement' },
  { id: 'cool_roof_restoration', label: 'Tile / Cool-Roof Restoration' },
];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // Skip Sunday since operating hours are Mon-Sat
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function ContactPage() {
  const [preferredDate, setPreferredDate] = useState(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState<AuditTimeSlot>('7:00 AM - 9:00 AM');
  const [projectType, setProjectType] = useState<AuditProjectType>('solar_roof_bundle');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [zipCode, setZipCode] = useState('92612');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < VALIDATION_LIMITS.fullNameMin) {
      next.fullName = 'Enter your full name.';
    }
    if (!VALIDATION_PATTERNS.phone.test(phone.trim())) {
      next.phone = 'Enter a valid phone number.';
    }
    if (!VALIDATION_PATTERNS.email.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (streetAddress.trim().length < VALIDATION_LIMITS.streetAddressMin) {
      next.streetAddress = 'Enter your street address.';
    }
    if (!VALIDATION_PATTERNS.zip.test(zipCode.trim())) {
      next.zipCode = 'Enter a valid 5-digit ZIP.';
    }
    if (!VALIDATION_PATTERNS.date.test(preferredDate)) {
      next.preferredDate = 'Select a preferred date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const id = await submitAuditBooking({
        fullName,
        phone,
        email,
        streetAddress,
        zipCode,
        projectType,
        preferredDate,
        timeSlot,
        notes,
      });
      setConfirmedId(id);
    } catch {
      setSubmitError(
        'Unable to schedule online right now. Please call us directly at (949) 377-1451 to reserve your slot.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0B1120] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium text-[#F59E0B]">
            Same-Week Irvine &amp; Orange County Site Audits
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Schedule your free drone roof &amp; solar audit
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Morning slots start at 7:00 AM Monday through Saturday. Zero sales pressure — receive high-resolution roof
            imagery, panel health notes, and a transparent NEM 3.0 proposal.
          </p>
        </div>
      </section>

      {/* Scheduler + Direct Contact Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Scheduler */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {confirmedId ? (
              <div className="py-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/15 text-[#059669]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  Drone site audit requested
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you, <span className="font-semibold text-slate-900">{fullName}</span>. Your appointment request
                  is saved under reference <span className="font-mono font-semibold text-[#059669]">{confirmedId}</span>.
                </p>
                <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Preferred Date</dt>
                    <dd className="font-mono font-semibold text-slate-900">{preferredDate}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Window</dt>
                    <dd className="font-mono font-semibold text-slate-900">{timeSlot}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Property Address</dt>
                    <dd className="font-semibold text-slate-900">
                      {streetAddress}, {zipCode}
                    </dd>
                  </div>
                </dl>
                <p className="mt-5 text-sm text-slate-600">
                  Need to adjust your window? Call our Irvine desk directly at{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-mono font-semibold text-[#D97706] hover:underline"
                  >
                    {BUSINESS_INFO.phoneIntl}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedId(null);
                    setNotes('');
                  }}
                  className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Schedule Another Audit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Reserve Your 2-Hour Audit Window
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Operating hours: {BUSINESS_INFO.hoursShort}.
                  </p>
                </div>

                {/* Date & Project Type */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="audit-date" className="block text-xs font-semibold text-slate-700">
                      Preferred Date
                    </label>
                    <div className="relative mt-1.5">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="audit-date"
                        type="date"
                        min={new Date().toISOString().slice(0, 10)}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 font-mono text-sm text-slate-900 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                      />
                    </div>
                    {errors.preferredDate && (
                      <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="audit-type" className="block text-xs font-semibold text-slate-700">
                      Project Type
                    </label>
                    <select
                      id="audit-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value as AuditProjectType)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    >
                      {PROJECT_TYPES.map((pt) => (
                        <option key={pt.id} value={pt.id}>
                          {pt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Morning & Afternoon Slot Buttons */}
                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Arrival Window (Morning starts at 7:00 AM)
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setTimeSlot(slot.id)}
                          className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#0F172A]'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <p className="text-[10px] font-medium text-slate-500">{slot.group}</p>
                          <p className="font-mono text-xs font-semibold">{slot.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Homeowner Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="audit-name" className="block text-xs font-semibold text-slate-700">
                      Full Name
                    </label>
                    <input
                      id="audit-name"
                      type="text"
                      maxLength={VALIDATION_LIMITS.fullNameMax}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Patel"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="audit-phone" className="block text-xs font-semibold text-slate-700">
                      Phone Number
                    </label>
                    <input
                      id="audit-phone"
                      type="tel"
                      maxLength={VALIDATION_LIMITS.phoneMax}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(949) 555-0148"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="audit-email" className="block text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="audit-email"
                    type="email"
                    maxLength={VALIDATION_LIMITS.emailMax}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="audit-street" className="block text-xs font-semibold text-slate-700">
                      Street Address
                    </label>
                    <input
                      id="audit-street"
                      type="text"
                      maxLength={VALIDATION_LIMITS.streetAddressMax}
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="4820 Barranca Pkwy"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {errors.streetAddress && (
                      <p className="mt-1 text-xs text-red-600">{errors.streetAddress}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="audit-zip" className="block text-xs font-semibold text-slate-700">
                      ZIP Code
                    </label>
                    <input
                      id="audit-zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={VALIDATION_LIMITS.zipMax}
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    {errors.zipCode && <p className="mt-1 text-xs text-red-600">{errors.zipCode}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="audit-notes" className="block text-xs font-semibold text-slate-700">
                    Gate Code, Roof Age, or HOA Notes (Optional)
                  </label>
                  <textarea
                    id="audit-notes"
                    rows={3}
                    maxLength={VALIDATION_LIMITS.notesMax}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tile roof ~22 years old, interested in battery backup for EV charging..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                  />
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#D97706] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Scheduling Audit…
                    </>
                  ) : (
                    'Confirm Free Drone Site Audit'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Details Stack */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-[#0B1120] p-6 text-white sm:p-8">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#10B981]">
                <Star className="h-4 w-4 fill-current" />
                {BUSINESS_INFO.rating} ★ ({BUSINESS_INFO.reviewCount} Verified Google Reviews)
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                {BUSINESS_INFO.name}
              </h2>

              <div className="mt-6 space-y-5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-[#F59E0B]/50 hover:bg-white/10"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <p className="text-xs text-slate-400">Direct Irvine Phone Line</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-white">
                      {BUSINESS_INFO.phoneIntl}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F59E0B]">Tap to call our scheduling desk</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <p className="text-xs text-slate-400">Office Address</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{BUSINESS_INFO.street}</p>
                    <p className="text-sm text-slate-300">{BUSINESS_INFO.cityStateZip}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
                  <div>
                    <p className="text-xs text-slate-400">Operating Hours</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{BUSINESS_INFO.hoursShort}</p>
                    <p className="mt-0.5 text-xs text-[#10B981]">Opens 7:00 AM · Serving Orange County</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">What Happens Next?</h3>
              <ol className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#D97706]">01</span>
                  <span>Same-day confirmation call or text confirming your 2-hour drone flight window.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#D97706]">02</span>
                  <span>No-climb aerial roof photos plus electrical panel load review in ~35 minutes.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#D97706]">03</span>
                  <span>Written NEM 3.0 savings breakdown &amp; roof options with 15% bundle discount applied.</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Orange County Neighborhood Directory */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#059669]">Service Area Directory</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
              Orange County neighborhoods we serve
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Dispatched daily from our Irvine headquarters at 19800 MacArthur Blvd #300.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OC_SERVICE_AREAS.map((area) => (
              <div
                key={area.city}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-900">{area.city}</h3>
                    <span className="font-mono text-xs font-medium text-[#059669]">{area.utility}</span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-slate-500">ZIPs: {area.zipCodes}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {area.neighborhoods.join(' · ')}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-200/80 pt-3 text-xs text-slate-500">
                  {area.permittingNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-medium text-[#D97706]">Homeowner FAQ</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
            NEM 3.0, Irvine HOAs &amp; Federal Tax Credits
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="px-6 py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base font-bold text-slate-900 sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#F59E0B]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
