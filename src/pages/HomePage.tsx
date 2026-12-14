import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Flame,
  Home,
  MapPin,
  ShieldCheck,
  Star,
  Sun,
} from 'lucide-react';
import { BUSINESS_INFO, GENERATED_IMAGES } from '../data/sunlifeData';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ReviewsCarousel } from '../components/ReviewsCarousel';
import { ResilientImage } from '../components/ResilientImage';
import { SolarRoofEstimator } from '../components/SolarRoofEstimator';
import type { PageRoute } from '../components/Layout';

interface HomePageProps {
  estimatorZip: string;
  onUpdateZip: (zip: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const QUICK_ZIPS = ['92612', '92602', '92618', '92660', '92782'];

export function HomePage({ estimatorZip, onUpdateZip, onNavigate }: HomePageProps) {
  const [heroZip, setHeroZip] = useState(estimatorZip || '92612');

  const scrollToEstimator = (zipOverride?: string) => {
    const cleanZip = (zipOverride ?? heroZip).replace(/[^0-9]/g, '').slice(0, 5) || '92612';
    onUpdateZip(cleanZip);
    setHeroZip(cleanZip);
    const el = document.getElementById('home-estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B1120] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src={GENERATED_IMAGES.heroHome}
            alt="Luxury Irvine California home at twilight with sleek black monocrystalline solar panels on a dark charcoal cool roof"
            className="h-full w-full object-cover object-center"
            fallbackTitle="Irvine Solar & Architectural Roofing"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/95 via-[#0B1120]/80 to-[#0B1120]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="max-w-3xl">
            {/* Clean Inline Local Status & Rating */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1 font-semibold text-[#10B981]">
                <Star className="h-4 w-4 fill-current" />
                {BUSINESS_INFO.rating} Google Rating ({BUSINESS_INFO.reviewCount} Reviews)
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Opens 7:00 AM · Serving Orange County</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
              style={{ textWrap: 'balance' }}
            >
              Irvine’s 4.9★ Rated Solar &amp; Architectural Roofing Experts
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              Eliminate rising Southern California Edison (SCE) bills with NEM 3.0 solar + home battery storage,
              30% Federal ITC tax credits, and Title 24 Class-A wildfire-rated roofs installed under one local warranty.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => scrollToEstimator()}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-bold text-[#0F172A] shadow-lg shadow-[#F59E0B]/20 transition-all hover:bg-[#D97706]"
              >
                Calculate Your Solar &amp; Roof Savings
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                Book Free Drone Audit
              </button>
            </motion.div>

            {/* Embedded Quick-Start Orange County ZIP Widget */}
            <motion.form
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onSubmit={(e) => {
                e.preventDefault();
                scrollToEstimator();
              }}
              className="glass-dark mt-9 max-w-xl rounded-2xl p-4"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F59E0B]" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    value={heroZip}
                    onChange={(e) => setHeroZip(e.target.value.replace(/[^0-9]/g, '').slice(0, 5))}
                    aria-label="Enter Orange County ZIP code"
                    placeholder="Enter Irvine or OC ZIP (92612)"
                    className="w-full rounded-xl border border-white/15 bg-[#0B1120]/75 py-3 pl-10 pr-4 font-mono text-sm text-white placeholder:text-slate-400 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                  />
                </div>
                <button
                  type="submit"
                  className="whitespace-nowrap rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#0F172A] transition-colors hover:bg-slate-100"
                >
                  Check Savings
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                <span>Popular OC ZIPs:</span>
                {QUICK_ZIPS.map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => scrollToEstimator(z)}
                    className="font-mono text-slate-200 underline-offset-4 transition-colors hover:text-[#F59E0B] hover:underline"
                  >
                    {z}
                  </button>
                ))}
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED TRUST & STATS BAR */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-slate-200 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          <div className="py-7 pr-4 lg:px-6">
            <p className="font-mono text-2xl font-bold text-[#059669] sm:text-3xl">
              <AnimatedCounter value={4.9} decimals={1} suffix="★" />
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
              Google Rating ({BUSINESS_INFO.reviewCount} Reviews)
            </p>
          </div>
          <div className="py-7 pl-4 lg:px-6">
            <p className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl">
              <AnimatedCounter value={30} suffix="%" />
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
              Federal ITC Tax Credit
            </p>
          </div>
          <div className="border-t border-slate-200 py-7 pr-4 lg:border-t-0 lg:px-6">
            <p className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl">
              <AnimatedCounter value={25} suffix=" Yrs" />
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
              Roof &amp; Solar Warranty
            </p>
          </div>
          <div className="border-t border-slate-200 py-7 pl-4 lg:border-t-0 lg:px-6">
            <p className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl">
              Same-Week
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
              Irvine Drone Site Audits
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES SHOWCASE (Asymmetric Bento Grid) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#D97706]">Core Capabilities</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Solar energy and architectural roofing engineered as one system
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-slate-900 underline-offset-4 transition-colors hover:text-[#D97706] hover:underline"
          >
            Compare All Systems
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Marquee Card 1: Solar Panel Systems */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('/services')}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-lg lg:col-span-7"
          >
            <div className="aspect-[16/9] overflow-hidden bg-slate-100">
              <ResilientImage
                src={GENERATED_IMAGES.standingSeam}
                alt="Sleek all-black monocrystalline solar panels flush-mounted on a modern Orange County roof"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                fallbackTitle="High-Efficiency Solar Panel Systems"
              />
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Sun className="h-4 w-4 text-[#F59E0B]" />
                <span>01. High-Efficiency Solar</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#059669]">30% Federal ITC Eligible</span>
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-slate-900">
                High-Efficiency Solar Panel Systems
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                All-black 415W monocrystalline panels with concealed conduit routing engineered for Irvine HOA
                aesthetics and maximum Southern California Edison bill reduction.
              </p>
            </div>
          </motion.div>

          {/* Marquee Card 2: Solar + Battery Storage */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('/services')}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-lg lg:col-span-5"
          >
            <div className="aspect-[16/11] overflow-hidden bg-slate-100">
              <ResilientImage
                src={GENERATED_IMAGES.batteryGarage}
                alt="Dual modern white wall-mounted home backup batteries inside a clean California garage"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                fallbackTitle="Solar + Home Battery Storage"
              />
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <BatteryCharging className="h-4 w-4 text-[#10B981]" />
                <span>02. NEM 3.0 Ready</span>
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-slate-900">
                Solar + Home Battery Storage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Store midday solar power to automatically bypass expensive 4 PM – 9 PM SCE peak tariffs and keep
                essential circuits running during power shutoffs.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Full Architectural Roof Replacement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('/services')}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-lg sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Flame className="h-4 w-4 text-[#F59E0B]" />
              <span>03. Class-A Wildfire Rated</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
              Full Architectural Roof Replacement
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Complete tear-off, deck inspection, self-adhered waterproofing, and Title 24 cool-roof shingles or
              standing seam metal. Bundle with solar to save 15% combined.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors group-hover:text-[#D97706]">
              Explore Roof Specs <ArrowRight className="h-4 w-4" />
            </span>
          </motion.div>

          {/* Card 4: Cool-Roof & Tile Restoration */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('/services')}
            className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-lg sm:flex-row lg:col-span-6"
          >
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Home className="h-4 w-4 text-[#10B981]" />
                  <span>04. Title 24 Cool Roof</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  Cool-Roof &amp; Tile Restoration
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Lift-and-relay underlayment renewal for concrete and Spanish barrel tiles matching Newport Beach and
                  Woodbridge HOA palettes.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors group-hover:text-[#D97706]">
                View Tile Systems <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="aspect-[4/3] shrink-0 overflow-hidden bg-slate-100 sm:aspect-auto sm:w-48">
              <ResilientImage
                src={GENERATED_IMAGES.spanishTile}
                alt="Warm terracotta Spanish barrel tile roof installation in Newport Beach"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                fallbackTitle="Cool-Roof & Tile Restoration"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. BEFORE / AFTER ROOF & SOLAR TRANSFORMATION SLIDER */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium text-[#059669]">Real Irvine Transformation</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                From aging 1990s roof to Title 24 cool roof &amp; solar in days
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#10B981]" />
              <span>Single crew · Single permit · Unified 25-year warranty</span>
            </div>
          </div>

          <BeforeAfterSlider />
        </div>
      </section>

      {/* 5. FULL-WIDTH EMBEDDED INSTANT ESTIMATOR */}
      <section id="home-estimator" className="scroll-mt-16 bg-[#0B1120] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#F59E0B]">Instant Orange County Estimator</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Calculate your solar, battery &amp; cool-roof savings in 60 seconds
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Model real California NEM 3.0 rates, the 30% Federal ITC solar tax credit, and 15% combined roof + solar
              bundle savings — then open your printable proposal report instantly.
            </p>
          </div>

          <SolarRoofEstimator
            initialZip={estimatorZip}
            onBookAudit={() => onNavigate('/contact')}
          />
        </div>
      </section>

      {/* 6. VERIFIED LOCAL REVIEWS CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ReviewsCarousel />
      </section>
    </div>
  );
}
