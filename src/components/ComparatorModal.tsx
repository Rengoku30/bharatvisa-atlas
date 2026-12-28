import React, { useState } from 'react';
import { ExternalLink, Plus, Scale, Trash2, X } from 'lucide-react';
import type { CountryVisaProfile, ProfessionId } from '../types/visa';
import { PROFESSION_META } from '../types/visa';
import { COUNTRIES, COUNTRY_BY_ISO3 } from '../data';
import { formatInr, getVisaEaseLabel } from '../utils/formatters';

interface ComparatorModalProps {
  compareIso3s: string[];
  onAddCompare: (iso3: string) => void;
  onRemoveCompare: (iso3: string) => void;
  onSelectCountry: (country: CountryVisaProfile) => void;
  onClose: () => void;
}

export const ComparatorModal: React.FC<ComparatorModalProps> = ({
  compareIso3s,
  onAddCompare,
  onRemoveCompare,
  onSelectCountry,
  onClose,
}) => {
  const [mode, setMode] = useState<'student' | 'work' | 'tourist'>('work');
  const [profession, setProfession] = useState<ProfessionId>('software-engineer');
  const [addValue, setAddValue] = useState('');

  const selectedCountries = compareIso3s
    .map((id) => COUNTRY_BY_ISO3[id])
    .filter((c): c is CountryVisaProfile => Boolean(c));

  const addableCountries = COUNTRIES.filter(
    (c) => c.iso3 !== 'IND' && !compareIso3s.includes(c.iso3)
  ).sort(
    (a, b) =>
      Number(Boolean(b.deepDive)) - Number(Boolean(a.deepDive)) || a.name.localeCompare(b.name)
  );

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#051619]/80 p-0 backdrop-blur-md sm:p-6">
      <div className="flex h-full w-full max-w-5xl flex-col overflow-hidden bg-[#0D2B30] text-[#F7F3EB] shadow-2xl sm:h-auto sm:max-h-[90vh] sm:rounded-3xl sm:border sm:border-[#F7F3EB]/18">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#F7F3EB]/12 px-5 py-4 sm:items-center sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F29F3D] text-[#071E22]">
              <Scale className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold sm:text-xl">Country Comparator</h2>
              <p className="text-xs text-[#B4C6C4] sm:text-sm">
                Compare up to 3 countries on timelines, INR costs, licensing &amp; PR pathways
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/70 p-2 text-[#B4C6C4] hover:text-[#F7F3EB]"
            aria-label="Close comparator"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F3EB]/10 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex gap-1 rounded-xl bg-[#071E22] p-1">
              {(['work', 'student', 'tourist'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                    mode === m
                      ? 'bg-[#F29F3D] text-[#071E22]'
                      : 'text-[#B4C6C4] hover:text-[#F7F3EB]'
                  }`}
                >
                  {m === 'work' ? 'Work by Job' : m}
                </button>
              ))}
            </div>

            {mode === 'work' && (
              <select
                value={profession}
                onChange={(e) => setProfession(e.target.value as ProfessionId)}
                className="rounded-xl border border-[#F7F3EB]/15 bg-[#071E22] px-3.5 py-2 text-xs font-semibold text-[#F7F3EB] outline-none focus:border-[#F29F3D]"
              >
                {(Object.keys(PROFESSION_META) as ProfessionId[]).map((pid) => (
                  <option key={pid} value={pid} className="bg-[#0D2B30] text-[#F7F3EB]">
                    {PROFESSION_META[pid].label}
                  </option>
                ))}
              </select>
            )}
          </div>

          {compareIso3s.length < 3 && (
            <div className="flex items-center gap-2">
              <select
                value={addValue}
                onChange={(e) => setAddValue(e.target.value)}
                className="max-w-[220px] rounded-xl border border-[#F7F3EB]/15 bg-[#071E22] px-3.5 py-2 text-xs font-semibold text-[#F7F3EB] outline-none"
              >
                <option value="">+ Add a country...</option>
                {addableCountries.map((c) => (
                  <option key={c.iso3} value={c.iso3} className="bg-[#0D2B30] text-[#F7F3EB]">
                    {c.name} {c.deepDive ? '★' : ''}
                  </option>
                ))}
              </select>
              <button
                disabled={!addValue}
                onClick={() => {
                  if (addValue) {
                    onAddCompare(addValue);
                    setAddValue('');
                  }
                }}
                className="flex items-center gap-1.5 rounded-xl bg-[#F29F3D] px-3.5 py-2 text-xs font-bold text-[#071E22] disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
          )}
        </div>

        {/* Comparison Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {selectedCountries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#F7F3EB]/20 p-12 text-center text-sm text-[#B4C6C4]">
              Add 2–3 countries above (for example: Germany, UK, Australia, or Canada) to compare
              them side-by-side.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {selectedCountries.map((c) => {
                const job = c.deepDive?.jobs.find((j) => j.professionId === profession);
                const student = c.deepDive?.student;

                return (
                  <div
                    key={c.iso3}
                    className="flex flex-col justify-between rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/80 p-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-2 border-b border-[#F7F3EB]/10 pb-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D2B30] text-xs font-bold text-[#F29F3D] ring-1 ring-[#F7F3EB]/12">
                            {c.iso2}
                          </span>
                          <div>
                            <button
                              onClick={() => {
                                onSelectCountry(c);
                                onClose();
                              }}
                              className="text-left font-display text-base font-bold text-[#F7F3EB] hover:text-[#F29F3D]"
                            >
                              {c.name}
                            </button>
                            <div className="text-xs text-[#B4C6C4]">
                              {getVisaEaseLabel(c.visaEase)}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveCompare(c.iso3)}
                          aria-label={`Remove ${c.name}`}
                          className="rounded-lg p-1.5 text-[#B4C6C4] hover:bg-[#0D2B30] hover:text-[#F7F3EB]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {mode === 'tourist' && (
                        <div className="space-y-2.5">
                          <Row label="Visa Status" value={getVisaEaseLabel(c.visaEase)} />
                          <Row label="Max Stay" value={c.maxStay} />
                          <Row
                            label="Tourist Fee (INR)"
                            value={c.touristFeeInr === 0 ? 'Free' : formatInr(c.touristFeeInr)}
                          />
                          <Row label="Processing Time" value={c.processingTime} />
                        </div>
                      )}

                      {mode === 'student' &&
                        (student ? (
                          <div className="space-y-2.5">
                            <Row label="Visa" value={student.visaName} />
                            <Row
                              label="Avg Timeline"
                              value={`${student.totalMonths[0]}–${student.totalMonths[1]} Months`}
                            />
                            <Row label="Tuition (INR)" value={student.tuitionRangeInr} />
                            <Row label="Proof of Funds" value={student.proofOfFunds} />
                            <Row label="Post-Study Work" value={student.postStudyWork} />
                            <Row label="PR Pathway" value={student.prPathway} />
                          </div>
                        ) : (
                          <p className="text-sm leading-relaxed text-[#B4C6C4]">
                            {c.generalStudentSummary}
                          </p>
                        ))}

                      {mode === 'work' &&
                        (job ? (
                          <div className="space-y-2.5">
                            <Row label="Demand for Indians" value={job.demandForIndians} />
                            <Row label="Visa Subclass" value={job.visaSubclasses.join(', ')} />
                            <Row
                              label="Avg Timeline"
                              value={`${job.totalMonths[0]}–${job.totalMonths[1]} Months`}
                            />
                            <Row label="Salary (INR)" value={job.avgSalaryInr} />
                            <Row
                              label="Licensing / Exams"
                              value={job.licensingAndExams.join('; ')}
                            />
                            <Row label="PR Path" value={job.prPathway} />
                          </div>
                        ) : (
                          <p className="text-sm leading-relaxed text-[#B4C6C4]">
                            No dedicated {PROFESSION_META[profession].shortLabel} track in {c.name}.{' '}
                            {c.generalWorkSummary}
                          </p>
                        ))}
                    </div>

                    <a
                      href={c.portals[0]?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#F29F3D] py-2.5 text-xs font-bold text-[#071E22] hover:opacity-90"
                    >
                      <span>Official Portal</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-xl bg-[#0D2B30] p-3">
    <div className="text-[11px] font-medium text-[#B4C6C4]">{label}</div>
    <div className="mt-1 text-sm font-semibold leading-snug text-[#F7F3EB]">{value}</div>
  </div>
);
