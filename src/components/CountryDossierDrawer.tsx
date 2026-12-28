import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  Calculator,
  Calendar,
  CheckCircle2,
  Circle,
  ExternalLink,
  GraduationCap,
  Info,
  Printer,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { CountryVisaProfile, ProfessionId } from '../types/visa';
import { PROFESSION_META } from '../types/visa';
import {
  computeBackwardsTimeline,
  formatInr,
  getOfficialDomainBadge,
  getVisaEaseLabel,
} from '../utils/formatters';

interface CountryDossierDrawerProps {
  country: CountryVisaProfile;
  onClose: () => void;
  isCompared: boolean;
  onToggleCompare: (iso3: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklistItem: (itemKey: string) => void;
  initialProfession?: ProfessionId;
}

type DrawerTab = 'overview' | 'student' | 'work' | 'cost-checklist';

export const CountryDossierDrawer: React.FC<CountryDossierDrawerProps> = ({
  country,
  onClose,
  isCompared,
  onToggleCompare,
  checkedItems,
  onToggleChecklistItem,
  initialProfession,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>(country.deepDive ? 'work' : 'overview');
  const [selectedJobId, setSelectedJobId] = useState<ProfessionId>(
    initialProfession && country.deepDive?.jobs.some((j) => j.professionId === initialProfession)
      ? initialProfession
      : (country.deepDive?.jobs[0]?.professionId ?? 'software-engineer')
  );
  const [targetMonth, setTargetMonth] = useState('2027-09');
  const [costMode, setCostMode] = useState<'tourist' | 'student' | 'work'>(
    country.deepDive ? 'student' : 'tourist'
  );
  const [includeFamily, setIncludeFamily] = useState(false);
  const [showScamTips, setShowScamTips] = useState(false);

  useEffect(() => {
    if (country.deepDive) {
      if (initialProfession && country.deepDive.jobs.some((j) => j.professionId === initialProfession)) {
        setSelectedJobId(initialProfession);
        setActiveTab('work');
      } else {
        setSelectedJobId(country.deepDive.jobs[0]?.professionId ?? 'software-engineer');
      }
    } else {
      setActiveTab('overview');
      setCostMode('tourist');
    }
  }, [country, initialProfession]);

  const activeJob = useMemo(() => {
    if (!country.deepDive) return undefined;
    return (
      country.deepDive.jobs.find((j) => j.professionId === selectedJobId) ??
      country.deepDive.jobs[0]
    );
  }, [country, selectedJobId]);

  const checklistContext = useMemo(() => {
    if (costMode === 'student' && country.deepDive) {
      return {
        scopeKey: `${country.iso3}::student`,
        title: `${country.name} — Student Visa Checklist`,
        items: country.deepDive.student.checklist,
      };
    }
    if (costMode === 'work' && activeJob) {
      return {
        scopeKey: `${country.iso3}::work::${activeJob.professionId}`,
        title: `${country.name} — ${activeJob.title}`,
        items: activeJob.checklist,
      };
    }
    return {
      scopeKey: `${country.iso3}::tourist`,
      title: `${country.name} — Tourist / Visitor Checklist`,
      items: country.touristDocuments,
    };
  }, [country, costMode, activeJob]);

  const completedCount = checklistContext.items.filter(
    (_, idx) => checkedItems[`${checklistContext.scopeKey}::${idx}`]
  ).length;

  const costBreakdown = useMemo(() => {
    const familyMult = includeFamily ? 1.85 : 1;
    if (costMode === 'student' && country.deepDive) {
      const c = country.deepDive.student.costEstimate;
      return {
        visaFee: Math.round(c.visaFeeInr * (includeFamily ? 2 : 1)),
        vacService: Math.round(c.vacServiceInr * (includeFamily ? 1.6 : 1)),
        insurance: Math.round(c.insuranceInr * familyMult),
        proofOfFunds: Math.round(c.proofOfFundsInr * (includeFamily ? 1.45 : 1)),
        notes: c.notes,
      };
    }
    if (costMode === 'work' && activeJob) {
      const c = activeJob.costEstimate;
      return {
        visaFee: Math.round(c.visaFeeInr * (includeFamily ? 2 : 1)),
        vacService: Math.round(c.vacServiceInr * (includeFamily ? 1.5 : 1)),
        insurance: Math.round(c.insuranceInr * familyMult),
        proofOfFunds: Math.round(c.proofOfFundsInr * (includeFamily ? 1.5 : 1)),
        notes: c.notes,
      };
    }
    return {
      visaFee: Math.round(country.touristFeeInr * (includeFamily ? 2 : 1)),
      vacService: country.visaEase === 'embassy' ? (includeFamily ? 6000 : 3000) : 0,
      insurance: includeFamily ? 4500 : 2500,
      proofOfFunds: includeFamily ? 350000 : 200000,
      notes: 'Estimated for a 10–14 day trip from India (excludes flights & hotels).',
    };
  }, [country, costMode, activeJob, includeFamily]);

  const totalOutOfPocket =
    costBreakdown.visaFee + costBreakdown.vacService + costBreakdown.insurance;

  const studentComputedStages = useMemo(() => {
    if (!country.deepDive) return [];
    return computeBackwardsTimeline(targetMonth, country.deepDive.student.stages);
  }, [country, targetMonth]);

  const jobComputedStages = useMemo(() => {
    if (!activeJob) return [];
    return computeBackwardsTimeline(targetMonth, activeJob.stages);
  }, [activeJob, targetMonth]);

  const officialPortal = country.portals[0];

  return (
    <aside className="print-only-panel fixed inset-0 z-50 flex flex-col bg-[#0D2B30] text-[#F7F3EB] lg:inset-x-auto lg:bottom-6 lg:right-6 lg:top-[100px] lg:z-30 lg:w-[580px] lg:rounded-3xl lg:border lg:border-[#F7F3EB]/18 lg:bg-[#0D2B30]/97 lg:shadow-[0_-18px_50px_rgba(4,16,18,0.85)] lg:backdrop-blur-xl">
      {/* Mobile Native Back Bar (< 1024px) */}
      <div className="no-print flex items-center justify-between border-b border-[#F7F3EB]/12 px-4 py-3 lg:hidden">
        <button
          onClick={onClose}
          className="flex items-center gap-2 rounded-xl bg-[#071E22] px-3.5 py-2 text-xs font-bold text-[#F7F3EB]"
        >
          <ArrowLeft className="h-4 w-4 text-[#F29F3D]" />
          <span>Back to Globe</span>
        </button>
        {country.iso3 !== 'IND' && (
          <button
            onClick={() => onToggleCompare(country.iso3)}
            className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              isCompared
                ? 'border-[#F29F3D] bg-[#F29F3D] text-[#071E22]'
                : 'border-[#F7F3EB]/18 bg-[#071E22] text-[#F7F3EB]'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            <span>{isCompared ? 'Compared' : 'Compare'}</span>
          </button>
        )}
      </div>

      {/* Spacious Header */}
      <div className="border-b border-[#F7F3EB]/12 px-5 pb-4 pt-4 lg:px-6 lg:pb-5 lg:pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 lg:gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#071E22] font-display text-sm font-bold text-[#F29F3D] ring-1 ring-[#F7F3EB]/15 lg:h-12 lg:w-12 lg:text-base">
              {country.iso2}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-bold tracking-tight text-[#F7F3EB] lg:text-2xl">
                  {country.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    country.visaEase === 'visa-free'
                      ? 'bg-[#52B788]/18 text-[#52B788]'
                      : 'bg-[#F29F3D]/18 text-[#F29F3D]'
                  }`}
                >
                  {country.iso3 === 'IND' ? 'Origin Hub' : getVisaEaseLabel(country.visaEase)}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#B4C6C4] lg:mt-1 lg:text-sm">
                {country.region} · {country.maxStay}
              </p>
            </div>
          </div>

          <div className="no-print hidden shrink-0 items-center gap-2 lg:flex">
            {country.iso3 !== 'IND' && (
              <button
                onClick={() => onToggleCompare(country.iso3)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  isCompared
                    ? 'border-[#F29F3D] bg-[#F29F3D] text-[#071E22]'
                    : 'border-[#F7F3EB]/18 bg-[#071E22]/70 text-[#F7F3EB] hover:border-[#F29F3D]/60'
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close country panel"
              className="rounded-xl border border-[#F7F3EB]/15 bg-[#071E22]/60 p-2 text-[#B4C6C4] transition hover:text-[#F7F3EB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 2x2 Grid on Mobile (All 4 visible at once, zero horizontal scroll!) | Single row on Desktop */}
        <div className="no-print mt-4 grid grid-cols-2 gap-2 lg:mt-5 lg:flex lg:gap-1.5">
          {[
            { id: 'overview' as const, label: 'Overview', icon: Info },
            { id: 'student' as const, label: 'Student', icon: GraduationCap },
            { id: 'work' as const, label: 'Work by Job', icon: Briefcase },
            { id: 'cost-checklist' as const, label: 'Cost & Checklist', icon: Calculator },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition lg:justify-start lg:px-3.5 lg:py-2 ${
                  active
                    ? 'bg-[#F29F3D] text-[#071E22]'
                    : 'bg-[#071E22]/70 text-[#B4C6C4] hover:bg-[#13383F] hover:text-[#F7F3EB]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Spacious Scrollable Body */}
      <div className="flex-1 space-y-6 overflow-y-auto px-5 pb-10 pt-5 lg:px-6 lg:py-6">
        {/* TAB 1: OVERVIEW, PORTALS & TOURIST */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Clean 3-Stat Row: 2+1 spacious grid on mobile (zero truncation!), 3-col on desktop */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatCard
                label="Tourist Fee"
                value={country.touristFeeInr === 0 ? 'Free' : formatInr(country.touristFeeInr)}
                sub={country.touristFeeLocal}
              />
              <StatCard label="Processing" value={country.processingTime} sub="Typical average" />
              <div className="col-span-2 sm:col-span-1">
                <StatCard
                  label="Flight / Region"
                  value={
                    country.deepDive?.flightHoursFromIndia.split('(')[0].trim() ?? country.region
                  }
                  sub={country.deepDive ? 'Approx. flight from India' : 'World region'}
                />
              </div>
            </div>

            {country.deepDive && (
              <div className="rounded-2xl border border-[#52B788]/30 bg-[#52B788]/10 p-4 text-sm leading-relaxed text-[#F7F3EB]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#52B788]">
                  Indian Corridor Insight
                </div>
                <p className="mt-1.5">{country.deepDive.indianDiasporaNote}</p>
              </div>
            )}

            {/* Official vs Authorized VAC vs Third-Party Portals */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                  <ShieldCheck className="h-4 w-4 text-[#52B788]" /> Where to Apply (Official vs.
                  Third-Party)
                </h3>
                <button
                  onClick={() => setShowScamTips((s) => !s)}
                  className="no-print flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F29F3D]/40 bg-[#F29F3D]/10 px-3 py-1 text-xs font-medium text-[#F29F3D] hover:bg-[#F29F3D]/20"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {showScamTips ? 'Hide Alert' : 'Scam Shield'}
                </button>
              </div>

              {showScamTips && (
                <div className="rounded-2xl border border-[#F29F3D]/45 bg-[#F29F3D]/12 p-4 text-sm leading-relaxed text-[#F7F3EB]">
                  <strong className="text-[#F29F3D]">Scam-Avoidance Tip: </strong>
                  {country.deepDive?.scamWarning ??
                    'Always verify the official government domain before paying. Never pay upfront cash for guaranteed job visas.'}
                </div>
              )}

              <div className="space-y-2.5">
                {country.portals.map((portal) => (
                  <a
                    key={`${portal.tier}-${portal.name}`}
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-4 transition hover:border-[#F29F3D]/60"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            portal.tier === 'official'
                              ? 'bg-[#52B788]/18 text-[#52B788]'
                              : portal.tier === 'authorized-vac'
                                ? 'bg-[#F29F3D]/18 text-[#F29F3D]'
                                : 'bg-[#F7F3EB]/12 text-[#B4C6C4]'
                          }`}
                        >
                          {portal.tier === 'official'
                            ? 'Official Government'
                            : portal.tier === 'authorized-vac'
                              ? 'Authorized Partner (VAC)'
                              : 'Third-Party Concierge'}
                        </span>
                        <span className="break-all text-xs text-[#B4C6C4]">
                          {getOfficialDomainBadge(portal.url)}
                        </span>
                      </div>
                      <div className="mt-1.5 text-sm font-semibold text-[#F7F3EB]">
                        {portal.name}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#B4C6C4]">
                        {portal.notes}
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#F29F3D]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Tourist Documents */}
            <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/70 p-5">
              <h3 className="text-sm font-bold text-[#F7F3EB]">
                Tourist &amp; Visitor Requirements
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#F7F3EB]/90">
                {country.touristDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F29F3D]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-[#0D2B30] p-3.5 text-xs leading-relaxed text-[#B4C6C4]">
                <strong className="text-[#F7F3EB]">India Tip:</strong> {country.indiaSpecificTip}
              </div>
            </div>

            {/* Other Visas */}
            {country.deepDive?.otherVisas && country.deepDive.otherVisas.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                  Digital Nomad, Spouse &amp; PR Options
                </h3>
                <div className="space-y-2.5">
                  {country.deepDive.otherVisas.map((ov, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/70 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#F7F3EB]">{ov.name}</span>
                        <span className="rounded-full bg-[#F7F3EB]/10 px-2.5 py-0.5 text-xs font-medium text-[#F29F3D]">
                          {ov.type}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#B4C6C4]">
                        {ov.eligibility}
                      </p>
                      <div className="mt-2 text-xs font-medium text-[#52B788]">
                        Duration: {ov.duration}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: STUDENT VISA */}
        {activeTab === 'student' && (
          <div className="space-y-6">
            {!country.deepDive ? (
              <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-6 text-sm leading-relaxed text-[#B4C6C4]">
                <h3 className="text-base font-bold text-[#F7F3EB]">
                  Student Visa Overview — {country.name}
                </h3>
                <p className="mt-3">{country.generalStudentSummary}</p>
                {officialPortal && (
                  <a
                    href={officialPortal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F29F3D] px-4 py-2.5 text-xs font-bold text-[#071E22]"
                  >
                    Visit Official Portal <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ) : (
              <>
                <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-[#B4C6C4]">Student Visa</div>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-[#F7F3EB]">
                        {country.deepDive.student.visaName}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#F29F3D]/18 px-3.5 py-1 text-xs font-bold text-[#F29F3D]">
                      Avg {country.deepDive.student.totalMonths[0]}–
                      {country.deepDive.student.totalMonths[1]} Months
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <InfoTile
                      label="Intake Windows"
                      value={country.deepDive.student.intakes.join(' · ')}
                    />
                    <InfoTile
                      label="Tuition Range (INR)"
                      value={country.deepDive.student.tuitionRangeInr}
                    />
                    <InfoTile
                      label="Proof of Funds"
                      value={country.deepDive.student.proofOfFunds}
                    />
                    <InfoTile
                      label="Post-Study Work"
                      value={country.deepDive.student.postStudyWork}
                    />
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                        Required Exams
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {country.deepDive.student.exams.map((ex, i) => (
                          <span
                            key={i}
                            className="rounded-full border border-[#F7F3EB]/15 bg-[#0D2B30] px-3 py-1 text-xs font-medium text-[#F7F3EB]"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                        Prerequisites
                      </div>
                      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#F7F3EB]/90">
                        {country.deepDive.student.prerequisites.map((p, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#52B788]" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-[#52B788]/25 bg-[#52B788]/10 p-3.5 text-sm leading-relaxed">
                      <span className="font-semibold text-[#52B788]">PR Pathway: </span>
                      <span className="text-[#F7F3EB]">{country.deepDive.student.prPathway}</span>
                    </div>
                  </div>
                </div>

                {/* Backwards Intake Planner */}
                <TimelineSection
                  title="Backwards Intake Planner"
                  dateLabel="Target Arrival"
                  targetMonth={targetMonth}
                  onChangeTargetMonth={setTargetMonth}
                  stages={studentComputedStages}
                />
              </>
            )}
          </div>
        )}

        {/* TAB 3: WORK / JOB VISAS BY PROFESSION */}
        {activeTab === 'work' && (
          <div className="space-y-6">
            {!country.deepDive ? (
              <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-6 text-sm leading-relaxed text-[#B4C6C4]">
                <h3 className="text-base font-bold text-[#F7F3EB]">
                  Work Visa Overview — {country.name}
                </h3>
                <p className="mt-3">{country.generalWorkSummary}</p>
              </div>
            ) : (
              <>
                {/* Spacious Profession Selector: 2-column grid on mobile, wrap on desktop */}
                <div>
                  <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                    Select a Top Indian Job Track in {country.name}
                  </div>
                  <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-wrap">
                    {country.deepDive.jobs.map((job) => {
                      const active = activeJob?.professionId === job.professionId;
                      return (
                        <button
                          key={job.professionId}
                          onClick={() => setSelectedJobId(job.professionId)}
                          className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition lg:py-2 ${
                            active
                              ? 'border-[#F29F3D] bg-[#F29F3D] text-[#071E22]'
                              : 'border-[#F7F3EB]/15 bg-[#071E22]/70 text-[#F7F3EB] hover:border-[#F29F3D]/50'
                          }`}
                        >
                          {PROFESSION_META[job.professionId].shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeJob && (
                  <>
                    <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#F7F3EB]">
                            {activeJob.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#B4C6C4]">
                            {activeJob.sponsorshipRequired
                              ? 'Employer sponsorship required'
                              : 'Direct or self-sponsored pathway available'}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#52B788]/18 px-3 py-1 text-xs font-bold text-[#52B788]">
                          {activeJob.demandForIndians} Demand
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <InfoTile
                          label="Visa Subclasses"
                          value={activeJob.visaSubclasses.join(' · ')}
                        />
                        <InfoTile
                          label="Typical Salary"
                          value={activeJob.avgSalaryLocal}
                          sub={activeJob.avgSalaryInr}
                        />
                      </div>

                      <div className="mt-5 space-y-4">
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                            Licensing, Exams &amp; Credentialing from India
                          </div>
                          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#F7F3EB]/90">
                            {activeJob.licensingAndExams.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F29F3D]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#B4C6C4]">
                            Prerequisites
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#B4C6C4]">
                            {activeJob.prerequisites.join(' · ')}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#52B788]/25 bg-[#52B788]/10 p-3.5 text-sm leading-relaxed">
                          <span className="font-semibold text-[#52B788]">PR Pathway: </span>
                          <span className="text-[#F7F3EB]">{activeJob.prPathway}</span>
                        </div>
                      </div>
                    </div>

                    <TimelineSection
                      title={`Average Timeline (${activeJob.totalMonths[0]}–${activeJob.totalMonths[1]} Months)`}
                      dateLabel="Target Start"
                      targetMonth={targetMonth}
                      onChangeTargetMonth={setTargetMonth}
                      stages={jobComputedStages}
                    />
                  </>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 4: INTERACTIVE INR COST ESTIMATOR & PERSISTENT CHECKLIST */}
        {activeTab === 'cost-checklist' && (
          <div className="space-y-6">
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-1 rounded-xl bg-[#071E22] p-1">
                {(['tourist', 'student', 'work'] as const).map((m) => {
                  const disabled = m !== 'tourist' && !country.deepDive;
                  return (
                    <button
                      key={m}
                      disabled={disabled}
                      onClick={() => setCostMode(m)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                        costMode === m
                          ? 'bg-[#F29F3D] text-[#071E22]'
                          : disabled
                            ? 'cursor-not-allowed text-[#B4C6C4]/35'
                            : 'text-[#B4C6C4] hover:text-[#F7F3EB]'
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setIncludeFamily((f) => !f)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  includeFamily
                    ? 'border-[#52B788] bg-[#52B788]/18 text-[#52B788]'
                    : 'border-[#F7F3EB]/15 bg-[#071E22]/70 text-[#F7F3EB]'
                }`}
              >
                {includeFamily ? 'Applicant + Spouse' : 'Single Applicant'}
              </button>
            </div>

            {/* INR Cost Breakdown */}
            <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#F7F3EB]">Estimated INR Cost Breakdown</h3>
                <span className="rounded-full bg-[#F29F3D]/18 px-3 py-1 text-xs font-bold text-[#F29F3D]">
                  Upfront: {formatInr(totalOutOfPocket)}
                </span>
              </div>
              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#B4C6C4]">Official Visa Fee</span>
                  <span className="shrink-0 font-semibold text-[#F7F3EB]">
                    {formatInr(costBreakdown.visaFee)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#B4C6C4]">VAC / SEVIS / APS / Licensing</span>
                  <span className="shrink-0 font-semibold text-[#F7F3EB]">
                    {formatInr(costBreakdown.vacService)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#B4C6C4]">Mandatory Health Insurance / IHS</span>
                  <span className="shrink-0 font-semibold text-[#F7F3EB]">
                    {formatInr(costBreakdown.insurance)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-[#F7F3EB]/12 pt-3">
                  <span className="font-semibold text-[#F7F3EB]">
                    Proof of Funds / Blocked Account / GIC
                  </span>
                  <span className="shrink-0 font-bold text-[#52B788]">
                    {formatInr(costBreakdown.proofOfFunds)}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#B4C6C4]">{costBreakdown.notes}</p>
            </div>

            {/* Persistent Checklist */}
            <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#F7F3EB]">{checklistContext.title}</h3>
                  <p className="mt-0.5 text-xs text-[#B4C6C4]">
                    {completedCount} of {checklistContext.items.length} completed · auto-saved
                  </p>
                </div>
                <button
                  onClick={() => window.print()}
                  className="no-print flex items-center gap-1.5 rounded-xl bg-[#F29F3D] px-3.5 py-2 text-xs font-bold text-[#071E22] hover:opacity-90"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / PDF</span>
                </button>
              </div>

              <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[#0D2B30]">
                <div
                  className="h-full rounded-full bg-[#52B788] transition-all duration-300"
                  style={{
                    width: `${
                      checklistContext.items.length
                        ? Math.round((completedCount / checklistContext.items.length) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>

              <div className="mt-4 space-y-2.5">
                {checklistContext.items.map((item, idx) => {
                  const key = `${checklistContext.scopeKey}::${idx}`;
                  const done = Boolean(checkedItems[key]);
                  return (
                    <button
                      key={key}
                      onClick={() => onToggleChecklistItem(key)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                        done
                          ? 'border-[#52B788]/40 bg-[#52B788]/10 text-[#B4C6C4]'
                          : 'border-[#F7F3EB]/10 bg-[#0D2B30]/80 text-[#F7F3EB] hover:border-[#F29F3D]/50'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#52B788]" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#B4C6C4]" />
                      )}
                      <span className={done ? 'line-through' : ''}>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Calm Footer Verification Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F7F3EB]/10 pt-4 text-xs text-[#B4C6C4]">
          <span>Curated 2026 data · Confirm final fees on official portal.</span>
          {officialPortal && (
            <a
              href={officialPortal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#F29F3D] hover:underline"
            >
              Official Portal <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
};

const StatCard: React.FC<{ label: string; value: string; sub: string }> = ({
  label,
  value,
  sub,
}) => (
  <div className="h-full rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-4">
    <div className="text-xs font-medium text-[#B4C6C4]">{label}</div>
    <div className="mt-1 text-base font-bold leading-snug text-[#F7F3EB]">{value}</div>
    <div className="mt-1 text-xs leading-snug text-[#B4C6C4]/85">{sub}</div>
  </div>
);

const InfoTile: React.FC<{ label: string; value: string; sub?: string }> = ({
  label,
  value,
  sub,
}) => (
  <div className="rounded-xl border border-[#F7F3EB]/10 bg-[#0D2B30] p-3.5">
    <div className="text-xs font-medium text-[#B4C6C4]">{label}</div>
    <div className="mt-1 text-sm font-semibold leading-snug text-[#F7F3EB]">{value}</div>
    {sub && <div className="mt-0.5 text-xs text-[#52B788]">{sub}</div>}
  </div>
);

const TimelineSection: React.FC<{
  title: string;
  dateLabel: string;
  targetMonth: string;
  onChangeTargetMonth: (val: string) => void;
  stages: ReturnType<typeof computeBackwardsTimeline>;
}> = ({ title, dateLabel, targetMonth, onChangeTargetMonth, stages }) => (
  <div className="rounded-2xl border border-[#F7F3EB]/12 bg-[#071E22]/75 p-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-sm font-bold text-[#F7F3EB]">
        <Calendar className="h-4 w-4 text-[#F29F3D]" />
        <span>{title}</span>
      </div>
      <label className="flex items-center gap-2 text-xs text-[#B4C6C4]">
        <span>{dateLabel}:</span>
        <input
          type="month"
          value={targetMonth}
          onChange={(e) => onChangeTargetMonth(e.target.value)}
          className="rounded-lg border border-[#F7F3EB]/20 bg-[#0D2B30] px-2.5 py-1 text-xs font-semibold text-[#F7F3EB] outline-none focus:border-[#F29F3D]"
        />
      </label>
    </div>

    <div className="mt-4 flex h-2.5 gap-1.5 overflow-hidden rounded-full bg-[#0D2B30] p-0.5">
      {stages.map((s, idx) => (
        <div
          key={s.phase}
          style={{
            flex: s.durationWeeks[0] + s.durationWeeks[1],
            backgroundColor: idx === 0 ? '#F29F3D' : idx === 1 ? '#52B788' : '#E0CEAD',
          }}
          className="rounded-full"
        />
      ))}
    </div>

    <div className="mt-4 space-y-3">
      {stages.map((stage, idx) => (
        <div
          key={stage.phase}
          className="rounded-xl border border-[#F7F3EB]/10 bg-[#0D2B30] p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#F7F3EB]">
              {idx + 1}. {stage.phase}
            </span>
            <span className="rounded-full bg-[#071E22] px-2.5 py-0.5 text-xs font-medium text-[#F29F3D]">
              {stage.startLabel} → {stage.endLabel}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#B4C6C4]">{stage.description}</p>
        </div>
      ))}
    </div>
  </div>
);
