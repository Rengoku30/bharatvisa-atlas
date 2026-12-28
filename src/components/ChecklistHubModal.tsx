import React, { useMemo } from 'react';
import { CheckSquare, Trash2, X } from 'lucide-react';
import type { CountryVisaProfile } from '../types/visa';
import { COUNTRY_BY_ISO3 } from '../data';

interface ChecklistHubModalProps {
  checkedItems: Record<string, boolean>;
  onResetAll: () => void;
  onSelectCountry: (country: CountryVisaProfile) => void;
  onClose: () => void;
}

export const ChecklistHubModal: React.FC<ChecklistHubModalProps> = ({
  checkedItems,
  onResetAll,
  onSelectCountry,
  onClose,
}) => {
  const summaries = useMemo(() => {
    const groups: Record<string, { iso3: string; track: string; done: number }> = {};
    for (const [key, isDone] of Object.entries(checkedItems)) {
      if (!isDone) continue;
      const parts = key.split('::');
      const iso3 = parts[0];
      const track = parts.slice(1, -1).join(' / ');
      const groupKey = `${iso3}::${track}`;
      if (!groups[groupKey]) {
        groups[groupKey] = { iso3, track, done: 0 };
      }
      groups[groupKey].done += 1;
    }
    return Object.values(groups)
      .map((g) => ({ ...g, country: COUNTRY_BY_ISO3[g.iso3] }))
      .filter((g) => Boolean(g.country));
  }, [checkedItems]);

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#051619]/80 p-0 backdrop-blur-md sm:p-6">
      <div className="flex h-full w-full max-w-2xl flex-col overflow-hidden bg-[#0D2B30] text-[#F7F3EB] shadow-2xl sm:h-auto sm:max-h-[85vh] sm:rounded-3xl sm:border sm:border-[#F7F3EB]/18">
        <div className="flex items-start justify-between gap-3 border-b border-[#F7F3EB]/12 px-5 py-4 sm:items-center sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#52B788] text-[#071E22]">
              <CheckSquare className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold sm:text-xl">Saved Checklists</h2>
              <p className="text-xs text-[#B4C6C4] sm:text-sm">
                Automatically saved across refreshes and browser tabs
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/70 p-2 text-[#B4C6C4] hover:text-[#F7F3EB]"
            aria-label="Close checklists"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {summaries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#F7F3EB]/20 p-10 text-center text-sm leading-relaxed text-[#B4C6C4]">
              No checklist items saved yet. Click any country on the 3D globe and open its{' '}
              <strong className="text-[#F7F3EB]">Cost &amp; Checklist</strong> tab to track your
              visa steps.
            </div>
          ) : (
            <div className="space-y-3">
              {summaries.map((s) => (
                <button
                  key={`${s.iso3}-${s.track}`}
                  onClick={() => {
                    onSelectCountry(s.country);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-4 text-left transition hover:border-[#F29F3D]/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D2B30] text-xs font-bold text-[#F29F3D]">
                      {s.country.iso2}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#F7F3EB]">{s.country.name}</div>
                      <div className="text-xs capitalize text-[#B4C6C4]">{s.track}</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#52B788]/18 px-3 py-1 text-xs font-bold text-[#52B788]">
                    {s.done} done →
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {summaries.length > 0 && (
          <div className="flex justify-end border-t border-[#F7F3EB]/10 px-6 py-4">
            <button
              onClick={onResetAll}
              className="flex items-center gap-2 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22] px-4 py-2 text-xs font-semibold text-[#B4C6C4] hover:border-[#F29F3D] hover:text-[#F7F3EB]"
            >
              <Trash2 className="h-3.5 w-3.5" /> Reset All Checklists
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
