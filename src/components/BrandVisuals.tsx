import React from 'react';
import { UI_COPY, localizeCity } from '../i18n/translations';
import { CourtProject, LanguageMode } from '../types';

export const EbfLogo: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-label="Ethiopian Basketball Federation Crest">
    <defs>
      <linearGradient id="ebfShield" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0D8A4E" />
        <stop offset="50%" stopColor="#F4B400" />
        <stop offset="100%" stopColor="#D92D20" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="56" height="56" rx="14" fill="#0B1939" stroke="url(#ebfShield)" strokeWidth="3.5" />
    <circle cx="32" cy="32" r="17" fill="#F4B400" fillOpacity="0.16" stroke="#F4B400" strokeWidth="2.2" />
    <path d="M15 32H49" stroke="#F4B400" strokeWidth="1.8" />
    <path d="M32 15V49" stroke="#F4B400" strokeWidth="1.8" />
    <path d="M21 19C25 25 25 39 21 45" stroke="#0D8A4E" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M43 19C39 25 39 39 43 45" stroke="#D92D20" strokeWidth="2.2" strokeLinecap="round" />
    <polygon
      points="32,23 34.4,29.3 41,29.3 35.6,33.2 37.6,39.5 32,35.7 26.4,39.5 28.4,33.2 23,29.3 29.6,29.3"
      fill="#F4B400"
      stroke="#07122B"
      strokeWidth="1"
    />
  </svg>
);

export const ClubBadge: React.FC<{
  shortName: string;
  primary: string;
  secondary: string;
  size?: number;
}> = ({ shortName, primary, secondary, size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-label={shortName}>
    <path
      d="M20 2L36 8V20C36 29.5 29.2 35.8 20 38.5C10.8 35.8 4 29.5 4 20V8L20 2Z"
      fill={primary}
      stroke={secondary}
      strokeWidth="2.2"
    />
    <text
      x="20"
      y="23.5"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="9.5"
      fontWeight="800"
      fontFamily="Barlow Condensed, Noto Sans Ethiopic, Inter, sans-serif"
    >
      {shortName}
    </text>
  </svg>
);

export const HeroCourtBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 800 380"
    fill="none"
    style={{
      position: 'absolute',
      right: '-40px',
      bottom: '-20px',
      width: '68%',
      height: '100%',
      opacity: 0.22,
      pointerEvents: 'none',
    }}
  >
    <rect x="80" y="30" width="660" height="320" rx="12" stroke="#F4B400" strokeWidth="2.5" />
    <circle cx="410" cy="190" r="68" stroke="#F4B400" strokeWidth="2" />
    <path d="M80 95H225C275 95 315 137 315 190C315 243 275 285 225 285H80" stroke="#0D8A4E" strokeWidth="2.5" />
    <path d="M740 95H595C545 95 505 137 505 190C505 243 545 285 595 285H740" stroke="#D92D20" strokeWidth="2.5" />
    <line x1="410" y1="30" x2="410" y2="350" stroke="#F4B400" strokeWidth="2" strokeDasharray="6 6" />
  </svg>
);

export const RankingSparkline: React.FC<{ values: number[]; color?: string }> = ({
  values,
  color = '#F4B400',
}) => {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const pts = values
    .map((val, idx) => {
      const x = (idx / Math.max(1, values.length - 1)) * 120;
      const y = 34 - ((max - val) / span) * 26;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg width="124" height="40" viewBox="0 0 124 40" fill="none">
      <polyline points={pts} stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const EthiopiaCourtsMap: React.FC<{
  lang: LanguageMode;
  projects: CourtProject[];
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ lang, projects, selectedId, onSelect }) => {
  const t = UI_COPY[lang].development;

  return (
    <div
      style={{
        position: 'relative',
        background: 'linear-gradient(160deg, #07122B 0%, #0E234E 100%)',
        borderRadius: '14px',
        padding: '18px',
        border: '1px solid rgba(255,255,255,0.14)',
        minHeight: '320px',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ color: '#F4B400', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.05em' }}>
          {t.mapTitle}
        </span>
        <span style={{ color: '#94A3B8', fontSize: '0.74rem' }}>{t.mapHint}</span>
      </div>

      <svg viewBox="0 0 420 290" style={{ width: '100%', height: '260px' }}>
        <path
          d="M120 35 L185 20 L248 48 L295 85 L370 122 L392 162 L322 215 L258 242 L205 268 L142 252 L92 222 L52 178 L64 128 L88 82 Z"
          fill="#132B60"
          stroke="#2E4E96"
          strokeWidth="2.2"
        />
        <path d="M175 44 L112 95 L156 142 L154 202" stroke="#F4B400" strokeOpacity="0.28" strokeDasharray="4 4" strokeWidth="1.5" />
        <path d="M156 142 L252 132" stroke="#0D8A4E" strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1.5" />
        <path d="M156 142 L92 182" stroke="#0D8A4E" strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1.5" />

        {projects.map((p) => {
          const x = (p.lngPct / 100) * 420;
          const y = (p.latPct / 100) * 290;
          const active = p.id === selectedId;
          const color =
            p.status === 'Completed' ? '#10B981' : p.status === 'Under Construction' ? '#F4B400' : '#38BDF8';
          return (
            <g key={p.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(p.id)}>
              {active && <circle cx={x} cy={y} r="16" fill={color} fillOpacity="0.22" />}
              <circle
                cx={x}
                cy={y}
                r={active ? 8 : 6}
                fill={color}
                stroke="#FFFFFF"
                strokeWidth={active ? 2.4 : 1.5}
              />
              <text
                x={x + 11}
                y={y + 4}
                fill={active ? '#FFFFFF' : '#CBD5E1'}
                fontSize={active ? '11.5' : '10'}
                fontWeight={active ? '700' : '600'}
              >
                {localizeCity(p.city, lang)}
              </text>
            </g>
          );
        })}
      </svg>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.75rem', color: '#CBD5E1', marginTop: 4 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: 99, background: '#10B981' }} /> {t.completed}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: 99, background: '#F4B400' }} /> {t.underConstruction}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: 99, background: '#38BDF8' }} /> {t.fundedNext}
        </span>
      </div>
    </div>
  );
};
