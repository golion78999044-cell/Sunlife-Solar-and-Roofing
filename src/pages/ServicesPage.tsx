import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, Flame, ShieldCheck, Sun, Timer } from 'lucide-react';
import { PROCESS_STEPS, SERVICE_TABS } from '../data/sunlifeData';
import { ResilientImage } from '../components/ResilientImage';
import type { PageRoute } from '../components/Layout';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeTabId, setActiveTabId] = useState(SERVICE_TABS[0].id);
  const activeTab = SERVICE_TABS.find((t) => t.id === activeTabId) ?? SERVICE_TABS[0];

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#0B1120] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium text-[#F59E0B]">Services &amp; Solar Technology</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Built for California NEM 3.0 rates and Class-A wildfire resilience
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Compare our core solar, battery storage, and Title 24 cool-roofing assemblies side by side. Every project
            is engineered for strict Orange County HOA guidelines and backed by a single local warranty.
          </p>
        </div>
      </section>

      {/* Interactive Comparison Tabs */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div
          className="flex gap-2 overflow-x-auto rounded-xl bg-slate-200/70 p-1.5"
          role="tablist"
          aria-label="Solar and roofing systems comparison"
        >
          {SERVICE_TABS.map((tab) => {
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex-1 whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#0B1120] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid items-stretch gap-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12"
          >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100 lg:col-span-6 lg:aspect-auto">
              <ResilientImage
                src={activeTab.image}
                alt={activeTab.imageAlt}
                className="h-full w-full object-cover"
                fallbackTitle={activeTab.title}
                loading="eager"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <p className="font-mono text-xs font-medium text-[#059669]">{activeTab.subtitle}</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {activeTab.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeTab.description}
                </p>

                {/* Technical Compliance Grid */}
                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-100 py-5 text-xs">
                  <div>
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                      Warranty
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">{activeTab.warranty}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <Flame className="h-3.5 w-3.5 text-[#F59E0B]" />
                      Fire Rating
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">{activeTab.fireRating}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                      Title 24 Energy
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">{activeTab.title24Compliance}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <Timer className="h-3.5 w-3.5 text-[#10B981]" />
                      Timeline
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">{activeTab.typicalTimeline}</dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5">
                  {activeTab.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">Ideal for:</span> {activeTab.idealFor}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/estimator')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#D97706]"
                >
                  Estimate This System
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
                >
                  Request Drone Audit
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4-Step Installation Process Timeline with Scroll Progress Line */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#D97706]">4-Step Installation Process</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From drone roof audit to SCE Permission to Operate
            </h2>
            <p className="mt-3 text-base text-slate-600">
              One dedicated Irvine team handles engineering, permitting, HOA approvals, roofing, solar mounting, and
              utility activation.
            </p>
          </div>

          <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-12">
            {/* Background Rail */}
            <div className="absolute bottom-2 left-3 top-2 w-0.5 bg-slate-200 sm:left-4" />
            {/* Animated Scroll Progress Rail */}
            <motion.div
              className="absolute bottom-2 left-3 top-2 w-0.5 origin-top bg-[#F59E0B] sm:left-4"
              style={{ scaleY: lineScaleY }}
            />

            <div className="space-y-10">
              {PROCESS_STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span className="absolute -left-[2.05rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#F59E0B] bg-white font-mono text-[10px] font-bold text-[#0F172A] sm:-left-[2.7rem] sm:h-7 sm:w-7">
                    {step.number}
                  </span>

                  <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {step.number}. {step.title}
                      </h3>
                      <span className="font-mono text-xs font-medium text-[#059669]">
                        {step.duration}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
                    <p className="mt-3 text-xs font-medium text-slate-500">
                      Deliverable: <span className="text-slate-900">{step.deliverable}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
