import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSimulationTelemetry, calculateSolarRoi } from './solarCalculations';
import { INITIAL_CMS_STATE } from '../data/initialData';
import { generateMySqlSchemaAndSeed, generatePhpProjectFiles } from './phpSqlGenerator';

test('calculateSimulationTelemetry generates peak solar power at 12:00 noon on clear day', () => {
  const noonClear = calculateSimulationTelemetry({
    hour: 12,
    weather: 'cerah',
    systemType: 'hybrid',
    installedKwp: 10,
    plnTariffPerKwh: 1699.53
  });

  assert.equal(noonClear.sunAltitudeDeg, 90);
  assert.equal(noonClear.irradiancePercent, 100);
  assert.ok(noonClear.pvGenerationKw > 8.0, 'Expected PV generation > 8 kW at noon for 10 kWp');
  assert.ok(noonClear.batteryFlowKw > 0, 'Expected hybrid battery to be charging at noon');
  assert.ok(noonClear.instantSavingsPerHourIdr > 10000);
});

test('calculateSimulationTelemetry returns zero PV generation at night and discharges hybrid battery', () => {
  const nightHybrid = calculateSimulationTelemetry({
    hour: 20,
    weather: 'malam',
    systemType: 'hybrid',
    installedKwp: 10,
    plnTariffPerKwh: 1699.53
  });

  assert.equal(nightHybrid.pvGenerationKw, 0);
  assert.equal(nightHybrid.irradiancePercent, 0);
  assert.ok(nightHybrid.batteryFlowKw < 0, 'Expected hybrid battery to discharge at night');
});

test('calculateSolarRoi computes realistic kWp, panel count, payback period, and savings', () => {
  const result = calculateSolarRoi({
    monthlyBillIdr: 5000000,
    plnPowerVa: 5500,
    systemType: 'on-grid',
    peakSunHours: 4.5,
    config: INITIAL_CMS_STATE.calculatorConfig
  });

  assert.ok(result.recommendedKwp >= 10 && result.recommendedKwp <= 25);
  assert.ok(result.panelCount >= 18);
  assert.ok(result.monthlySavingsIdr > 2500000);
  assert.ok(result.paybackPeriodYears >= 3.0 && result.paybackPeriodYears <= 7.5);
  assert.ok(result.co2ReductionTonPerYear > 10);
});

test('generateMySqlSchemaAndSeed and generatePhpProjectFiles include live CMS state entities', () => {
  const sql = generateMySqlSchemaAndSeed(INITIAL_CMS_STATE);
  assert.ok(sql.includes('CREATE TABLE `site_settings`'));
  assert.ok(sql.includes('PT. Primalayan Citra Mandiri'));
  assert.ok(sql.includes('CREATE TABLE `field_activities`'));
  assert.ok(sql.includes('CREATE TABLE `solar_videos`'));
  assert.ok(sql.includes('CREATE TABLE `solar_brochures`'));
  assert.ok(sql.includes('CREATE TABLE `customer_leads`'));

  const files = generatePhpProjectFiles(INITIAL_CMS_STATE);
  assert.equal(files.length, 6);
  assert.equal(files[0].filename, 'database/primasolar_db.sql');
});

