import {
  CheckCircle2,
  Download,
  Phone,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/sunlifeData';
import { formatCurrency, type EstimatorInput, type EstimatorOutput } from '../lib/estimatorMath';

interface PrintableProposalReportProps {
  quoteId: string;
  contact: {
    fullName: string;
    phone: string;
    email: string;
    streetAddress: string;
    zipCode: string;
  };
  input: EstimatorInput;
  estimate: EstimatorOutput;
  paymentMode: 'financing' | 'cash';
  onStartOver: () => void;
  onBookAudit: () => void;
}

const SCOPE_LABELS: Record<EstimatorInput['scope'], string> = {
  solar_battery: 'Solar + Battery System',
  roof_only: 'Full Roof Replacement',
  bundle: 'Roof + Solar Bundle (Save 15%)',
};

const HOME_TYPE_LABELS: Record<EstimatorInput['homeType'], string> = {
  single_family: 'Single-Family Detached',
  townhome_hoa: 'Townhome / HOA',
  commercial: 'Commercial Property',
};

const ROOF_STYLE_LABELS: Record<EstimatorInput['roofStyle'], string> = {
  tile: 'Concrete / Spanish Tile',
  shingle: 'Architectural Shingle',
  flat: 'Flat / Low-Slope Roof',
};

export function PrintableProposalReport({
  quoteId,
  contact,
  input,
  estimate,
  paymentMode,
  onStartOver,
  onBookAudit,
}: PrintableProposalReportProps) {
  const reportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDownloadSummary = () => {
    const lines = [
      'SUNLIFE SOLAR AND ROOFING — PERSONALIZED ESTIMATE SUMMARY',
      '=========================================================',
      `Reference ID: ${quoteId}`,
      `Date: ${reportDate}`,
      `Office: ${BUSINESS_INFO.address}`,
      `Direct Phone: ${BUSINESS_INFO.phoneIntl}`,
      '',
      'HOMEOWNER & PROPERTY',
      `Name: ${contact.fullName}`,
      `Address: ${contact.streetAddress}, ${contact.zipCode} (${estimate.cityHint})`,
      `Email: ${contact.email}`,
      `Phone: ${contact.phone}`,
      `Home Type: ${HOME_TYPE_LABELS[input.homeType]}`,
      `Roof Style: ${ROOF_STYLE_LABELS[input.roofStyle]}`,
      `Home Area: ${input.homeSqFt.toLocaleString('en-US')} sq. ft.`,
      '',
      'RECOMMENDED SYSTEM',
      `Project Scope: ${SCOPE_LABELS[input.scope]}`,
      `Utility Territory: ${estimate.utilityLabel}`,
      input.scope !== 'roof_only'
        ? `Estimated Solar Size: ${estimate.estimatedSystemKw} kW (${estimate.estimatedPanelCount} × 415W all-black panels)`
        : 'Roof Area Estimate: ~' + estimate.roofSqFtEstimate.toLocaleString('en-US') + ' sq. ft.',
      `Battery Storage: ${estimate.batteryKwh > 0 ? `${estimate.batteryKwh} kWh LFP Backup` : 'Not included'}`,
      `Annual Bill Offset: ~${estimate.annualOffsetPercent}%`,
      '',
      'INVESTMENT & SAVINGS (USD)',
      `Gross Project Investment: ${formatCurrency(estimate.grossInvestment)}`,
      estimate.bundleDiscount > 0
        ? `15% Roof + Solar Bundle Discount: -${formatCurrency(estimate.bundleDiscount)}`
        : null,
      estimate.federalTaxCredit > 0
        ? `30% Federal ITC Tax Credit: -${formatCurrency(estimate.federalTaxCredit)}`
        : null,
      `Estimated Net Investment: ${formatCurrency(estimate.netInvestment)}`,
      `Estimated $0-Down Monthly Payment: ${formatCurrency(estimate.estimatedMonthlyPayment)}/mo`,
      `Current Monthly Utility Bill: ${formatCurrency(input.monthlyBill)}/mo`,
      `Estimated New Utility Bill: ~${formatCurrency(estimate.newEstimatedUtilityBill)}/mo`,
      `Projected 25-Year California Utility Savings: ${formatCurrency(estimate.estimated25YrSavings)}`,
      '',
      'Note: Preliminary planning estimate based on typical Orange County solar production.',
      'Final exact quote delivered after your free drone roof audit.',
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sunlife-Solar-Roof-Estimate-${contact.zipCode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Confirmation Header Bar (hidden on print) */}
      <div className="no-print flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#10B981]" />
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Your personalized Orange County report is ready
            </h3>
            <p className="mt-0.5 text-sm text-slate-300">
              Saved under reference <span className="font-mono text-[#10B981]">{quoteId}</span>. Call{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-mono font-semibold text-[#F59E0B] underline-offset-4 hover:underline"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{' '}
              for immediate review with an Irvine specialist.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#F59E0B] px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#D97706]"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/15"
          >
            <Download className="h-4 w-4" />
            Download Estimate Summary
          </button>
        </div>
      </div>

      {/* Branded Printable Report Sheet */}
      <article className="print-report rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-10">
        {/* Report Letterhead */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1120] text-[#F59E0B]">
                <Sun className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {BUSINESS_INFO.rating} ★ ({BUSINESS_INFO.reviewCount} Verified Google Reviews) · {BUSINESS_INFO.address}
                </p>
              </div>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="font-mono text-xs font-medium text-slate-500">Preliminary Proposal Report</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">{reportDate}</p>
            <p className="mt-0.5 font-mono text-xs text-slate-500">Ref: {quoteId}</p>
          </div>
        </div>

        {/* Property & Contact Strip */}
        <div className="grid gap-6 border-b border-slate-200 py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Prepared For</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{contact.fullName}</p>
            <p className="text-xs text-slate-600">{contact.phone}</p>
            <p className="text-xs text-slate-600 truncate">{contact.email}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Property Location</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{contact.streetAddress}</p>
            <p className="text-xs text-slate-600">
              {estimate.cityHint} · {contact.zipCode}
            </p>
            <p className="text-xs text-slate-500">Utility: {estimate.utilityLabel}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Home Specifications</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{HOME_TYPE_LABELS[input.homeType]}</p>
            <p className="text-xs text-slate-600">{ROOF_STYLE_LABELS[input.roofStyle]}</p>
            <p className="text-xs text-slate-500 tabular-nums">
              {input.homeSqFt.toLocaleString('en-US')} sq. ft. living area
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Selected Scope</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{SCOPE_LABELS[input.scope]}</p>
            {input.scope !== 'roof_only' && (
              <p className="font-mono text-xs text-slate-600">
                {estimate.estimatedSystemKw} kW · {estimate.estimatedPanelCount} panels
              </p>
            )}
            <p className="font-mono text-xs text-[#059669]">
              {estimate.batteryKwh > 0 ? `${estimate.batteryKwh} kWh Backup Battery` : 'Solar / Roof Scope'}
            </p>
          </div>
        </div>

        {/* Key KPI Row */}
        <div className="grid gap-4 border-b border-slate-200 py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Net Investment (After Credit)</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
              {formatCurrency(estimate.netInvestment)}
            </p>
          </div>
          <div className="rounded-xl border border-[#10B981]/25 bg-[#10B981]/5 p-4">
            <p className="text-xs font-medium text-[#047857]">30% Federal ITC Credit</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#059669]">
              {estimate.federalTaxCredit > 0 ? `-${formatCurrency(estimate.federalTaxCredit)}` : '$0'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              {paymentMode === 'financing' ? '$0-Down Monthly Payment' : 'Est. Year-1 Bill Reduction'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
              {paymentMode === 'financing'
                ? `${formatCurrency(estimate.estimatedMonthlyPayment)}/mo`
                : `${formatCurrency(estimate.estimatedAnnualSavings)}/yr`}
            </p>
          </div>
          <div className="rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-4">
            <p className="text-xs font-medium text-amber-900">25-Year Utility Savings</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
              {formatCurrency(estimate.estimated25YrSavings)}
            </p>
          </div>
        </div>

        {/* Itemized Breakdown & Utility Comparison */}
        <div className="grid gap-8 py-6 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">Itemized Investment Breakdown</h3>
            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              {estimate.solarCost > 0 && (
                <div className="flex justify-between py-2.5">
                  <dt className="text-slate-600">
                    Solar Array ({estimate.estimatedSystemKw} kW · {estimate.estimatedPanelCount} panels)
                  </dt>
                  <dd className="font-mono font-semibold text-slate-900">{formatCurrency(estimate.solarCost)}</dd>
                </div>
              )}
              {estimate.batteryCost > 0 && (
                <div className="flex justify-between py-2.5">
                  <dt className="text-slate-600">NEM 3.0 Battery Storage ({estimate.batteryKwh} kWh LFP)</dt>
                  <dd className="font-mono font-semibold text-slate-900">{formatCurrency(estimate.batteryCost)}</dd>
                </div>
              )}
              {estimate.roofCost > 0 && (
                <div className="flex justify-between py-2.5">
                  <dt className="text-slate-600">
                    Title 24 Cool-Roof Replacement (~{estimate.roofSqFtEstimate.toLocaleString('en-US')} sq. ft.)
                  </dt>
                  <dd className="font-mono font-semibold text-slate-900">{formatCurrency(estimate.roofCost)}</dd>
                </div>
              )}
              <div className="flex justify-between py-2.5">
                <dt className="font-medium text-slate-700">Gross Project Investment</dt>
                <dd className="font-mono font-semibold text-slate-900">{formatCurrency(estimate.grossInvestment)}</dd>
              </div>
              {estimate.bundleDiscount > 0 && (
                <div className="flex justify-between py-2.5 text-[#059669]">
                  <dt>15% Combined Roof + Solar Bundle Discount</dt>
                  <dd className="font-mono font-semibold">-{formatCurrency(estimate.bundleDiscount)}</dd>
                </div>
              )}
              {estimate.federalTaxCredit > 0 && (
                <div className="flex justify-between py-2.5 text-[#059669]">
                  <dt>30% Federal ITC Solar Tax Credit</dt>
                  <dd className="font-mono font-semibold">-{formatCurrency(estimate.federalTaxCredit)}</dd>
                </div>
              )}
              <div className="flex justify-between py-3 text-base font-bold text-slate-900">
                <dt>Estimated Net Investment</dt>
                <dd className="font-mono">{formatCurrency(estimate.netInvestment)}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-slate-900">Monthly Utility Impact</h3>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>Current Monthly {estimate.utilityLabel} Bill</span>
                  <span className="font-mono text-slate-900">{formatCurrency(input.monthlyBill)}/mo</span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-full rounded-full bg-slate-400" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>Estimated New Utility Bill (~{estimate.annualOffsetPercent}% offset)</span>
                  <span className="font-mono text-[#059669]">
                    {formatCurrency(estimate.newEstimatedUtilityBill)}/mo
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#10B981]"
                    style={{ width: `${Math.max(6, Math.round((estimate.newEstimatedUtilityBill / Math.max(1, input.monthlyBill)) * 100))}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                <p className="flex items-center gap-1.5 font-semibold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  Included in Every Sunlife Irvine Proposal
                </p>
                <p className="mt-1.5">
                  Complimentary drone roof inspection, 25-year panel &amp; workmanship warranty, Title 24 cool-roof
                  certification, Class-A wildfire compliance, City of Irvine permitting, and HOA submittal package.
                </p>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-500">
                Disclaimer: Estimates assume typical Orange County solar irradiance (1,680 kWh/kW/yr), 4.5% annual
                utility rate escalation, and 6.49% APR 20-year financing for illustration. Consult your tax advisor on
                Federal ITC eligibility. Exact pricing is confirmed after your free on-site drone roof audit.
              </p>
            </div>
          </div>
        </div>

        {/* Report Actions (hidden on print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBookAudit}
              className="whitespace-nowrap rounded-lg bg-[#0B1120] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Book Free Drone Audit
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-[#F59E0B]" />
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={onStartOver}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Recalculate Estimate
          </button>
        </div>
      </article>
    </div>
  );
}
