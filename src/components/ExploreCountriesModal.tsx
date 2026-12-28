import React, { useMemo, useState } from 'react';
import { Globe2, Search, X } from 'lucide-react';
import type { CountryVisaProfile, RegionName, VisaEase } from '../types/visa';
import { COUNTRIES } from '../data';
import { formatInr, getVisaEaseLabel } from '../utils/formatters';

interface ExploreCountriesModalProps {
  onSelectCountry: (country: CountryVisaProfile) => void;
  onClose: () => void;
}

const REGIONS: ('All' | RegionName)[] = [
  'All',
  'Asia',
  'Europe',
  'Middle East',
  'North America',
  'Oceania',
  'South America',
  'Africa',
  'Caribbean',
];

export const ExploreCountriesModal: React.FC<ExploreCountriesModalProps> = ({
  onSelectCountry,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<'All' | RegionName>('All');
  const [ease, setEase] = useState<'all' | VisaEase>('all');
  const [deepDiveOnly, setDeepDiveOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      if (c.iso3 === 'IND') return false;
      if (region !== 'All' && c.region !== region) return false;
      if (ease !== 'all' && c.visaEase !== ease) return false;
      if (deepDiveOnly && !c.deepDive) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.iso3.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort(
      (a, b) =>
        Number(Boolean(b.deepDive)) - Number(Boolean(a.deepDive)) || a.name.localeCompare(b.name)
    );
  }, [query, region, ease, deepDiveOnly]);

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#051619]/80 p-0 backdrop-blur-md sm:p-6">
      <div className="flex h-full w-full max-w-5xl flex-col overflow-hidden bg-[#0D2B30] text-[#F7F3EB] shadow-2xl sm:h-auto sm:max-h-[90vh] sm:rounded-3xl sm:border sm:border-[#F7F3EB]/18">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#F7F3EB]/12 px-5 py-4 sm:items-center sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F29F3D] text-[#071E22]">
              <Globe2 className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold sm:text-xl">
                All {COUNTRIES.length - 1} Destinations
              </h2>
              <p className="text-xs text-[#B4C6C4] sm:text-sm">
                Click any country to fly there on the 3D globe and open its visa guide
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/70 p-2 text-[#B4C6C4] hover:text-[#F7F3EB]"
            aria-label="Close explorer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="space-y-3 border-b border-[#F7F3EB]/10 px-5 py-4 sm:px-6">
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <div className="col-span-2 flex items-center gap-2.5 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22] px-3.5 py-2.5 sm:flex-1">
              <Search className="h-4 w-4 shrink-0 text-[#B4C6C4]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by country name..."
                className="w-full bg-transparent text-sm text-[#F7F3EB] placeholder-[#B4C6C4]/70 outline-none"
              />
            </div>

            <select
              value={ease}
              onChange={(e) => setEase(e.target.value as 'all' | VisaEase)}
              className="rounded-xl border border-[#F7F3EB]/15 bg-[#071E22] px-3 py-2.5 text-xs font-semibold text-[#F7F3EB] outline-none sm:px-3.5"
            >
              <option value="all">All Visa Types</option>
              <option value="visa-free">Visa-Free</option>
              <option value="voa">Visa on Arrival</option>
              <option value="evisa">eVisa / eTA</option>
              <option value="embassy">Embassy Visa</option>
            </select>

            <button
              onClick={() => setDeepDiveOnly((d) => !d)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:px-3.5 ${
                deepDiveOnly
                  ? 'border-[#52B788] bg-[#52B788] text-[#071E22]'
                  : 'border-[#F7F3EB]/15 bg-[#071E22] text-[#F7F3EB] hover:border-[#F29F3D]/50'
              }`}
            >
              Deep-Dive Only (30)
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:flex-nowrap sm:gap-2 sm:overflow-x-auto sm:pb-0.5">
            {REGIONS.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  region === r
                    ? 'bg-[#F29F3D] text-[#071E22]'
                    : 'bg-[#071E22]/75 text-[#B4C6C4] hover:text-[#F7F3EB]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-4 text-xs font-medium text-[#B4C6C4]">
            Showing {filtered.length} countries
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <button
                key={c.iso3}
                onClick={() => {
                  onSelectCountry(c);
                  onClose();
                }}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#F7F3EB]/10 bg-[#071E22]/75 p-4 text-left transition hover:border-[#F29F3D]/60 hover:bg-[#13383F]/70"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D2B30] text-xs font-bold text-[#F29F3D] ring-1 ring-[#F7F3EB]/12">
                    {c.iso2}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#F7F3EB]">{c.name}</div>
                    <div className="mt-0.5 text-xs text-[#B4C6C4]">
                      {c.region} · {c.processingTime}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          c.visaEase === 'visa-free'
                            ? 'bg-[#52B788]/18 text-[#52B788]'
                            : 'bg-[#F29F3D]/18 text-[#F29F3D]'
                        }`}
                      >
                        {getVisaEaseLabel(c.visaEase)}
                      </span>
                      {c.deepDive && (
                        <span className="rounded-full border border-[#F7F3EB]/20 px-2 py-0.5 text-[10px] font-semibold text-[#F7F3EB]">
                          Deep-Dive
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="shrink-0 text-right text-xs font-semibold text-[#B4C6C4]">
                  {c.touristFeeInr === 0 ? 'Free' : formatInr(c.touristFeeInr)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
