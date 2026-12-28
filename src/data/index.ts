import type { CountryVisaProfile, ProfessionId, SmartPresetId, VisaEase } from '../types/visa';
import { COUNTRIES_BASE } from './countriesBase';
import { NORTH_AMERICA_DEEP_DIVE } from './deepDive/northAmerica';
import { EUROPE_DEEP_DIVE } from './deepDive/europe';
import { ASIA_PACIFIC_DEEP_DIVE } from './deepDive/asiaPacific';
import { MIDDLE_EAST_AND_CORRIDORS_DEEP_DIVE } from './deepDive/middleEastAndCorridors';

const ALL_DEEP_DIVES = {
  ...NORTH_AMERICA_DEEP_DIVE,
  ...EUROPE_DEEP_DIVE,
  ...ASIA_PACIFIC_DEEP_DIVE,
  ...MIDDLE_EAST_AND_CORRIDORS_DEEP_DIVE,
};

export const COUNTRIES: CountryVisaProfile[] = COUNTRIES_BASE.map((country) => ({
  ...country,
  deepDive: ALL_DEEP_DIVES[country.iso3],
}));

export const COUNTRY_BY_ISO3: Record<string, CountryVisaProfile> = Object.fromEntries(
  COUNTRIES.map((c) => [c.iso3, c])
);

export const COUNTRY_BY_NUMERIC: Record<string, CountryVisaProfile> = Object.fromEntries(
  COUNTRIES.map((c) => [c.numericCode, c])
);

export const DEEP_DIVE_COUNTRIES = COUNTRIES.filter((c) => Boolean(c.deepDive));

export const INDIA_ORIGIN = {
  lat: 28.6139,
  lng: 77.209,
  name: 'New Delhi, India',
};

/**
 * Natural Earth / world-atlas 110m numeric ID normalization
 * Handles unpadded numeric strings and occasional special names (e.g. France, Norway, Kosovo).
 */
const NAME_FALLBACK_TO_ISO3: Record<string, string> = {
  france: 'FRA',
  norway: 'NOR',
  kosovo: 'XKX',
  somaliland: 'SOM',
  'n. cyprus': 'CYP',
  'united states of america': 'USA',
  'united kingdom': 'GBR',
  'south korea': 'KOR',
  'north korea': 'PRK',
  'czechia': 'CZE',
  'czech republic': 'CZE',
  'united arab emirates': 'ARE',
  'dem. rep. congo': 'COD',
  'democratic republic of the congo': 'COD',
  'central african rep.': 'CAF',
  's. sudan': 'SSD',
  'dominican rep.': 'DOM',
  'bosnia and herz.': 'BIH',
  'eq. guinea': 'GNQ',
  'solomon is.': 'SLB',
  'w. sahara': 'MAR',
  'eswatini': 'SWZ',
  'swaziland': 'SWZ',
  'macedonia': 'MKD',
  'north macedonia': 'MKD',
  'taiwan': 'TWN',
  'palestine': 'PSE',
};

export function resolveCountryFromGeoFeature(feature: {
  id?: string | number;
  properties?: { name?: string };
}): CountryVisaProfile | undefined {
  if (feature.id !== undefined && feature.id !== null) {
    const padded = String(feature.id).padStart(3, '0');
    const byNum = COUNTRY_BY_NUMERIC[padded];
    if (byNum) return byNum;
  }
  const rawName = feature.properties?.name?.trim().toLowerCase();
  if (rawName) {
    const mappedIso3 = NAME_FALLBACK_TO_ISO3[rawName];
    if (mappedIso3 && COUNTRY_BY_ISO3[mappedIso3]) {
      return COUNTRY_BY_ISO3[mappedIso3];
    }
    return COUNTRIES.find((c) => c.name.toLowerCase() === rawName);
  }
  return undefined;
}

export function getVisaEaseCounts(): Record<VisaEase, number> {
  const counts: Record<VisaEase, number> = {
    'visa-free': 0,
    evisa: 0,
    voa: 0,
    embassy: 0,
  };
  for (const c of COUNTRIES) {
    if (c.iso3 === 'IND') continue;
    counts[c.visaEase] += 1;
  }
  return counts;
}

export function getCountriesForProfession(profession: ProfessionId): CountryVisaProfile[] {
  return DEEP_DIVE_COUNTRIES.filter((c) =>
    c.deepDive?.jobs.some((j) => j.professionId === profession)
  ).sort((a, b) => {
    const rank = { 'Very High': 3, High: 2, Moderate: 1 };
    const aDemand = a.deepDive?.jobs.find((j) => j.professionId === profession)?.demandForIndians ?? 'Moderate';
    const bDemand = b.deepDive?.jobs.find((j) => j.professionId === profession)?.demandForIndians ?? 'Moderate';
    return rank[bDemand] - rank[aDemand];
  });
}

export function matchesSmartPreset(country: CountryVisaProfile, preset: SmartPresetId): boolean {
  if (preset === 'none') return true;
  if (country.iso3 === 'IND') return false;
  switch (preset) {
    case 'visa-free-trips':
      return country.visaEase === 'visa-free' || country.visaEase === 'voa';
    case 'best-doctors':
      return Boolean(country.deepDive?.jobs.some((j) => j.professionId === 'doctor'));
    case 'top-tech':
      return Boolean(
        country.deepDive?.jobs.some(
          (j) => j.professionId === 'software-engineer' && j.demandForIndians === 'Very High'
        )
      );
    case 'low-tuition-study':
      return Boolean(country.deepDive?.student.lowTuition);
    case 'fastest-pr':
      return Boolean(country.deepDive?.fastPr);
    default:
      return true;
  }
}

export function searchCountries(query: string): CountryVisaProfile[] {
  const q = query.trim().toLowerCase();
  if (!q) return DEEP_DIVE_COUNTRIES.slice(0, 12);

  return COUNTRIES.filter((c) => {
    if (c.name.toLowerCase().includes(q)) return true;
    if (c.iso3.toLowerCase() === q || c.iso2.toLowerCase() === q) return true;
    if (c.region.toLowerCase().includes(q)) return true;
    if (c.visaEase.replace('-', ' ').includes(q)) return true;
    if (c.deepDive) {
      if (c.deepDive.student.visaName.toLowerCase().includes(q)) return true;
      if (
        c.deepDive.jobs.some(
          (j) =>
            j.title.toLowerCase().includes(q) ||
            j.professionId.replace('-', ' ').includes(q) ||
            j.visaSubclasses.some((v) => v.toLowerCase().includes(q)) ||
            j.licensingAndExams.some((e) => e.toLowerCase().includes(q))
        )
      ) {
        return true;
      }
    }
    return false;
  }).slice(0, 20);
}
