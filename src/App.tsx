import React, { useCallback, useMemo, useState } from 'react';
import {
  CheckSquare,
  Compass,
  Globe2,
  Pause,
  Play,
  RotateCcw,
  Scale,
} from 'lucide-react';
import type {
  CountryVisaProfile,
  GlobeLens,
  ProfessionId,
  PurposeFilter,
  SmartPresetId,
} from './types/visa';
import { PROFESSION_META } from './types/visa';
import {
  COUNTRIES,
  COUNTRY_BY_ISO3,
  getCountriesForProfession,
  getVisaEaseCounts,
  matchesSmartPreset,
} from './data';
import { usePersistentState } from './hooks/usePersistentState';
import { GlobeCanvas } from './components/GlobeCanvas';
import { TopCommandBar } from './components/TopCommandBar';
import { CountryDossierDrawer } from './components/CountryDossierDrawer';
import { ComparatorModal } from './components/ComparatorModal';
import { ExploreCountriesModal } from './components/ExploreCountriesModal';
import { ChecklistHubModal } from './components/ChecklistHubModal';

const PRESET_TITLES: Record<SmartPresetId, string> = {
  none: '',
  'visa-free-trips': 'Visa-Free & VOA Trips',
  'best-doctors': 'Best for Indian Doctors',
  'top-tech': 'Top Tech Hubs',
  'low-tuition-study': 'Low-Tuition Study',
  'fastest-pr': 'Fastest PR Paths',
};

export const App: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<CountryVisaProfile | null>(null);
  const [lens, setLens] = useState<GlobeLens>('visa-ease');
  const [selectedProfession, setSelectedProfession] = useState<ProfessionId>('doctor');
  const [purposeFilter, setPurposeFilter] = useState<PurposeFilter>('all');
  const [smartPreset, setSmartPreset] = useState<SmartPresetId>('none');
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const [compareIso3s, setCompareIso3s] = usePersistentState<string[]>('compare', ['DEU', 'GBR']);
  const [checkedItems, setCheckedItems] = usePersistentState<Record<string, boolean>>(
    'checklists',
    {}
  );

  const [showExplore, setShowExplore] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [showChecklists, setShowChecklists] = useState(false);

  const visaCounts = useMemo(() => getVisaEaseCounts(), []);

  const totalCheckedCount = useMemo(
    () => Object.values(checkedItems).filter(Boolean).length,
    [checkedItems]
  );

  const activeFilterMatchCount = useMemo(() => {
    if (smartPreset !== 'none') {
      return COUNTRIES.filter((c) => c.iso3 !== 'IND' && matchesSmartPreset(c, smartPreset)).length;
    }
    if (lens === 'profession') {
      return getCountriesForProfession(selectedProfession).length;
    }
    return 0;
  }, [smartPreset, lens, selectedProfession]);

  const handleSelectCountry = useCallback((country: CountryVisaProfile) => {
    if (country.iso3 === 'IND') return;
    setShowExplore(false);
    setShowCompare(false);
    setShowChecklists(false);
    setSelectedCountry(country);
  }, []);

  const handleToggleCompare = useCallback(
    (iso3: string) => {
      setCompareIso3s((prev) => {
        if (prev.includes(iso3)) return prev.filter((id) => id !== iso3);
        if (prev.length >= 3) return [...prev.slice(1), iso3];
        return [...prev, iso3];
      });
    },
    [setCompareIso3s]
  );

  const handleToggleChecklistItem = useCallback(
    (key: string) => {
      setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [setCheckedItems]
  );

  const handleSmartPresetChange = useCallback((preset: SmartPresetId) => {
    setSmartPreset(preset);
    if (preset === 'none') {
      setLens('visa-ease');
      setPurposeFilter('all');
      return;
    }
    if (preset === 'best-doctors') {
      setLens('profession');
      setSelectedProfession('doctor');
    } else if (preset === 'top-tech') {
      setLens('profession');
      setSelectedProfession('software-engineer');
    } else if (preset === 'low-tuition-study') {
      setLens('purpose');
      setPurposeFilter('student');
    } else if (preset === 'fastest-pr') {
      setLens('purpose');
      setPurposeFilter('pr-nomad');
    } else if (preset === 'visa-free-trips') {
      setLens('visa-ease');
    }
  }, []);

  const isFilteredView = smartPreset !== 'none' || lens === 'profession';

  return (
    <div className="atlas-backdrop relative h-full w-full overflow-hidden bg-[#071E22] text-[#F7F3EB]">
      {/* Airy Top Command Bar & Bottom-Center Filter Dock */}
      <TopCommandBar
        lens={lens}
        onChangeLens={setLens}
        selectedProfession={selectedProfession}
        onChangeProfession={setSelectedProfession}
        purposeFilter={purposeFilter}
        onChangePurpose={setPurposeFilter}
        smartPreset={smartPreset}
        onChangeSmartPreset={handleSmartPresetChange}
        onSelectCountry={handleSelectCountry}
        compareCount={compareIso3s.length}
        checklistCount={totalCheckedCount}
        hasSelectedCountry={Boolean(selectedCountry)}
        activeFilterMatchCount={activeFilterMatchCount}
        onOpenExplore={() => {
          setShowCompare(false);
          setShowChecklists(false);
          setShowExplore(true);
        }}
        onOpenCompare={() => {
          setShowExplore(false);
          setShowChecklists(false);
          setShowCompare(true);
        }}
        onOpenChecklists={() => {
          setShowExplore(false);
          setShowCompare(false);
          setShowChecklists(true);
        }}
      />

      {/* Full-Bleed Rotating 3D Globe */}
      <main className="h-full w-full">
        <GlobeCanvas
          selectedCountry={selectedCountry}
          onSelectCountry={handleSelectCountry}
          lens={lens}
          selectedProfession={selectedProfession}
          purposeFilter={purposeFilter}
          smartPreset={smartPreset}
          autoRotate={autoRotate}
          resetSignal={resetSignal}
          onOpenExploreFallback={() => setShowExplore(true)}
        />
      </main>

      {/* Dynamic, Spacious Bottom-Left Legend Card (Desktop) */}
      <div className="no-print pointer-events-auto fixed bottom-6 left-6 z-20 hidden w-[300px] flex-col gap-3.5 rounded-2xl border border-[#F7F3EB]/12 bg-[#0D2B30]/92 p-4 shadow-[0_14px_36px_rgba(4,16,18,0.55)] backdrop-blur-xl lg:flex">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs font-semibold text-[#F7F3EB]">
            {smartPreset !== 'none'
              ? PRESET_TITLES[smartPreset]
              : lens === 'profession'
                ? `Job · ${PROFESSION_META[selectedProfession].shortLabel}`
                : 'Passport Access'}
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              onClick={() => setAutoRotate((r) => !r)}
              title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
              className="flex items-center gap-1 rounded-lg border border-[#F7F3EB]/15 bg-[#071E22]/75 px-2.5 py-1 text-[11px] font-medium text-[#B4C6C4] hover:text-[#F7F3EB]"
            >
              {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{autoRotate ? 'Spin' : 'Paused'}</span>
            </button>
            <button
              onClick={() => {
                setSelectedCountry(null);
                setResetSignal((n) => n + 1);
              }}
              title="Center on India"
              className="rounded-lg border border-[#F7F3EB]/15 bg-[#071E22]/75 p-1.5 text-[#B4C6C4] hover:text-[#F7F3EB]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>

        {isFilteredView ? (
          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <LegendTile label="Matched" count={activeFilterMatchCount} color="#C782B3" />
              <LegendTile label="Selected" count={selectedCountry ? 1 : 0} color="#E76F51" />
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#071E22]/75 px-3 py-2 text-[#B4C6C4]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F29F3D]" />
                <span>India (Origin)</span>
              </span>
              <button
                onClick={() => {
                  setSmartPreset('none');
                  setLens('visa-ease');
                }}
                className="font-semibold text-[#C782B3] hover:underline"
              >
                Clear Filter
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <LegendTile label="Visa-Free" count={visaCounts['visa-free']} color="#52B788" />
              <LegendTile label="On Arrival" count={visaCounts.voa} color="#F29F3D" />
              <LegendTile label="eVisa / eTA" count={visaCounts.evisa} color="#E0CEAD" />
              <LegendTile label="Embassy" count={visaCounts.embassy} color="#688488" />
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#071E22]/75 px-3 py-1.5 text-[11px] text-[#B4C6C4]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E76F51]" />
                <span>Selected Country</span>
              </span>
              <span className="font-semibold text-[#F7F3EB]">
                {selectedCountry ? selectedCountry.name : 'None'}
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[#F7F3EB]/10 pt-2.5 text-xs text-[#B4C6C4]">
          <span>Click any country</span>
          <button
            onClick={() => {
              const de = COUNTRY_BY_ISO3['DEU'];
              if (de) handleSelectCountry(de);
            }}
            className="font-semibold text-[#F29F3D] hover:underline"
          >
            Try Germany →
          </button>
        </div>
      </div>

      {/* Mobile Compact Floating Status Pill above Bottom Nav */}
      {!selectedCountry && !showExplore && !showCompare && !showChecklists && (
        <div className="no-print pointer-events-none fixed inset-x-0 bottom-[76px] z-20 flex justify-center px-4 lg:hidden">
          <div className="pointer-events-auto flex w-full max-w-sm items-center justify-between gap-2 rounded-2xl border border-[#F7F3EB]/14 bg-[#0D2B30]/92 px-4 py-2.5 text-xs shadow-xl backdrop-blur-xl">
            {isFilteredView ? (
              <>
                <span className="flex items-center gap-2 font-semibold text-[#F7F3EB]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C782B3]" />
                  <span>
                    {smartPreset !== 'none'
                      ? PRESET_TITLES[smartPreset]
                      : PROFESSION_META[selectedProfession].shortLabel}{' '}
                    ({activeFilterMatchCount})
                  </span>
                </span>
                <button
                  onClick={() => {
                    setSmartPreset('none');
                    setLens('visa-ease');
                  }}
                  className="font-bold text-[#C782B3]"
                >
                  Clear
                </button>
              </>
            ) : (
              <>
                <span className="text-[#B4C6C4]">Tap any country on globe</span>
                <button
                  onClick={() => {
                    const de = COUNTRY_BY_ISO3['DEU'];
                    if (de) handleSelectCountry(de);
                  }}
                  className="font-bold text-[#F29F3D]"
                >
                  Try Germany →
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Selected Country Dossier Drawer */}
      {selectedCountry && (
        <CountryDossierDrawer
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
          isCompared={compareIso3s.includes(selectedCountry.iso3)}
          onToggleCompare={handleToggleCompare}
          checkedItems={checkedItems}
          onToggleChecklistItem={handleToggleChecklistItem}
          initialProfession={lens === 'profession' ? selectedProfession : undefined}
        />
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="no-print fixed inset-x-0 bottom-0 z-40 grid h-[64px] grid-cols-4 border-t border-[#F7F3EB]/12 bg-[#0D2B30] text-[#B4C6C4] lg:hidden">
        <button
          onClick={() => {
            setShowExplore(false);
            setShowCompare(false);
            setShowChecklists(false);
          }}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
            !showExplore && !showCompare && !showChecklists ? 'text-[#F29F3D]' : 'text-[#B4C6C4]'
          }`}
        >
          <Globe2 className="h-4 w-4" />
          <span>Globe</span>
        </button>
        <button
          onClick={() => {
            setShowExplore(true);
            setShowCompare(false);
            setShowChecklists(false);
          }}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
            showExplore ? 'text-[#F29F3D]' : 'text-[#B4C6C4]'
          }`}
        >
          <Compass className="h-4 w-4" />
          <span>All 195</span>
        </button>
        <button
          onClick={() => {
            setShowCompare(true);
            setShowExplore(false);
            setShowChecklists(false);
          }}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
            showCompare ? 'text-[#F29F3D]' : 'text-[#B4C6C4]'
          }`}
        >
          <Scale className="h-4 w-4" />
          <span>Compare ({compareIso3s.length})</span>
        </button>
        <button
          onClick={() => {
            setShowChecklists(true);
            setShowExplore(false);
            setShowCompare(false);
          }}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
            showChecklists ? 'text-[#F29F3D]' : 'text-[#B4C6C4]'
          }`}
        >
          <CheckSquare className="h-4 w-4" />
          <span>Steps ({totalCheckedCount})</span>
        </button>
      </nav>

      {/* Modals */}
      {showExplore && (
        <ExploreCountriesModal
          onSelectCountry={handleSelectCountry}
          onClose={() => setShowExplore(false)}
        />
      )}

      {showCompare && (
        <ComparatorModal
          compareIso3s={compareIso3s}
          onAddCompare={handleToggleCompare}
          onRemoveCompare={handleToggleCompare}
          onSelectCountry={handleSelectCountry}
          onClose={() => setShowCompare(false)}
        />
      )}

      {showChecklists && (
        <ChecklistHubModal
          checkedItems={checkedItems}
          onResetAll={() => setCheckedItems({})}
          onSelectCountry={handleSelectCountry}
          onClose={() => setShowChecklists(false)}
        />
      )}
    </div>
  );
};

const LegendTile: React.FC<{ label: string; count: number; color: string }> = ({
  label,
  count,
  color,
}) => (
  <div className="flex items-center justify-between rounded-xl bg-[#071E22]/75 px-3 py-2">
    <span className="flex items-center gap-2 text-[#B4C6C4]">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      <span>{label}</span>
    </span>
    <span className="font-semibold text-[#F7F3EB]">{count}</span>
  </div>
);

export default App;
