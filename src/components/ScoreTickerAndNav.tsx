import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  ChevronDown,
  Gamepad2,
  Moon,
  Newspaper,
  Search,
  Sun,
  Wifi,
} from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import { BranchId, LanguageMode } from '../types';
import { EbfLogo } from './BrandVisuals';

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
    { id: '3x3', label: t.nav.tour3x3 },
  ];

  const MORE_NAV: { id: BranchId; label: string; icon: React.ReactNode }[] = [
    { id: 'news', label: t.nav.news, icon: <Newspaper size={15} /> },
    { id: 'rankings', label: t.nav.rankings, icon: <BarChart3 size={15} /> },
    { id: 'development', label: t.nav.development, icon: <Award size={15} /> },
    { id: 'esports', label: t.nav.esports, icon: <Gamepad2 size={15} /> },
    { id: 'about', label: t.nav.about, icon: <BookOpen size={15} /> },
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
    <header className="ebf-header">
      <div
        className="container-ebf"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          minHeight: 60,
          flexWrap: 'wrap',
          paddingTop: 8,
          paddingBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <button
            onClick={() => onSelectBranch('home')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: 0,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <EbfLogo size={26} />
            </div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  lineHeight: 1.1,
                  color: 'var(--text-heading)',
                }}
              >
                {t.brandTitle}
              </div>
              <div
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  marginTop: 1,
                }}
              >
                {t.brandSub}
              </div>
            </div>
          </button>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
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
                    top: 'calc(100% + 8px)',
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
                      className={`ebf-nav-link ${activeBranch === item.id ? 'active' : ''}`}
                      style={{
                        width: '100%',
                        justifyContent: 'flex-start',
                        padding: '9px 10px',
                        textTransform: 'none',
                        letterSpacing: '0.01em',
                        fontSize: '0.84rem',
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
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 2,
              padding: 3,
              borderRadius: 8,
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
            }}
          >
            <button
              onClick={() => onSetLang('en')}
              style={{
                border: 'none',
                borderRadius: 6,
                padding: '4px 8px',
                fontSize: '0.68rem',
                fontWeight: 800,
                cursor: 'pointer',
                background: lang === 'en' ? 'var(--ebf-blue)' : 'transparent',
                color: lang === 'en' ? '#FFFFFF' : 'var(--text-muted)',
              }}
            >
              EN
            </button>
            <button
              onClick={() => onSetLang('am')}
              style={{
                border: 'none',
                borderRadius: 6,
                padding: '4px 8px',
                fontSize: '0.68rem',
                fontWeight: 800,
                cursor: 'pointer',
                background: lang === 'am' ? 'var(--ebf-blue)' : 'transparent',
                color: lang === 'am' ? '#FFFFFF' : 'var(--text-muted)',
              }}
            >
              አማ
            </button>
          </div>

          <button
            onClick={onToggleDark}
            aria-label={dark ? t.controls.themeLight : t.controls.themeDark}
            title={dark ? t.controls.themeLight : t.controls.themeDark}
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              border: '1px solid var(--border)',
              background: 'var(--bg-surface)',
              color: dark ? '#FBBF24' : 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={onOpenSearch}
            aria-label={t.controls.searchTitle}
            title={t.controls.searchTitle}
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              border: '1px solid var(--border)',
              background: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Search size={15} />
          </button>

          <button
            onClick={onToggleLowData}
            aria-label={lowData ? t.controls.liteOn : t.controls.liteOff}
            title={lowData ? t.controls.liteOn : t.controls.liteOff}
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              border: lowData ? '1px solid #10B981' : '1px solid var(--border)',
              background: lowData ? 'rgba(16, 185, 129, 0.14)' : 'var(--bg-surface)',
              color: lowData ? '#10B981' : 'var(--text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Wifi size={15} />
          </button>
        </div>
      </div>
    </header>
  );
};
