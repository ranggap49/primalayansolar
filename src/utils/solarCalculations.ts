import { CalculatorConfig, SystemType, WeatherCondition } from '../types/solar';

export interface SolarSimulationInput {
  hour: number; // 6 to 20
  weather: WeatherCondition;
  systemType: SystemType;
  installedKwp: number;
  plnTariffPerKwh: number;
  language?: 'id' | 'en';
}

export interface SolarSimulationTelemetry {
  sunAltitudeDeg: number; // 0 to 90
  irradiancePercent: number; // 0 to 100
  pvGenerationKw: number;
  homeLoadKw: number;
  batteryFlowKw: number; // positive = charging, negative = discharging
  batterySocPercent: number; // 20 to 98
  gridFlowKw: number; // positive = exporting/saving, negative = importing from PLN
  instantSavingsPerHourIdr: number;
  flowStateLabel: string;
}

/**
 * Pure calculation for real-time solar animation telemetry based on time of day, weather, and system type.
 */
export function calculateSimulationTelemetry(input: SolarSimulationInput): SolarSimulationTelemetry {
  const { hour, weather, systemType, installedKwp, plnTariffPerKwh, language = 'id' } = input;
  const isEn = language === 'en';
  const clampedHour = Math.max(0, Math.min(24, hour));

  // Sun is up between 06:00 and 18:00, peaking at 12:00
  let sunAltitudeDeg = 0;
  let baseIrradiance = 0;

  if (clampedHour >= 6 && clampedHour <= 18 && weather !== 'malam') {
    const normalizedDayProgress = (clampedHour - 6) / 12; // 0 at 06:00, 0.5 at 12:00, 1.0 at 18:00
    sunAltitudeDeg = Math.round(Math.sin(normalizedDayProgress * Math.PI) * 90);
    baseIrradiance = Math.sin(normalizedDayProgress * Math.PI);
  }

  let weatherMultiplier = 1.0;
  if (weather === 'berawan') {
    weatherMultiplier = 0.42;
  } else if (weather === 'malam' || clampedHour < 6 || clampedHour > 18) {
    weatherMultiplier = 0;
    sunAltitudeDeg = 0;
  }

  const irradiancePercent = Math.round(baseIrradiance * weatherMultiplier * 100);
  const pvGenerationKw = Number(((installedKwp * irradiancePercent) / 100 * 0.88).toFixed(2));

  // Typical residential/office load profile
  const homeLoadKw = Number(
    (clampedHour >= 9 && clampedHour <= 16 ? installedKwp * 0.52 : installedKwp * 0.35).toFixed(2)
  );

  let batteryFlowKw = 0;
  let batterySocPercent = 0;
  let gridFlowKw = 0;
  let flowStateLabel = '';

  if (systemType === 'on-grid') {
    batterySocPercent = 0;
    batteryFlowKw = 0;
    gridFlowKw = Number((pvGenerationKw - homeLoadKw).toFixed(2));
    if (pvGenerationKw > homeLoadKw) {
      flowStateLabel = isEn
        ? 'Solar Array supplies 100% of building load + surplus energy cuts your PLN utility bill'
        : 'Panel Surya menyuplai 100% beban gedung + surplus daya mengurangi tagihan PLN';
    } else if (pvGenerationKw > 0) {
      flowStateLabel = isEn
        ? 'Solar Array powers most daytime loads while PLN grid supplements the remainder'
        : 'Panel Surya menyuplai sebagian besar beban + PLN melengkapi sisanya';
    } else {
      flowStateLabel = isEn
        ? 'Nighttime: Electricity is automatically supplied from the PLN utility grid'
        : 'Malam Hari: Suplai listrik otomatis diambil dari jaringan PLN';
    }
  } else if (systemType === 'hybrid') {
    const netSolar = pvGenerationKw - homeLoadKw;
    if (netSolar > 0) {
      batteryFlowKw = Number((netSolar * 0.75).toFixed(2)); // Charging battery
      gridFlowKw = Number((netSolar * 0.25).toFixed(2));
      batterySocPercent = Math.min(98, Math.round(45 + (clampedHour - 6) * 5));
      flowStateLabel = isEn
        ? 'Solar Array powers daytime loads directly & charges Lithium LiFePO4 Battery'
        : 'Panel Surya menyuplai beban langsung & mengisi Baterai Lithium LiFePO4';
    } else if (pvGenerationKw > 0) {
      batteryFlowKw = Number(netSolar.toFixed(2)); // Discharging slightly
      gridFlowKw = 0;
      batterySocPercent = 78;
      flowStateLabel = isEn
        ? 'Solar Array + Hybrid Battery power the building together without drawing from PLN'
        : 'Panel Surya + Baterai Hybrid bersinergi menyuplai beban tanpa sedot PLN';
    } else {
      batteryFlowKw = Number((-homeLoadKw * 0.85).toFixed(2)); // Discharging at night
      gridFlowKw = Number((-homeLoadKw * 0.15).toFixed(2));
      batterySocPercent = 64;
      flowStateLabel = isEn
        ? 'Nighttime: Hybrid Battery powers your building autonomously (Blackout-Free)'
        : 'Malam Hari: Baterai Hybrid menyuplai beban rumah secara mandiri (Bebas Padam)';
    }
  } else {
    // off-grid
    const netSolar = pvGenerationKw - homeLoadKw;
    batteryFlowKw = Number(netSolar.toFixed(2));
    gridFlowKw = 0;
    batterySocPercent = pvGenerationKw > 0 ? 92 : 70;
    flowStateLabel =
      pvGenerationKw > 0
        ? isEn
          ? '100% Standalone (Off-Grid): Solar Array supplies loads & stores reserve energy in Battery Bank'
          : '100% Mandiri (Off-Grid): Panel Surya menyuplai beban & menyimpan cadangan ke Bank Baterai'
        : isEn
        ? '100% Standalone (Off-Grid): Industrial Battery Bank supplies 24/7 power with zero utility grid'
        : '100% Mandiri (Off-Grid): Bank Baterai Industrial menyuplai listrik malam hari tanpa PLN';
  }

  const effectiveSavedKw =
    pvGenerationKw > 0
      ? pvGenerationKw
      : systemType !== 'on-grid' && batteryFlowKw < 0
      ? Math.abs(batteryFlowKw)
      : 0;

  const instantSavingsPerHourIdr = Math.round(effectiveSavedKw * plnTariffPerKwh);

  return {
    sunAltitudeDeg,
    irradiancePercent,
    pvGenerationKw,
    homeLoadKw,
    batteryFlowKw,
    batterySocPercent,
    gridFlowKw,
    instantSavingsPerHourIdr,
    flowStateLabel
  };
}

export interface RoiCalculationInput {
  monthlyBillIdr: number;
  plnPowerVa: number;
  systemType: SystemType;
  peakSunHours: number;
  targetOffsetPercent?: number; // default 0.75 (75% bill reduction target)
  config: CalculatorConfig;
}

export interface RoiCalculationResult {
  monthlyKwhUsage: number;
  recommendedKwp: number;
  panelCount: number;
  requiredRoofAreaSqm: number;
  monthlyProductionKwh: number;
  monthlySavingsIdr: number;
  annualSavingsIdr: number;
  savings25YearsIdr: number;
  estimatedInvestmentIdr: number;
  paybackPeriodYears: number;
  co2ReductionTonPerYear: number;
  equivalentTreesPlanted: number;
  billReductionPercent: number;
}

/**
 * Pure engineering calculation for PLTS Atap sizing, ROI, payback period, and environmental impact.
 */
export function calculateSolarRoi(input: RoiCalculationInput): RoiCalculationResult {
  const {
    monthlyBillIdr,
    systemType,
    peakSunHours,
    targetOffsetPercent = 0.75,
    config
  } = input;

  const safeBill = Math.max(500000, monthlyBillIdr);
  const safeTariff = Math.max(1000, config.plnTariffPerKwh);
  const safePsh = Math.max(3.5, Math.min(6.0, peakSunHours));

  const monthlyKwhUsage = Math.round(safeBill / safeTariff);
  const dailyTargetKwh = (monthlyKwhUsage * targetOffsetPercent) / 30;

  // Required kWp = dailyTargetKwh / (PSH * efficiencyRatio)
  const rawKwp = dailyTargetKwh / (safePsh * config.systemEfficiencyRatio);

  // Calculate exact number of panels (minimum 4 panels)
  const panelKw = config.panelWattPeak / 1000;
  const panelCount = Math.max(4, Math.ceil(rawKwp / panelKw));
  const recommendedKwp = Number((panelCount * panelKw).toFixed(2));
  const requiredRoofAreaSqm = Math.ceil(panelCount * config.panelAreaSqm);

  // Monthly energy generated (kWh)
  const systemMultiplier = systemType === 'hybrid' ? 1.08 : systemType === 'off-grid' ? 1.0 : 0.96;
  const monthlyProductionKwh = Math.round(
    recommendedKwp * safePsh * 30 * config.systemEfficiencyRatio * systemMultiplier
  );

  const rawMonthlySavings = Math.round(monthlyProductionKwh * safeTariff);
  const maxSavingsCap = systemType === 'on-grid' ? 0.72 : 0.92;
  const monthlySavingsIdr = Math.min(Math.round(safeBill * maxSavingsCap), rawMonthlySavings);
  const annualSavingsIdr = monthlySavingsIdr * 12;

  // 25-year savings accounting for conservative 3% annual electricity tariff inflation vs 0.4% panel degradation
  const savings25YearsIdr = Math.round(annualSavingsIdr * 25 * 1.18);

  const unitPricePerKwp =
    systemType === 'hybrid'
      ? config.pricePerKwpHybrid
      : systemType === 'off-grid'
      ? config.pricePerKwpOffGrid
      : config.pricePerKwpOnGrid;

  const estimatedInvestmentIdr = Math.round(recommendedKwp * unitPricePerKwp);
  const paybackPeriodYears = Number((estimatedInvestmentIdr / Math.max(1, annualSavingsIdr)).toFixed(1));

  const annualProductionKwh = monthlyProductionKwh * 12;
  const co2ReductionTonPerYear = Number(
    ((annualProductionKwh * config.co2KgPerKwh) / 1000).toFixed(1)
  );
  const equivalentTreesPlanted = Math.round(co2ReductionTonPerYear * config.treesPerTonCo2);
  const billReductionPercent = Math.min(95, Math.round((monthlySavingsIdr / safeBill) * 100));

  return {
    monthlyKwhUsage,
    recommendedKwp,
    panelCount,
    requiredRoofAreaSqm,
    monthlyProductionKwh,
    monthlySavingsIdr,
    annualSavingsIdr,
    savings25YearsIdr,
    estimatedInvestmentIdr,
    paybackPeriodYears,
    co2ReductionTonPerYear,
    equivalentTreesPlanted,
    billReductionPercent
  };
}

export function formatRupiah(amount: number, language: 'id' | 'en' = 'id'): string {
  if (language === 'en') {
    return `IDR ${new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 0
    }).format(amount)}`;
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}
