import React, { useMemo } from 'react';
import { GeoBranch } from '../types/solar';
import {
  ARCHIPELAGO_LABELS,
  INDONESIA_LANDMASSES,
  MAP_SUN_POSITION,
  buildPolygonPathFromLatLng,
  getBranchMapPoint,
  getClampedLabelX,
  projectIndonesiaCoord
} from '../utils/indonesiaMapData';

interface IndonesiaSolarMapProps {
  branches: GeoBranch[];
  selectedBranch: GeoBranch;
  onSelectBranch: (branchId: string) => void;
  language: 'id' | 'en';
}

const getParallelLats = (language: 'id' | 'en') => [
  { lat: 5, label: language === 'id' ? '5°LU' : '5°N' },
  { lat: 0, label: language === 'id' ? '0° KHATULISTIWA' : '0° EQUATOR' },
  { lat: -5, label: language === 'id' ? '5°LS' : '5°S' },
  { lat: -10, label: language === 'id' ? '10°LS' : '10°S' }
];

const MERIDIAN_LNGS = [100, 110, 120, 130, 140];

export const IndonesiaSolarMap: React.FC<IndonesiaSolarMapProps> = ({
  branches,
  selectedBranch,
  onSelectBranch,
  language
}) => {
  const landmassPaths = useMemo(
    () =>
      INDONESIA_LANDMASSES.map((mass) => ({
        ...mass,
        paths: mass.rings.map((ring) => buildPolygonPathFromLatLng(ring))
      })),
    []
  );

  const projectedBranches = useMemo(
    () =>
      branches.map((branch) => ({
        branch,
        point: getBranchMapPoint(
          branch.id,
          branch.coordinates?.lat,
          branch.coordinates?.lng,
          branch.mapPos
        )
      })),
    [branches]
  );

  // Order nodes so unselected appear first and selected node sits cleanly on top
  const orderedBranches = useMemo(() => {
    const others = projectedBranches.filter((item) => item.branch.id !== selectedBranch.id);
    const active = projectedBranches.find((item) => item.branch.id === selectedBranch.id);
    return active ? [...others, active] : projectedBranches;
  }, [projectedBranches, selectedBranch.id]);

  const hqPoint = useMemo(() => {
    const hq = projectedBranches.find((item) => item.branch.id === 'geo-jkt-hq');
    return hq?.point ?? getBranchMapPoint('geo-jkt-hq', -6.1352, 106.8315);
  }, [projectedBranches]);

  const selectedPoint = useMemo(() => {
    const found = projectedBranches.find((item) => item.branch.id === selectedBranch.id);
    return (
      found?.point ??
      getBranchMapPoint(
        selectedBranch.id,
        selectedBranch.coordinates?.lat,
        selectedBranch.coordinates?.lng,
        selectedBranch.mapPos
      )
    );
  }, [projectedBranches, selectedBranch]);

  const tooltipX = getClampedLabelX(selectedPoint.x, 152, 900, 10);
  const placeTooltipBelow = selectedPoint.y < 76;
  const tooltipY = placeTooltipBelow ? selectedPoint.y + 34 : selectedPoint.y - 16;

  return (
    <svg
      viewBox="0 0 900 380"
      className="w-full h-auto rounded-2xl bg-[#CBEBFA] border border-sky-300/80 select-none shadow-md"
      role="img"
      aria-label={
        language === 'id'
          ? 'Peta Akurat Kepulauan Indonesia dan 15 Jaringan Kantor Cabang Prima Solar Energi'
          : 'Accurate Map of Indonesia Archipelago and 15 Prima Solar Energi Branch Locations'
      }
      data-testid="indonesia-accurate-map"
    >
      <defs>
        <linearGradient id="seaBackdrop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E0F5FF" />
          <stop offset="48%" stopColor="#B8E4FA" />
          <stop offset="100%" stopColor="#8BD1F4" />
        </linearGradient>

        <radialGradient id="sunlitOceanWash" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.88" />
          <stop offset="45%" stopColor="#FDE68A" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="indonesiaLandFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>

        <radialGradient id="mapSunOrb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="30%" stopColor="#FEF08A" stopOpacity="0.96" />
          <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>

        <filter id="coastalGlow" x="-8%" y="-8%" width="116%" height="116%">
          <feDropShadow dx="0" dy="1.4" stdDeviation="1.8" floodColor="#0369A1" floodOpacity="0.26" />
        </filter>
      </defs>

      {/* Bright Sunlit Tropical Ocean Backdrop */}
      <rect x="0" y="0" width="900" height="380" fill="url(#seaBackdrop)" />
      <circle
        cx={MAP_SUN_POSITION.x}
        cy={MAP_SUN_POSITION.y}
        r="240"
        fill="url(#sunlitOceanWash)"
      />

      {/* Geographic Parallels & Equator Line */}
      {getParallelLats(language).map(({ lat, label }) => {
        const { y } = projectIndonesiaCoord(lat, 95);
        const isEquator = lat === 0;
        return (
          <g key={`lat-${lat}`}>
            <line
              x1="0"
              y1={y}
              x2="900"
              y2={y}
              stroke={isEquator ? '#D97706' : '#0284C7'}
              strokeOpacity={isEquator ? 0.62 : 0.2}
              strokeWidth={isEquator ? 1.25 : 0.85}
              strokeDasharray={isEquator ? '6 4' : '3 5'}
            />
            <text
              x="10"
              y={y - 4}
              fill={isEquator ? '#92400E' : '#0369A1'}
              fillOpacity={isEquator ? 0.92 : 0.72}
              fontSize="8.5"
              fontWeight={isEquator ? '800' : '600'}
              letterSpacing="0.06em"
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* Geographic Meridians */}
      {MERIDIAN_LNGS.map((lng) => {
        const { x } = projectIndonesiaCoord(0, lng);
        return (
          <g key={`lng-${lng}`}>
            <line
              x1={x}
              y1="0"
              x2={x}
              y2="380"
              stroke="#0284C7"
              strokeOpacity="0.18"
              strokeWidth="0.85"
              strokeDasharray="3 5"
            />
            <text
              x={x + 4}
              y="14"
              fill="#0369A1"
              fillOpacity="0.78"
              fontSize="8"
              fontWeight="600"
            >
              {lng}°{language === 'id' ? 'BT' : 'E'}
            </text>
          </g>
        );
      })}

      {/* Neighboring Landmasses (Muted Light Context: Malay Peninsula, North Borneo, Timor-Leste, PNG) */}
      <g opacity="0.85">
        {landmassPaths
          .filter((item) => item.region === 'neighbor')
          .map((mass) =>
            mass.paths.map((d, idx) => (
              <path
                key={`${mass.id}-${idx}`}
                d={d}
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            ))
          )}
      </g>

      {/* Sovereign Indonesian Archipelago Coastlines */}
      <g filter="url(#coastalGlow)">
        {landmassPaths
          .filter((item) => item.region === 'indonesia')
          .map((mass) =>
            mass.paths.map((d, idx) => (
              <path
                key={`${mass.id}-${idx}`}
                d={d}
                fill="url(#indonesiaLandFill)"
                stroke="#ECFDF5"
                strokeOpacity="0.92"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            ))
          )}
      </g>

      {/* Subtle Archipelago Labels */}
      {ARCHIPELAGO_LABELS.map((item) => {
        const pos = projectIndonesiaCoord(item.lat, item.lng);
        const isSeaLabel = item.id === 'lbl-ntt' || item.id === 'lbl-maluku';
        return (
          <text
            key={item.id}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            fill={isSeaLabel ? '#0C4A6E' : '#F8FAFC'}
            fillOpacity={isSeaLabel ? 0.78 : 0.88}
            fontSize="8.5"
            fontWeight="800"
            letterSpacing="0.14em"
            className="pointer-events-none"
          >
            {item.label}
          </text>
        );
      })}

      {/* Network Connection Arcs from Jakarta HQ to Regional Branches */}
      {projectedBranches.map(({ branch, point }) => {
        if (branch.id === 'geo-jkt-hq') return null;
        const midX = (hqPoint.x + point.x) / 2;
        const dist = Math.hypot(point.x - hqPoint.x, point.y - hqPoint.y);
        const midY = (hqPoint.y + point.y) / 2 - Math.min(34, dist * 0.14);
        const isActive = branch.id === selectedBranch.id;

        return (
          <path
            key={`net-${branch.id}`}
            d={`M ${hqPoint.x} ${hqPoint.y} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${point.x} ${point.y}`}
            fill="none"
            stroke={isActive ? '#0369A1' : '#0284C7'}
            strokeOpacity={isActive ? 0.8 : 0.36}
            strokeWidth={isActive ? 1.7 : 1.05}
          />
        );
      })}

      {/* Animated Equatorial Solar Orb Over Celebes Sea */}
      <g transform={`translate(${MAP_SUN_POSITION.x}, ${MAP_SUN_POSITION.y})`}>
        <circle cx="0" cy="0" r="42" fill="url(#mapSunOrb)" className="animate-sun-corona" />
        <circle cx="0" cy="0" r="12.5" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.8" />
      </g>

      {/* Animated Sunbeam Ray from Solar Orb to Active Branch */}
      <line
        x1={MAP_SUN_POSITION.x}
        y1={MAP_SUN_POSITION.y}
        x2={selectedPoint.x}
        y2={selectedPoint.y}
        stroke="#D97706"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeOpacity="0.9"
        className="animate-energy-flow-fast"
      />
      <line
        x1={MAP_SUN_POSITION.x}
        y1={MAP_SUN_POSITION.y}
        x2={selectedPoint.x}
        y2={selectedPoint.y}
        stroke="#FEF08A"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="animate-energy-flow-fast"
      />

      {/* Interactive Branch Nodes */}
      {orderedBranches.map(({ branch, point }) => {
        const isSelected = branch.id === selectedBranch.id;
        const isHq = branch.id === 'geo-jkt-hq';
        return (
          <g
            key={branch.id}
            transform={`translate(${point.x}, ${point.y})`}
            onClick={() => onSelectBranch(branch.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectBranch(branch.id);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`${branch.city} (${branch.peakSunHours} PSH)`}
            className="cursor-pointer focus:outline-none"
          >
            {isSelected && (
              <circle
                cx="0"
                cy="0"
                r="16"
                fill="#F59E0B"
                fillOpacity="0.4"
                className="animate-sun-corona"
              />
            )}
            <circle
              cx="0"
              cy="0"
              r={isSelected ? 7.2 : isHq ? 5.5 : 4.4}
              fill={isSelected ? '#FACC15' : isHq ? '#EA580C' : '#0369A1'}
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
          </g>
        );
      })}

      {/* Active Branch Clamped Pill Badge */}
      <g
        transform={`translate(${tooltipX}, ${tooltipY})`}
        className="pointer-events-none"
      >
        <rect
          x="-76"
          y="-22"
          width="152"
          height="21"
          rx="6"
          fill="#FFFFFF"
          fillOpacity="0.96"
          stroke="#D97706"
          strokeWidth="1.4"
        />
        <text
          x="0"
          y="-8.5"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="10"
          fontWeight="800"
        >
          {selectedBranch.city.replace(/\s*\(.*\)$/, '')} · {selectedBranch.peakSunHours} PSH
        </text>
      </g>

      {/* Compact Cartographic Legend */}
      <g transform="translate(14, 344)">
        <rect
          x="0"
          y="0"
          width="278"
          height="22"
          rx="6"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#7DD3FC"
          strokeWidth="1"
        />
        <circle cx="14" cy="11" r="4" fill="#EA580C" />
        <text x="23" y="14.5" fill="#0F172A" fontSize="9" fontWeight="700">
          {language === 'id' ? 'Kantor Pusat' : 'Head Office'}
        </text>
        <circle cx="96" cy="11" r="4" fill="#0369A1" />
        <text x="105" y="14.5" fill="#0F172A" fontSize="9" fontWeight="700">
          {language === 'id' ? 'Cabang Resmi' : 'Branch'}
        </text>
        <circle cx="178" cy="11" r="4" fill="#FACC15" stroke="#B45309" strokeWidth="1" />
        <text x="187" y="14.5" fill="#92400E" fontSize="9" fontWeight="700">
          {language === 'id' ? 'Cabang Aktif' : 'Selected'}
        </text>
      </g>
    </svg>
  );
};
