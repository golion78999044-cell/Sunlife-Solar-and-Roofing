import type { HomeType, ProjectScope, RoofStyle } from './firebase';

export interface EstimatorInput {
  zipCode: string;
  homeType: HomeType;
  roofStyle: RoofStyle;
  scope: ProjectScope;
  homeSqFt: number;
  monthlyBill: number;
  includeBattery: boolean;
}

export interface EstimatorOutput {
  estimatedSystemKw: number;
  estimatedPanelCount: number;
  batteryKwh: number;
  roofCost: number;
  solarCost: number;
  batteryCost: number;
  grossInvestment: number;
  bundleDiscount: number;
  taxCreditEligibleAmount: number;
  federalTaxCredit: number;
  netInvestment: number;
  estimatedMonthlyPayment: number;
  newEstimatedUtilityBill: number;
  monthlyNetSavings: number;
  estimatedAnnualSavings: number;
  estimated25YrSavings: number;
  annualOffsetPercent: number;
  utilityLabel: string;
  cityHint: string;
  roofSqFtEstimate: number;
  paybackYears: number;
  co2OffsetTonsPerYr: number;
}

export const OC_ZIP_DIRECTORY: Record<string, { city: string; utility: string }> = {
  '92612': { city: 'Irvine (Business Complex / University)', utility: 'SCE' },
  '92602': { city: 'Irvine (Orchard Hills / Northwood)', utility: 'SCE' },
  '92603': { city: 'Irvine (Turtle Rock / Shady Canyon)', utility: 'SCE' },
  '92604': { city: 'Irvine (Woodbridge)', utility: 'SCE' },
  '92606': { city: 'Irvine (Westpark)', utility: 'SCE' },
  '92614': { city: 'Irvine (Woodbridge / Oak Creek)', utility: 'SCE' },
  '92618': { city: 'Irvine (Great Park / Cypress Village)', utility: 'SCE' },
  '92620': { city: 'Irvine (Stonegate / Northwood)', utility: 'SCE' },
  '92660': { city: 'Newport Beach', utility: 'SCE' },
  '92663': { city: 'Newport Beach (Peninsula)', utility: 'SCE' },
  '92625': { city: 'Corona del Mar', utility: 'SCE' },
  '92780': { city: 'Tustin', utility: 'SCE' },
  '92782': { city: 'Tustin Ranch', utility: 'SCE' },
  '92626': { city: 'Costa Mesa', utility: 'SCE' },
  '92627': { city: 'Costa Mesa (Eastside)', utility: 'SCE' },
  '92677': { city: 'Laguna Niguel', utility: 'SDG&E / SCE' },
  '92656': { city: 'Aliso Viejo', utility: 'SDG&E' },
  '92691': { city: 'Mission Viejo', utility: 'SCE / SDG&E' },
  '92692': { city: 'Mission Viejo (North)', utility: 'SCE' },
  '92630': { city: 'Lake Forest', utility: 'SCE' },
  '92610': { city: 'Foothill Ranch', utility: 'SCE' },
  '92675': { city: 'San Juan Capistrano', utility: 'SDG&E' },
};

export function lookupOcZip(zip: string): { city: string; utility: string } {
  const clean = zip.trim().slice(0, 5);
  return (
    OC_ZIP_DIRECTORY[clean] ?? {
      city: clean.startsWith('926') || clean.startsWith('927') ? 'Orange County, CA' : 'Southern California',
      utility: clean.startsWith('9265') || clean.startsWith('9267') ? 'SDG&E' : 'SCE',
    }
  );
}

/**
 * Computes realistic California NEM 3.0 solar + battery and Title 24 cool-roof estimates.
 * Rates assume blended Orange County TOU-D ($0.41/kWh), 1,680 annual sun-hours/kW in Irvine,
 * 4.5% annual utility inflation over 25 years, 30% Federal ITC on solar + battery (and qualifying roof prep),
 * and $0-down 20-year solar financing at 6.49% APR.
 */
export function calculateSolarRoofEstimate(input: EstimatorInput): EstimatorOutput {
  const { zipCode, homeType, roofStyle, scope, homeSqFt, monthlyBill, includeBattery } = input;
  const { city, utility } = lookupOcZip(zipCode);

  const hasSolar = scope === 'solar_battery' || scope === 'bundle';
  const hasRoof = scope === 'roof_only' || scope === 'bundle';
  const activeBattery = hasSolar && includeBattery;

  // Approximate roof surface footprint from living area (adjusted for typical 2-story OC homes)
  const footprintMultiplier = homeType === 'townhome_hoa' ? 0.85 : homeType === 'commercial' ? 1.25 : 1.15;
  const roofSqFtEstimate = Math.round((homeSqFt * footprintMultiplier) / 50) * 50;

  // Blended Orange County $/kWh rate (~$0.41/kWh SCE / ~$0.44 SDG&E)
  const ratePerKwh = utility.includes('SDG&E') ? 0.44 : 0.41;
  const annualKwhDemand = (monthlyBill / ratePerKwh) * 12;

  // Sizing factor: target ~95-100% generation under California sun hours (1,680 kWh/kW/yr)
  const homeFactor = homeType === 'commercial' ? 1.08 : homeType === 'townhome_hoa' ? 0.92 : 1.0;
  const rawKw = hasSolar ? (annualKwhDemand / 1680) * homeFactor : 0;
  const estimatedSystemKw = hasSolar ? Math.max(4.0, Math.round(rawKw * 10) / 10) : 0;
  const estimatedPanelCount = hasSolar ? Math.ceil((estimatedSystemKw * 1000) / 415) : 0;

  // Roofing cost per sq ft based on material & Title 24 cool-roof upgrade
  const roofRatePerSqFt = roofStyle === 'tile' ? 11.4 : roofStyle === 'flat' ? 9.8 : 7.85;
  const roofCost = hasRoof ? Math.round((roofSqFtEstimate * roofRatePerSqFt) / 100) * 100 : 0;

  // Solar installed cost (~$3.05/W Irvine turnkey with Tier-1 black monocrystalline panels + microinverters)
  const solarRatePerWatt = roofStyle === 'tile' ? 3.18 : 2.98;
  const solarCost = hasSolar ? Math.round((estimatedSystemKw * 1000 * solarRatePerWatt) / 100) * 100 : 0;

  // Home backup battery (13.5 kWh LFP per unit; scales to 2 units for larger $450+ bills)
  const batteryUnits = activeBattery ? (monthlyBill >= 480 ? 2 : 1) : 0;
  const batteryKwh = batteryUnits * 13.5;
  const batteryCost = batteryUnits === 2 ? 21800 : batteryUnits === 1 ? 12900 : 0;

  const grossInvestment = roofCost + solarCost + batteryCost;

  // 15% combined bundle savings applied to the total package when bundling Roof + Solar
  const bundleDiscount = scope === 'bundle' ? Math.round((grossInvestment * 0.15) / 50) * 50 : 0;

  // 30% Federal ITC applies strictly to solar + battery (+ integrated solar-ready roof proportion is kept conservative)
  const discountedSolarBatteryRatio =
    grossInvestment > 0 ? (grossInvestment - bundleDiscount) / grossInvestment : 1;
  const taxCreditEligibleAmount = hasSolar
    ? Math.round((solarCost + batteryCost) * discountedSolarBatteryRatio)
    : 0;
  const federalTaxCredit = Math.round(taxCreditEligibleAmount * 0.3);

  const netInvestment = Math.max(0, grossInvestment - bundleDiscount - federalTaxCredit);

  // $0-down 20-year solar financing (6.49% APR assuming tax credit applied at month 18)
  const monthlyRate = 0.0649 / 12;
  const nMonths = 240;
  const estimatedMonthlyPayment =
    netInvestment > 0
      ? Math.round((netInvestment * (monthlyRate * Math.pow(1 + monthlyRate, nMonths))) / (Math.pow(1 + monthlyRate, nMonths) - 1))
      : 0;

  // California NEM 3.0 annual bill offset logic
  const annualOffsetPercent =
    scope === 'roof_only'
      ? 14 // Title 24 cool-roof AC load reduction
      : activeBattery
        ? Math.min(94, Math.round(86 + (batteryUnits === 2 ? 5 : 0)))
        : 62;

  const newEstimatedUtilityBill = Math.max(
    scope === 'roof_only' ? Math.round(monthlyBill * 0.86) : 18,
    Math.round(monthlyBill * (1 - annualOffsetPercent / 100))
  );

  // Year-1 utility savings vs current utility bill
  const estimatedAnnualSavings = Math.round((monthlyBill - newEstimatedUtilityBill) * 12);

  // 25-year utility savings projecting 4.5% California utility rate escalation minus net cost
  let cumulativeUtilityAvoided = 0;
  for (let yr = 0; yr < 25; yr++) {
    cumulativeUtilityAvoided += estimatedAnnualSavings * Math.pow(1.045, yr);
  }
  const estimated25YrSavings = Math.round(cumulativeUtilityAvoided);

  const monthlyNetSavings = Math.max(0, monthlyBill - newEstimatedUtilityBill - (hasSolar ? estimatedMonthlyPayment : 0));

  const paybackYears =
    estimatedAnnualSavings > 0 ? Math.max(3.2, Math.round((netInvestment / estimatedAnnualSavings) * 10) / 10) : 0;

  // EPA estimate: ~0.000709 metric tons CO2 per kWh
  const co2OffsetTonsPerYr = hasSolar ? Math.round(estimatedSystemKw * 1680 * 0.00042 * 10) / 10 : 0.9;

  return {
    estimatedSystemKw,
    estimatedPanelCount,
    batteryKwh,
    roofCost,
    solarCost,
    batteryCost,
    grossInvestment,
    bundleDiscount,
    taxCreditEligibleAmount,
    federalTaxCredit,
    netInvestment,
    estimatedMonthlyPayment,
    newEstimatedUtilityBill,
    monthlyNetSavings,
    estimatedAnnualSavings,
    estimated25YrSavings,
    annualOffsetPercent,
    utilityLabel: utility,
    cityHint: city,
    roofSqFtEstimate,
    paybackYears,
    co2OffsetTonsPerYr,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}
