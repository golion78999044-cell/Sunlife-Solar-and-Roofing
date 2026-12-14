import { Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sunlifeData';
import { SolarRoofEstimator } from '../components/SolarRoofEstimator';
import type { PageRoute } from '../components/Layout';

interface EstimatorPageProps {
  estimatorZip: string;
  onNavigate: (route: PageRoute) => void;
}

export function EstimatorPage({ estimatorZip, onNavigate }: EstimatorPageProps) {
  return (
    <section className="min-h-[82vh] bg-[#0B1120] py-12 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="no-print mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#F59E0B]">
              Dedicated Savings Calculator · California NEM 3.0
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Instant Solar &amp; Roof Savings Estimator
            </h1>
            <p className="mt-3 text-base text-slate-300">
              Compare live investment figures, toggle $0-down financing vs. cash, preview your 30% Federal ITC credit,
              and generate an interactive printable proposal report.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 text-xs text-slate-300 lg:items-end shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[#10B981]">
              <ShieldCheck className="h-4 w-4" />
              Calibrated for SCE &amp; SDG&amp;E Orange County Rates
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-white transition-colors hover:text-[#F59E0B]"
            >
              <Phone className="h-4 w-4 text-[#F59E0B]" />
              Questions? Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <SolarRoofEstimator
          initialZip={estimatorZip}
          fullPage
          onBookAudit={() => onNavigate('/contact')}
        />
      </div>
    </section>
  );
}
