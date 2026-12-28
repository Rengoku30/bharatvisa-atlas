import React, { useEffect, useRef, useState } from 'react';
import { CheckSquare, Globe2, Scale, Search, SlidersHorizontal, X } from 'lucide-react';
import type {
  CountryVisaProfile,
  GlobeLens,
  ProfessionId,
  PurposeFilter,
  SmartPresetId,
} from '../types/visa';
import { PROFESSION_META } from '../types/visa';
import { searchCountries } from '../data';
import { getVisaEaseLabel } from '../utils/formatters';

interface TopCommandBarProps {
  lens: GlobeLens;
  onChangeLens: (lens: GlobeLens) => void;
  selectedProfession: ProfessionId;
  onChangeProfession: (prof: ProfessionId) => void;
  purposeFilter: PurposeFilter;
  onChangePurpose: (purpose: PurposeFilter) => void;
  smartPreset: SmartPresetId;
  onChangeSmartPreset: (preset: SmartPresetId) => void;
  onSelectCountry: (country: CountryVisaProfile) => void;
  compareCount: number;
  checklistCount: number;
  hasSelectedCountry: boolean;
  activeFilterMatchCount: number;
  onOpenExplore: () => void;
  onOpenCompare: () => void;
  onOpenChecklists: () => void;
}

const PRESETS: { id: SmartPresetId; label: string }[] = [
  { id: 'visa-free-trips', label: 'Visa-Free Trips' },
  { id: 'best-doctors', label: 'For Doctors' },
  { id: 'top-tech', label: 'Top Tech' },
  { id: 'low-tuition-study', label: 'Low-Tuition Study' },
  { id: 'fastest-pr', label: 'Fastest PR' },
];

export const TopCommandBar: React.FC<TopCommandBarProps> = ({
  lens,
  onChangeLens,
  selectedProfession,
  onChangeProfession,
  smartPreset,
  onChangeSmartPreset,
  onSelectCountry,
  compareCount,
  checklistCount,
  hasSelectedCountry,
  activeFilterMatchCount,
  onOpenExplore,
  onOpenCompare,
  onOpenChecklists,
}) => {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const mobileInputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const mobileDropdownRef = useRef<HTMLDivElement | null>(null);

  const results = searchCountries(query);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => (inputRef.current ?? mobileInputRef.current)?.focus(), 20);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileFilterOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = dropdownRef.current?.contains(target);
      const inMobile = mobileDropdownRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isAllVisasActive = lens === 'visa-ease' && smartPreset === 'none';
  const isProfessionDropdownActive = lens === 'profession' && smartPreset === 'none';
  const hasActiveFilter = !isAllVisasActive;

  return (
    <>
      {/* ==================== MOBILE TOP BAR (< 1024px) ==================== */}
      <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-30 p-3.5 lg:hidden">
        <div ref={mobileDropdownRef} className="pointer-events-auto relative">
          <div className="flex items-center gap-2 rounded-2xl border border-[#F7F3EB]/14 bg-[#0D2B30]/94 p-2 shadow-[0_12px_32px_rgba(4,16,18,0.6)] backdrop-blur-xl">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F29F3D] font-display text-xs font-extrabold text-[#071E22]">
              BV
            </div>

            <div className="flex flex-1 items-center gap-2 rounded-xl bg-[#071E22]/85 px-3 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-[#B4C6C4]" />
              <input
                ref={mobileInputRef}
                type="text"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search 195 countries..."
                className="w-full min-w-0 bg-transparent text-sm text-[#F7F3EB] placeholder-[#B4C6C4]/75 outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="shrink-0 text-[#B4C6C4]"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => {
                setSearchOpen(false);
                setMobileFilterOpen(true);
              }}
              className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                hasActiveFilter
                  ? 'bg-[#C782B3] text-[#071E22]'
                  : 'border border-[#F7F3EB]/15 bg-[#071E22]/85 text-[#F7F3EB]'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
              {hasActiveFilter && (
                <span className="h-2 w-2 rounded-full bg-[#071E22]" />
              )}
            </button>
          </div>

          {/* Mobile Search Results Dropdown */}
          {searchOpen && (
            <div className="mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border border-[#F7F3EB]/15 bg-[#0D2B30] p-2.5 shadow-2xl">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#B4C6C4]">
                {query ? `Matches (${results.length})` : 'Popular Indian Destinations'}
              </div>
              {results.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-[#B4C6C4]">
                  No matches for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-1">
                  {results.map((c) => (
                    <button
                      key={c.iso3}
                      onClick={() => {
                        onSelectCountry(c);
                        setSearchOpen(false);
                        setQuery('');
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left active:bg-[#13383F]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#071E22] text-xs font-bold text-[#F29F3D]">
                          {c.iso2}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-[#F7F3EB]">{c.name}</div>
                          <div className="text-xs text-[#B4C6C4]">{c.region}</div>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          c.visaEase === 'visa-free'
                            ? 'bg-[#52B788]/15 text-[#52B788]'
                            : 'bg-[#F29F3D]/15 text-[#F29F3D]'
                        }`}
                      >
                        {getVisaEaseLabel(c.visaEase)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* ==================== MOBILE 2-COLUMN FILTER SHEET (Zero Horizontal Scroll) ==================== */}
      {mobileFilterOpen && (
        <div className="no-print fixed inset-0 z-50 flex flex-col justify-end bg-[#051619]/75 backdrop-blur-sm lg:hidden">
          <div className="flex max-h-[86vh] flex-col rounded-t-3xl border-t border-[#F7F3EB]/18 bg-[#0D2B30] text-[#F7F3EB] shadow-2xl">
            <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#F7F3EB]/25" />

            <div className="flex items-center justify-between border-b border-[#F7F3EB]/12 px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-bold">Filter 3D Globe</h2>
                <p className="text-xs text-[#B4C6C4]">
                  Choose a quick lens or target profession — all visible at once
                </p>
              </div>
              <button
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close mobile filters"
                className="rounded-xl border border-[#F7F3EB]/15 bg-[#071E22] p-2 text-[#B4C6C4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {/* Quick Lenses: 2-column grid */}
              <div>
                <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                  Quick Lenses
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      onChangeSmartPreset('none');
                      onChangeLens('visa-ease');
                    }}
                    className={`rounded-xl border px-3.5 py-3 text-left text-xs font-bold transition ${
                      isAllVisasActive
                        ? 'border-[#F29F3D] bg-[#F29F3D] text-[#071E22]'
                        : 'border-[#F7F3EB]/12 bg-[#071E22]/80 text-[#F7F3EB]'
                    }`}
                  >
                    All Visas (195)
                  </button>
                  {PRESETS.map((p) => {
                    const active = smartPreset === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => onChangeSmartPreset(active ? 'none' : p.id)}
                        className={`rounded-xl border px-3.5 py-3 text-left text-xs font-bold transition ${
                          active
                            ? 'border-[#C782B3] bg-[#C782B3] text-[#071E22]'
                            : 'border-[#F7F3EB]/12 bg-[#071E22]/80 text-[#F7F3EB]'
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Professions: 2-column grid */}
              <div>
                <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                  Work by Indian Profession
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {(Object.keys(PROFESSION_META) as ProfessionId[]).map((pid) => {
                    const active = isProfessionDropdownActive && selectedProfession === pid;
                    return (
                      <button
                        key={pid}
                        onClick={() => {
                          if (active) {
                            onChangeSmartPreset('none');
                            onChangeLens('visa-ease');
                          } else {
                            onChangeSmartPreset('none');
                            onChangeLens('profession');
                            onChangeProfession(pid);
                          }
                        }}
                        className={`rounded-xl border px-3.5 py-3 text-left text-xs font-bold transition ${
                          active
                            ? 'border-[#C782B3] bg-[#C782B3] text-[#071E22]'
                            : 'border-[#F7F3EB]/12 bg-[#071E22]/80 text-[#F7F3EB]'
                        }`}
                      >
                        {PROFESSION_META[pid].shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#F7F3EB]/12 px-5 py-4">
              {hasActiveFilter && (
                <button
                  onClick={() => {
                    onChangeSmartPreset('none');
                    onChangeLens('visa-ease');
                  }}
                  className="rounded-xl border border-[#F7F3EB]/20 px-4 py-3 text-xs font-bold text-[#B4C6C4]"
                >
                  Reset
                </button>
              )}
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 rounded-xl bg-[#F29F3D] py-3 text-sm font-bold text-[#071E22]"
              >
                {hasActiveFilter
                  ? `Show ${activeFilterMatchCount} Matching Countries`
                  : 'View Globe'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== DESKTOP TOP BAR (>= 1024px, UNTOUCHED) ==================== */}
      <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-30 hidden flex-col gap-2.5 p-3.5 lg:flex lg:px-6 lg:pt-5">
        <div className="pointer-events-auto mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F7F3EB]/12 bg-[#0D2B30]/92 px-6 py-3 shadow-[0_16px_40px_rgba(4,16,18,0.55)] backdrop-blur-xl">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F29F3D] font-display text-sm font-extrabold text-[#071E22]">
              BV
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-display text-lg font-bold tracking-tight text-[#F7F3EB]">
                  BharatVisa Atlas
                </span>
                <span className="rounded-full border border-[#52B788]/40 bg-[#52B788]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#52B788]">
                  Indian Passport
                </span>
              </div>
              <p className="hidden text-xs text-[#B4C6C4] xl:block">
                Explore 195 destinations · Student &amp; job pathways
              </p>
            </div>
          </div>

          {/* Spacious Search Input */}
          <div ref={dropdownRef} className="relative w-[400px]">
            <div className="flex items-center gap-2.5 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/85 px-4 py-2.5 transition focus-within:border-[#F29F3D]/70">
              <Search className="h-4 w-4 shrink-0 text-[#B4C6C4]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search country, H-1B, Doctor, PLAB..."
                className="w-full min-w-0 bg-transparent text-sm text-[#F7F3EB] placeholder-[#B4C6C4]/70 outline-none"
              />
              {query ? (
                <button
                  onClick={() => setQuery('')}
                  className="shrink-0 text-[#B4C6C4] hover:text-[#F7F3EB]"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="shrink-0 whitespace-nowrap rounded-md border border-[#F7F3EB]/15 bg-[#0D2B30] px-2 py-0.5 text-[11px] font-medium text-[#B4C6C4]">
                  Ctrl K
                </kbd>
              )}
            </div>

            {searchOpen && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2.5 max-h-96 overflow-y-auto rounded-2xl border border-[#F7F3EB]/15 bg-[#0D2B30] p-2.5 shadow-2xl">
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#B4C6C4]">
                  {query ? `Matches (${results.length})` : 'Popular Indian Destinations'}
                </div>
                {results.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-[#B4C6C4]">
                    No results for &ldquo;{query}&rdquo;. Try a country name, &ldquo;Doctor&rdquo;,
                    or &ldquo;Blue Card&rdquo;.
                  </div>
                ) : (
                  <div className="space-y-1">
                    {results.map((c) => (
                      <button
                        key={c.iso3}
                        onClick={() => {
                          onSelectCountry(c);
                          setSearchOpen(false);
                          setQuery('');
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-[#13383F]"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#071E22] text-xs font-bold text-[#F29F3D]">
                            {c.iso2}
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-[#F7F3EB]">{c.name}</div>
                            <div className="text-xs text-[#B4C6C4]">
                              {c.region} · {c.maxStay}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            c.visaEase === 'visa-free'
                              ? 'bg-[#52B788]/15 text-[#52B788]'
                              : 'bg-[#F29F3D]/15 text-[#F29F3D]'
                          }`}
                        >
                          {getVisaEaseLabel(c.visaEase)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Spacious Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenExplore}
              className="flex items-center gap-2 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/70 px-4 py-2.5 text-sm font-medium text-[#F7F3EB] transition hover:border-[#F29F3D]/60 hover:text-[#F29F3D]"
            >
              <Globe2 className="h-4 w-4 text-[#B4C6C4]" />
              <span>All 195</span>
            </button>
            <button
              onClick={onOpenCompare}
              className="flex items-center gap-2 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/70 px-4 py-2.5 text-sm font-medium text-[#F7F3EB] transition hover:border-[#F29F3D]/60 hover:text-[#F29F3D]"
            >
              <Scale className="h-4 w-4 text-[#B4C6C4]" />
              <span>Compare</span>
              <span className="rounded-full bg-[#F29F3D] px-2 py-0.5 text-xs font-bold text-[#071E22]">
                {compareCount}
              </span>
            </button>
            <button
              onClick={onOpenChecklists}
              className="flex items-center gap-2 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/70 px-4 py-2.5 text-sm font-medium text-[#F7F3EB] transition hover:border-[#F29F3D]/60 hover:text-[#F29F3D]"
            >
              <CheckSquare className="h-4 w-4 text-[#B4C6C4]" />
              <span>Checklists</span>
              {checklistCount > 0 && (
                <span className="rounded-full bg-[#52B788] px-2 py-0.5 text-xs font-bold text-[#071E22]">
                  {checklistCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Bottom-Center Floating Filter Dock (Desktop) */}
      <div
        className={`no-print pointer-events-none fixed inset-x-0 bottom-6 z-20 hidden justify-center px-6 transition-all duration-300 lg:flex ${
          hasSelectedCountry ? 'lg:pr-[620px]' : ''
        }`}
      >
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#F7F3EB]/12 bg-[#0D2B30]/92 px-3 py-2 shadow-[0_14px_36px_rgba(4,16,18,0.6)] backdrop-blur-xl">
          <button
            onClick={() => {
              onChangeSmartPreset('none');
              onChangeLens('visa-ease');
            }}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              isAllVisasActive
                ? 'bg-[#F29F3D] text-[#071E22]'
                : 'text-[#B4C6C4] hover:bg-[#13383F] hover:text-[#F7F3EB]'
            }`}
          >
            All Visas
          </button>

          <select
            aria-label="Filter globe by profession"
            value={isProfessionDropdownActive ? selectedProfession : ''}
            onChange={(e) => {
              if (!e.target.value) {
                onChangeSmartPreset('none');
                onChangeLens('visa-ease');
                return;
              }
              onChangeSmartPreset('none');
              onChangeLens('profession');
              onChangeProfession(e.target.value as ProfessionId);
            }}
            className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold outline-none transition ${
              isProfessionDropdownActive
                ? 'bg-[#C782B3] text-[#071E22]'
                : 'bg-[#071E22]/75 text-[#F7F3EB] hover:bg-[#13383F]'
            }`}
          >
            <option value="" className="bg-[#0D2B30] text-[#F7F3EB]">
              Filter by Profession...
            </option>
            {(Object.keys(PROFESSION_META) as ProfessionId[]).map((pid) => (
              <option key={pid} value={pid} className="bg-[#0D2B30] text-[#F7F3EB]">
                {PROFESSION_META[pid].shortLabel}
              </option>
            ))}
          </select>

          <div className="mx-1 h-5 w-px bg-[#F7F3EB]/15" />

          {PRESETS.map((p) => {
            const active = smartPreset === p.id;
            return (
              <button
                key={p.id}
                onClick={() => onChangeSmartPreset(active ? 'none' : p.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#C782B3] text-[#071E22]'
                    : 'text-[#B4C6C4] hover:bg-[#13383F] hover:text-[#F7F3EB]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
