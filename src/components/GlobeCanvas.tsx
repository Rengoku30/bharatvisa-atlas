import React, { useEffect, useMemo, useRef, useState } from 'react';
import Globe from 'globe.gl';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import type {
  CountryVisaProfile,
  GlobeLens,
  ProfessionId,
  PurposeFilter,
  SmartPresetId,
} from '../types/visa';
import {
  COUNTRIES,
  INDIA_ORIGIN,
  matchesSmartPreset,
  resolveCountryFromGeoFeature,
} from '../data';
import { getVisaEaseLabel } from '../utils/formatters';

interface GlobeCanvasProps {
  selectedCountry: CountryVisaProfile | null;
  onSelectCountry: (country: CountryVisaProfile) => void;
  lens: GlobeLens;
  selectedProfession: ProfessionId;
  purposeFilter: PurposeFilter;
  smartPreset: SmartPresetId;
  autoRotate: boolean;
  resetSignal: number;
  onOpenExploreFallback: () => void;
}

interface GeoFeature {
  id?: string | number;
  properties?: { name?: string };
  geometry: unknown;
  type: string;
}

// Distinct, readable cartographic palette (zero AI-blue)
const CANVAS_BG = '#071E22';
const OCEAN_HEX = '#0B282E';
const INDIA_ORIGIN_HEX = '#F29F3D'; // Sunshade Amber (India origin)
const SELECTED_HEX = '#E76F51'; // Terracotta Coral (Clicked / Selected country)
const FILTER_MATCH_HEX = '#C782B3'; // Dusty Amethyst (Profession / Quick-Filter match)
const FILTER_HIGH_HEX = 'rgba(199, 130, 179, 0.92)';
const FILTER_MED_HEX = 'rgba(199, 130, 179, 0.58)';
const SAGE_HEX = '#52B788';

function getPolygonColor(
  country: CountryVisaProfile | undefined,
  selectedIso3: string | null,
  hoveredIso3: string | null,
  lens: GlobeLens,
  selectedProfession: ProfessionId,
  purposeFilter: PurposeFilter,
  smartPreset: SmartPresetId
): string {
  if (!country) return 'rgba(247, 243, 235, 0.07)';
  if (country.iso3 === selectedIso3) return SELECTED_HEX;
  if (country.iso3 === 'IND') return INDIA_ORIGIN_HEX;
  if (country.iso3 === hoveredIso3) return 'rgba(231, 111, 81, 0.78)';

  // Active Quick-Lens preset -> distinct Dusty Amethyst (#C782B3)
  if (smartPreset !== 'none') {
    return matchesSmartPreset(country, smartPreset)
      ? FILTER_HIGH_HEX
      : 'rgba(247, 243, 235, 0.09)';
  }

  // Active Profession filter -> distinct Dusty Amethyst (#C782B3) intensity tiers
  if (lens === 'profession') {
    const job = country.deepDive?.jobs.find((j) => j.professionId === selectedProfession);
    if (!job) return 'rgba(247, 243, 235, 0.09)';
    if (job.demandForIndians === 'Very High') return FILTER_HIGH_HEX;
    if (job.demandForIndians === 'High') return FILTER_MED_HEX;
    return 'rgba(199, 130, 179, 0.34)';
  }

  // Active Purpose filter
  if (lens === 'purpose') {
    if (purposeFilter === 'student') {
      if (country.deepDive?.student.lowTuition) return FILTER_HIGH_HEX;
      if (country.deepDive) return FILTER_MED_HEX;
      return 'rgba(247, 243, 235, 0.09)';
    }
    if (purposeFilter === 'work') {
      return country.deepDive ? FILTER_HIGH_HEX : 'rgba(247, 243, 235, 0.09)';
    }
    if (purposeFilter === 'pr-nomad') {
      if (country.deepDive?.fastPr) return FILTER_HIGH_HEX;
      if (
        country.deepDive?.otherVisas.some(
          (v) => v.type === 'Digital Nomad' || v.type === 'PR / Golden Visa'
        )
      ) {
        return FILTER_MED_HEX;
      }
      return 'rgba(247, 243, 235, 0.09)';
    }
  }

  // Default: Visa Ease in calm cartographic tones
  switch (country.visaEase) {
    case 'visa-free':
      return 'rgba(82, 183, 136, 0.84)'; // Botanical Sage
    case 'voa':
      return 'rgba(242, 159, 61, 0.74)'; // Warm Sunshade Amber
    case 'evisa':
      return 'rgba(224, 206, 173, 0.56)'; // Warm Parchment Sand
    case 'embassy':
      return 'rgba(180, 198, 196, 0.24)'; // Soft Muted Slate-Sage
  }
}

export const GlobeCanvas: React.FC<GlobeCanvasProps> = ({
  selectedCountry,
  onSelectCountry,
  lens,
  selectedProfession,
  purposeFilter,
  smartPreset,
  autoRotate,
  resetSignal,
  onOpenExploreFallback,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const globeRef = useRef<any>(null);
  const [hoveredIso3, setHoveredIso3] = useState<string | null>(null);
  const [webglError, setWebglError] = useState(false);

  const geoFeatures = useMemo<GeoFeature[]>(() => {
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    const fc = feature(topo, topo.objects.countries);
    return (fc.features as unknown as GeoFeature[]).filter((f) => String(f.id) !== '010');
  }, []);

  const arcsData = useMemo(() => {
    const targets: CountryVisaProfile[] = [];
    if (selectedCountry && selectedCountry.iso3 !== 'IND') {
      targets.push(selectedCountry);
    } else if (smartPreset !== 'none') {
      targets.push(
        ...COUNTRIES.filter((c) => c.iso3 !== 'IND' && matchesSmartPreset(c, smartPreset)).slice(
          0,
          10
        )
      );
    } else if (lens === 'profession') {
      targets.push(
        ...COUNTRIES.filter((c) =>
          c.deepDive?.jobs.some((j) => j.professionId === selectedProfession)
        ).slice(0, 8)
      );
    } else {
      const showcase = ['USA', 'GBR', 'DEU', 'CAN', 'AUS', 'ARE', 'SGP', 'JPN'];
      targets.push(...COUNTRIES.filter((c) => showcase.includes(c.iso3)));
    }

    return targets.map((t) => ({
      startLat: INDIA_ORIGIN.lat,
      startLng: INDIA_ORIGIN.lng,
      endLat: t.lat,
      endLng: t.lng,
      country: t,
      isSelected: selectedCountry?.iso3 === t.iso3,
      isFiltered: smartPreset !== 'none' || lens === 'profession',
    }));
  }, [selectedCountry, lens, selectedProfession, smartPreset]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setWebglError(true);
        return;
      }

      const globe = new Globe(el, {
        animateIn: true,
        rendererConfig: { antialias: true, alpha: true, preserveDrawingBuffer: true },
      })
        .backgroundColor(CANVAS_BG)
        .showAtmosphere(true)
        .atmosphereColor('#96B9B5')
        .atmosphereAltitude(0.18)
        .showGraticules(true)
        .polygonsData(geoFeatures)
        .polygonStrokeColor(() => '#071E22')
        .polygonSideColor(() => 'rgba(247, 243, 235, 0.14)')
        .polygonAltitude(0.012)
        .polygonsTransitionDuration(280)
        // Clean origin pulse ring at New Delhi (no white cylinders!)
        .ringsData([{ lat: INDIA_ORIGIN.lat, lng: INDIA_ORIGIN.lng }])
        .ringColor(() => INDIA_ORIGIN_HEX)
        .ringMaxRadius(4.0)
        .ringPropagationSpeed(1.5)
        .ringRepeatPeriod(1700)
        .arcColor((d: object) => {
          const arc = d as { isSelected: boolean; isFiltered: boolean };
          if (arc.isSelected) return [INDIA_ORIGIN_HEX, SELECTED_HEX];
          if (arc.isFiltered) return [INDIA_ORIGIN_HEX, FILTER_MATCH_HEX];
          return ['rgba(242, 159, 61, 0.78)', 'rgba(82, 183, 136, 0.38)'];
        })
        .arcDashLength(0.42)
        .arcDashGap(0.24)
        .arcDashAnimateTime(2600)
        .arcStroke((d: object) => ((d as { isSelected: boolean }).isSelected ? 0.95 : 0.45));

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mat = globe.globeMaterial() as any;
      if (mat && mat.color) {
        mat.color.set(OCEAN_HEX);
        if (mat.emissive) {
          mat.emissive.set('#071E22');
          mat.emissiveIntensity = 0.5;
        }
        mat.shininess = 14;
      }

      globe.pointOfView({ lat: 24, lng: 64, altitude: 2.15 }, 0);

      const controls = globe.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.45;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 145;
      controls.maxDistance = 480;

      const resize = () => {
        if (!el) return;
        globe.width(el.clientWidth).height(el.clientHeight);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const canvas = el.querySelector('canvas');
      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglError(true);
      };
      canvas?.addEventListener('webglcontextlost', onContextLost);

      globeRef.current = globe;

      return () => {
        ro.disconnect();
        canvas?.removeEventListener('webglcontextlost', onContextLost);
        globe._destructor?.();
        el.innerHTML = '';
        globeRef.current = null;
      };
    } catch {
      setWebglError(true);
    }
  }, [geoFeatures]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const selectedIso3 = selectedCountry?.iso3 ?? null;

    globe
      .polygonCapColor((feat: object) => {
        const c = resolveCountryFromGeoFeature(feat as GeoFeature);
        return getPolygonColor(
          c,
          selectedIso3,
          hoveredIso3,
          lens,
          selectedProfession,
          purposeFilter,
          smartPreset
        );
      })
      .polygonAltitude((feat: object) => {
        const c = resolveCountryFromGeoFeature(feat as GeoFeature);
        if (!c) return 0.008;
        if (c.iso3 === selectedIso3) return 0.06;
        if (c.iso3 === hoveredIso3) return 0.032;
        if (c.iso3 === 'IND') return 0.028;
        if (
          smartPreset !== 'none' &&
          matchesSmartPreset(c, smartPreset)
        ) {
          return 0.024;
        }
        if (
          lens === 'profession' &&
          c.deepDive?.jobs.some((j) => j.professionId === selectedProfession)
        ) {
          return 0.024;
        }
        return 0.012;
      })
      .polygonLabel((feat: object) => {
        const c = resolveCountryFromGeoFeature(feat as GeoFeature);
        if (!c) return '';
        const badge = c.iso3 === 'IND' ? 'Origin Hub' : getVisaEaseLabel(c.visaEase);
        const deepTag = c.deepDive ? ' · Deep-Dive' : '';
        const accentColor =
          c.iso3 === selectedIso3
            ? SELECTED_HEX
            : smartPreset !== 'none' || lens === 'profession'
              ? FILTER_MATCH_HEX
              : c.visaEase === 'visa-free'
                ? SAGE_HEX
                : INDIA_ORIGIN_HEX;
        return `
          <div style="background:#0D2B30;border:1px solid rgba(247,243,235,0.22);color:#F7F3EB;padding:10px 14px;border-radius:12px;font-family:Inter,sans-serif;box-shadow:0 12px 28px rgba(4,16,18,0.65);">
            <div style="font-weight:700;font-size:13px;color:#F7F3EB;">${c.name}</div>
            <div style="font-size:12px;color:${accentColor};margin-top:3px;font-weight:600;">${badge}${deepTag}</div>
            <div style="font-size:11px;color:#B4C6C4;margin-top:2px;">${c.maxStay} · ${c.processingTime}</div>
          </div>
        `;
      })
      .onPolygonHover((feat: object | null) => {
        if (!feat) {
          setHoveredIso3(null);
          if (containerRef.current) containerRef.current.style.cursor = 'grab';
          return;
        }
        const c = resolveCountryFromGeoFeature(feat as GeoFeature);
        setHoveredIso3(c?.iso3 ?? null);
        if (containerRef.current) containerRef.current.style.cursor = c ? 'pointer' : 'grab';
      })
      .onPolygonClick((feat: object) => {
        const c = resolveCountryFromGeoFeature(feat as GeoFeature);
        if (c && c.iso3 !== 'IND') {
          onSelectCountry(c);
        }
      })
      .arcsData(arcsData);
  }, [
    selectedCountry,
    hoveredIso3,
    lens,
    selectedProfession,
    purposeFilter,
    smartPreset,
    arcsData,
    onSelectCountry,
  ]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || !selectedCountry) return;
    const isDesktop = window.innerWidth >= 1024;
    globe.pointOfView(
      {
        lat: selectedCountry.lat,
        lng: selectedCountry.lng + (isDesktop ? 18 : 0),
        altitude: selectedCountry.isMicrostate ? 1.55 : 1.85,
      },
      950
    );
  }, [selectedCountry]);

  useEffect(() => {
    if (resetSignal === 0) return;
    const globe = globeRef.current;
    if (!globe) return;
    globe.pointOfView({ lat: 24, lng: 64, altitude: 2.15 }, 900);
  }, [resetSignal]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    const controls = globe.controls();
    controls.autoRotate = autoRotate && !selectedCountry && !hoveredIso3;
  }, [autoRotate, selectedCountry, hoveredIso3]);

  if (webglError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#071E22] p-6 text-center text-[#F7F3EB]">
        <div className="max-w-md rounded-2xl border border-[#F7F3EB]/15 bg-[#0D2B30] p-8 shadow-2xl">
          <h2 className="font-display text-xl font-bold">3D Globe View Paused</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#B4C6C4]">
            WebGL is currently unavailable in this browser context. You can explore all 195
            countries, student timelines, and job-by-profession visas in the directory.
          </p>
          <button
            onClick={onOpenExploreFallback}
            className="mt-5 rounded-xl bg-[#F29F3D] px-5 py-2.5 text-sm font-bold text-[#071E22] transition hover:opacity-90"
          >
            Browse All 195 Countries
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="no-print h-full w-full select-none bg-[#071E22]"
      aria-label="Interactive 3D Global Visa Globe"
    />
  );
};
