import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Compass,
  Flame,
  Gamepad2,
  Globe,
  Newspaper,
  Search,
  Trophy,
  Users,
  Wifi,
} from 'lucide-react';
import { CLUBS, GAMES } from '../data/ethiopiaData';
import { BranchId, GameMatch, LanguageMode } from '../types';
import { ClubBadge, EbfLogo } from './BrandVisuals';

interface Props {
  activeBranch: BranchId;
  onSelectBranch: (b: BranchId) => void;
  lang: LanguageMode;
  onToggleLang: () => void;
  lowData: boolean;
  onToggleLowData: () => void;
  onOpenSearch: () => void;
  onSelectGame: (g: GameMatch) => void;
}

const NAV_ITEMS: { id: BranchId; en: string; am: string; icon: React.ReactNode }[] = [
  { id: 'home', en: 'Home', am: 'መነሻ', icon: <Compass size={15} /> },
  { id: 'competitions', en: 'Competitions', am: 'ውድድሮች', icon: <Trophy size={15} /> },
  { id: 'national-teams', en: 'National Teams', am: 'ብሔራዊ ቡድኖች', icon: <Users size={15} /> },
  { id: '3x3', en: '3x3 Ethiopia', am: '3x3 ኢትዮጵያ', icon: <Flame size={15} /> },
  { id: 'rankings', en: 'Rankings', am: 'ደረጃዎች', icon: <BarChart3 size={15} /> },
  { id: 'news', en: 'News & Watch', am: 'ዜና እና ሚዲያ', icon: <Newspaper size={15} /> },
  { id: 'development', en: 'Development & Courts', am: 'ልማት እና ሜዳዎች', icon: <Award size={15} /> },
  { id: 'esports', en: 'eFIBA Ethiopia', am: 'ኢ-ስፖርት', icon: <Gamepad2 size={15} /> },
  { id: 'about', en: 'About EBF & Docs', am: 'ስለ ፌዴሬሽኑ', icon: <BookOpen size={15} /> },
];

export const ScoreTickerAndNav: React.FC<Props> = ({
  activeBranch,
  onSelectBranch,
  lang,
  onToggleLang,
  lowData,
  onToggleLowData,
  onOpenSearch,
  onSelectGame,
}) => {
  const [tickerFilter, setTickerFilter] = useState<'ALL' | GameMatch['category']>('ALL');

  const visibleGames =
    tickerFilter === 'ALL' ? GAMES : GAMES.filter((g) => g.category === tickerFilter);

  const getClub = (id: string) => CLUBS.find((c) => c.id === id);

  return (
    <>
      {/* Top FIBA-style Scoreboard Strip */}
      <div className="ebf-ticker-bar">
        <div
          className="container-ebf"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            paddingTop: '8px',
            paddingBottom: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <Calendar size={14} color="#F4B400" />
            <span className="font-display" style={{ fontWeight: 700, fontSize: '0.86rem', color: '#F4B400' }}>
              {lang === 'am' ? 'የጨዋታ ማዕከል' : 'MATCH CENTER'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }} className="hide-mobile">
            {(['ALL', 'Premier League', 'National Team', 'Women', 'Youth U18'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setTickerFilter(cat)}
                style={{
                  border: 'none',
                  borderRadius: 6,
                  padding: '3px 8px',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: tickerFilter === cat ? '#F4B400' : 'rgba(255,255,255,0.08)',
                  color: tickerFilter === cat ? '#07122B' : '#CBD5E1',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            className="no-scrollbar"
            style={{
              display: 'flex',
              gap: '10px',
              overflowX: 'auto',
              flex: 1,
              paddingBottom: 2,
            }}
          >
            {visibleGames.map((g) => {
              const home = getClub(g.homeTeamId);
              const away = getClub(g.awayTeamId);
              return (
                <button
                  key={g.id}
                  onClick={() => onSelectGame(g)}
                  style={{
                    flexShrink: 0,
                    background: g.status === 'LIVE' ? 'rgba(217, 45, 32, 0.16)' : 'rgba(255,255,255,0.05)',
                    border:
                      g.status === 'LIVE'
                        ? '1px solid rgba(255, 59, 48, 0.5)'
                        : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    padding: '6px 10px',
                    color: '#F8FAFC',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    textAlign: 'left',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.68rem', color: '#CBD5E1' }}>
                      {g.status === 'LIVE' && <span className="live-dot" />}
                      <span style={{ fontWeight: 700, color: g.status === 'LIVE' ? '#FCA5A5' : '#94A3B8' }}>
                        {g.quarterOrTime}
                      </span>
                      <span>· {g.city}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2, fontSize: '0.8rem', fontWeight: 700 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        {home && (
                          <ClubBadge
                            shortName={home.shortName}
                            primary={home.primaryColor}
                            secondary={home.secondaryColor}
                            size={18}
                          />
                        )}
                        {home?.shortName}
                      </span>
                      <span style={{ color: '#F4B400' }}>
                        {g.status === 'UPCOMING' ? 'vs' : `${g.homeScore} - ${g.awayScore}`}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        {away?.shortName}
                        {away && (
                          <ClubBadge
                            shortName={away.shortName}
                            primary={away.primaryColor}
                            secondary={away.secondaryColor}
                            size={18}
                          />
                        )}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Sticky Header & Branches Bar */}
      <header className="ebf-header">
        <div
          className="container-ebf"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            paddingTop: 10,
            paddingBottom: 8,
          }}
        >
          <button
            onClick={() => onSelectBranch('home')}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: 0,
              textAlign: 'left',
            }}
          >
            <EbfLogo size={42} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '0.04em' }}>
                  ETHIOPIA BASKETBALL
                </span>
                <span
                  className="fiba-slant"
                  style={{
                    background: '#0D8A4E',
                    color: '#FFFFFF',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '2px 9px',
                  }}
                >
                  FIBA ZONE 5
                </span>
              </div>
              <div style={{ fontSize: '0.73rem', color: '#CBD5E1' }}>
                {lang === 'am'
                  ? 'የኢትዮጵያ ቅርጫት ኳስ ፌዴሬሽን · ከ1949 ጀምሮ የፊባ አባል'
                  : 'Ethiopian Basketball Federation (EBF) · FIBA Member Since 1949'}
              </div>
            </div>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={onOpenSearch}
              className="ebf-btn-outline"
              style={{
                borderColor: 'rgba(255,255,255,0.22)',
                color: '#E2E8F0',
                padding: '7px 12px',
                fontSize: '0.82rem',
              }}
              title="Search clubs, players, news, docs"
            >
              <Search size={15} />
              <span className="hide-mobile">{lang === 'am' ? 'ፈልግ' : 'Search'}</span>
            </button>

            <button
              onClick={onToggleLowData}
              style={{
                background: lowData ? '#0D8A4E' : 'rgba(255,255,255,0.1)',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 8,
                padding: '7px 10px',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
              title="Low-Bandwidth Data-Saver Mode for slow mobile networks"
            >
              <Wifi size={14} />
              <span className="hide-mobile">{lowData ? 'Lite Data: ON' : 'Lite Data'}</span>
            </button>

            <button
              onClick={onToggleLang}
              style={{
                background: 'rgba(244, 180, 0, 0.16)',
                color: '#F4B400',
                border: '1px solid rgba(244, 180, 0, 0.45)',
                borderRadius: 8,
                padding: '7px 11px',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Globe size={14} />
              {lang === 'en' ? 'EN / አማ' : 'አማ / EN'}
            </button>
          </div>
        </div>

        {/* All FIBA Branches Navigation Strip */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(4, 11, 28, 0.42)',
          }}
        >
          <div
            className="container-ebf no-scrollbar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              overflowX: 'auto',
              paddingTop: 6,
              paddingBottom: 6,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectBranch(item.id)}
                className={`ebf-nav-btn ${activeBranch === item.id ? 'active' : ''}`}
              >
                {item.icon}
                <span>{lang === 'am' ? item.am : item.en}</span>
              </button>
            ))}
          </div>
        </div>
      </header>
    </>
  );
};
