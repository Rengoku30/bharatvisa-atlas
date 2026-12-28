import { describe, expect, it } from 'vitest';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import {
  COUNTRIES,
  DEEP_DIVE_COUNTRIES,
  getCountriesForProfession,
  resolveCountryFromGeoFeature,
  searchCountries,
} from '../index';
import { computeBackwardsTimeline, formatInr } from '../../utils/formatters';

describe('BharatVisa Atlas Dataset Integrity', () => {
  it('contains at least 190 countries with unique ISO-3 codes and valid https official portals', () => {
    expect(COUNTRIES.length).toBeGreaterThanOrEqual(190);
    const isoSet = new Set<string>();
    for (const c of COUNTRIES) {
      expect(isoSet.has(c.iso3)).toBe(false);
      isoSet.add(c.iso3);
      expect(c.lat).toBeGreaterThanOrEqual(-90);
      expect(c.lat).toBeLessThanOrEqual(90);
      expect(c.lng).toBeGreaterThanOrEqual(-180);
      expect(c.lng).toBeLessThanOrEqual(180);
      expect(c.portals.length).toBeGreaterThanOrEqual(2);
      expect(c.portals[0].tier).toBe('official');
      expect(c.portals[0].url.startsWith('https://')).toBe(true);
    }
  });

  it('provides 30 deep-dive dossiers with complete student and 3+ job profession tracks', () => {
    expect(DEEP_DIVE_COUNTRIES.length).toBe(30);
    for (const c of DEEP_DIVE_COUNTRIES) {
      expect(c.deepDive).toBeDefined();
      expect(c.deepDive!.student.stages.length).toBeGreaterThanOrEqual(1);
      expect(c.deepDive!.student.checklist.length).toBeGreaterThanOrEqual(2);
      expect(c.deepDive!.jobs.length).toBeGreaterThanOrEqual(3);
      for (const job of c.deepDive!.jobs) {
        expect(job.visaSubclasses.length).toBeGreaterThanOrEqual(1);
        expect(job.totalMonths[1]).toBeGreaterThanOrEqual(job.totalMonths[0]);
      }
    }
  });

  it('resolves major world-atlas 110m features cleanly (including France, Norway, USA, UK, Germany, India)', () => {
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    const fc = feature(topo, topo.objects.countries);
    const resolvedIso3s = new Set<string>();

    for (const feat of fc.features) {
      const match = resolveCountryFromGeoFeature(
        feat as unknown as { id?: string | number; properties?: { name?: string } }
      );
      if (match) resolvedIso3s.add(match.iso3);
    }

    for (const mustHave of ['IND', 'USA', 'CAN', 'GBR', 'DEU', 'FRA', 'NOR', 'AUS', 'JPN', 'ARE']) {
      expect(resolvedIso3s.has(mustHave)).toBe(true);
    }
  });

  it('finds profession corridors and search queries accurately', () => {
    const doctorCountries = getCountriesForProfession('doctor');
    expect(doctorCountries.map((c) => c.iso3)).toEqual(
      expect.arrayContaining(['GBR', 'USA', 'DEU', 'AUS', 'ARE', 'IRL'])
    );
    expect(searchCountries('PLAB').some((c) => c.iso3 === 'GBR')).toBe(true);
    expect(searchCountries('H-1B').some((c) => c.iso3 === 'USA')).toBe(true);
  });

  it('computes INR formatting and backwards timeline dates accurately', () => {
    expect(formatInr(15600)).toBe('₹15,600');
    expect(formatInr(1450000)).toBe('₹14.50 L');
    expect(formatInr(10500000)).toBe('₹1.05 Cr');

    const stages = computeBackwardsTimeline('2027-09', [
      { phase: 'Exams', durationWeeks: [12, 16], description: '', deliverables: [] },
      { phase: 'Visa', durationWeeks: [8, 8], description: '', deliverables: [] },
    ]);
    expect(stages).toHaveLength(2);
    expect(stages[1].endLabel).toBe('Sep 2027');
  });
});
