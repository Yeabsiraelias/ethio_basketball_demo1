import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  Flame,
  Gamepad2,
  Moon,
  Search,
  Sun,
  Wifi,
} from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import { BranchId, LanguageMode } from '../types';

interface Props {
  activeBranch: BranchId;
  onSelectBranch: (b: BranchId) => void;
  lang: LanguageMode;
  onSetLang: (l: LanguageMode) => void;
  dark: boolean;
  onToggleDark: () => void;
  lowData: boolean;
  onToggleLowData: () => void;
  onOpenSearch: () => void;
}

export const ScoreTickerAndNav: React.FC<Props> = ({
  activeBranch,
  onSelectBranch,
  lang,
  onSetLang,
  dark,
  onToggleDark,
  lowData,
  onToggleLowData,
  onOpenSearch,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[lang];

  const PRIMARY_NAV: { id: BranchId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'competitions', label: t.nav.competitions },
    { id: 'national-teams', label: t.nav.nationalTeams },
    { id: 'news', label: t.nav.news },
    { id: 'rankings', label: t.nav.rankings },
    { id: 'about', label: t.nav.about },
  ];

  const MORE_NAV: { id: BranchId; label: string; icon: React.ReactNode }[] = [
    { id: '3x3', label: t.nav.tour3x3, icon: <Flame size={15} /> },
    { id: 'development', label: t.nav.development, icon: <Award size={15} /> },
    { id: 'esports', label: t.nav.esports, icon: <Gamepad2 size={15} /> },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeMoreItem = MORE_NAV.find((m) => m.id === activeBranch);

  return (
    <>
      {/* Top Dark Forest Green Utility Bar */}
      <div className="ebf-topbar">
        <div
          className="container-ebf"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 34,
            gap: 12,
          }}
        >
          <span style={{ letterSpacing: '0.06em', fontWeight: 700 }}>{t.topbarBrand}</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="hide-mobile" style={{ color: '#A3B8AE', fontWeight: 500 }}>
              {t.topbarPortal}
            </span>

            {/* Segmented EN | አማ */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 2,
                padding: 2,
                borderRadius: 6,
                background: 'rgba(255,255,255,0.08)',
              }}
            >
              <button
                onClick={() => onSetLang('en')}
                style={{
                  border: 'none',
                  borderRadius: 4,
                  padding: '2px 7px',
                  fontSize: '0.66rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  background: lang === 'en' ? '#FAD02C' : 'transparent',
                  color: lang === 'en' ? '#0B2218' : '#CBD5E1',
                }}
              >
                EN
              </button>
              <button
                onClick={() => onSetLang('am')}
                style={{
                  border: 'none',
                  borderRadius: 4,
                  padding: '2px 7px',
                  fontSize: '0.66rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  background: lang === 'am' ? '#FAD02C' : 'transparent',
                  color: lang === 'am' ? '#0B2218' : '#CBD5E1',
                }}
              >
                አማ
              </button>
            </div>

            <button
              onClick={onToggleDark}
              title={dark ? t.controls.themeLight : t.controls.themeDark}
              style={{
                background: 'transparent',
                border: 'none',
                color: dark ? '#FAD02C' : '#CBD5E1',
                cursor: 'pointer',
                display: 'inline-flex',
                padding: 3,
              }}
            >
              {dark ? <Sun size={13} /> : <Moon size={13} />}
            </button>

            <button
              onClick={onOpenSearch}
              title={t.controls.searchTitle}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#CBD5E1',
                cursor: 'pointer',
                display: 'inline-flex',
                padding: 3,
              }}
            >
              <Search size={13} />
            </button>

            <button
              onClick={onToggleLowData}
              title={lowData ? t.controls.liteOn : t.controls.liteOff}
              style={{
                background: 'transparent',
                border: 'none',
                color: lowData ? '#4ADE80' : '#94A3B8',
                cursor: 'pointer',
                display: 'inline-flex',
                padding: 3,
              }}
            >
              <Wifi size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Main White Editorial Navbar */}
      <header className="ebf-header">
        <div
          className="container-ebf"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            minHeight: 62,
            flexWrap: 'wrap',
          }}
        >
          {/* Minimalist Basketball Line-Art Crest + Stacked Wordmark */}
          <button
            onClick={() => onSelectBranch('home')}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: 0,
              textAlign: 'left',
            }}
          >
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <circle cx="18" cy="18" r="15" stroke="var(--ebf-blue)" strokeWidth="1.8" />
              <path d="M3 18H33" stroke="var(--ebf-blue)" strokeWidth="1.4" />
              <path d="M18 3V33" stroke="var(--ebf-blue)" strokeWidth="1.4" />
              <path d="M8 7C13 13 13 23 8 29" stroke="var(--ebf-blue)" strokeWidth="1.4" />
              <path d="M28 7C23 13 23 23 28 29" stroke="var(--ebf-blue)" strokeWidth="1.4" />
            </svg>
            <div>
              <div
                className="font-display"
                style={{
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  lineHeight: 0.95,
                  letterSpacing: '0.03em',
                  color: 'var(--text-heading)',
                }}
              >
                {t.brandTitle}
              </div>
              <div
                style={{
                  fontSize: '0.64rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: 'var(--text-secondary)',
                  marginTop: 2,
                }}
              >
                {t.brandSub}
              </div>
            </div>
          </button>

          {/* Centered Uppercase Nav Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
            {PRIMARY_NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectBranch(item.id);
                  setMoreOpen(false);
                }}
                className={`ebf-nav-link ${activeBranch === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}

            <div ref={moreRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`ebf-nav-link ${activeMoreItem ? 'active' : ''}`}
                aria-expanded={moreOpen}
              >
                <span>{activeMoreItem ? activeMoreItem.label : t.nav.more}</span>
                <ChevronDown size={13} />
              </button>

              {moreOpen && (
                <div
                  className="ebf-card"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    minWidth: 205,
                    padding: 6,
                    zIndex: 50,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  {MORE_NAV.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectBranch(item.id);
                        setMoreOpen(false);
                      }}
                      style={{
                        width: '100%',
                        justifyContent: 'flex-start',
                        padding: '9px 10px',
                        borderRadius: 8,
                        border: 'none',
                        background: activeBranch === item.id ? 'var(--ebf-blue-soft)' : 'transparent',
                        color: activeBranch === item.id ? 'var(--ebf-blue)' : 'var(--text-secondary)',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Forest-Green CTA Button */}
          <button
            onClick={() => onSelectBranch('competitions')}
            className="ebf-btn-primary hide-mobile"
            style={{ padding: '9px 15px' }}
          >
            {t.gameCenterBtn} <ArrowUpRight size={14} />
          </button>
        </div>
      </header>
    </>
  );
};
