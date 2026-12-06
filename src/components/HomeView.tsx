import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Info,
  Share2,
} from 'lucide-react';
import { CLUBS, GAMES, NEWS_ARTICLES } from '../data/ethiopiaData';
import {
  UI_COPY,
  localizeArticle,
  localizeClub,
  localizeGame,
} from '../i18n/translations';
import { BranchId, GameMatch, LanguageMode, NewsArticle } from '../types';
import { ClubBadge, EbfLogo } from './BrandVisuals';

interface Props {
  lang: LanguageMode;
  onNavigate: (b: BranchId) => void;
  onSelectGame: (g: GameMatch) => void;
  onSelectArticle: (a: NewsArticle) => void;
}

function getRecentForm(streak: string, wins: number, losses: number): ('W' | 'L')[] {
  const count = Math.min(5, Math.max(1, parseInt(streak.slice(1), 10) || 1));
  const lastType: 'W' | 'L' = streak.startsWith('L') ? 'L' : 'W';
  const otherType: 'W' | 'L' = lastType === 'W' ? 'L' : 'W';
  const arr: ('W' | 'L')[] = [];
  for (let i = 0; i < 5 - count; i++) {
    arr.push(i === 0 && wins >= losses ? 'W' : otherType);
  }
  for (let i = 0; i < count; i++) {
    arr.push(lastType);
  }
  return arr.slice(-5);
}

const NEWS_CARD_IMAGES = [
  '/images/news-team.jpg',
  '/images/news-women.jpg',
  '/images/news-youth.jpg',
];

export const HomeView: React.FC<Props> = ({ lang, onNavigate, onSelectGame, onSelectArticle }) => {
  const [gameFilter, setGameFilter] = useState<'ALL' | 'FINAL' | 'UPCOMING'>('ALL');
  const [division, setDivision] = useState<'Men Premier' | 'Women Premier'>('Men Premier');
  const [copied, setCopied] = useState(false);

  const t = UI_COPY[lang].home;
  const tc = UI_COPY[lang].competitions;

  // Pick National Team (n1), Women's Basketball (n4), and Youth/Grassroots (n2) for the 3 visual feature cards
  const visualArticleIndices = [0, 3, 1];
  const featuredArticles = visualArticleIndices.map((idx, pos) => ({
    raw: NEWS_ARTICLES[idx],
    loc: localizeArticle(NEWS_ARTICLES[idx], lang),
    image: NEWS_CARD_IMAGES[pos],
  }));

  const filteredGames = GAMES.filter((g) => {
    if (gameFilter === 'ALL') return true;
    return g.status === gameFilter;
  }).slice(0, 3);

  const standings = CLUBS.filter((c) => c.division === division).map((c) => localizeClub(c, lang));
  const divisionLabel = division === 'Men Premier' ? t.menPremier : t.womenPremier;

  const handleShare = async () => {
    const shareData = {
      title: `${t.headerTitle} – ${divisionLabel}`,
      text: `${t.headerTitle} (${divisionLabel})`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 60 }}>
      {/* 1. FULL-BLEED EDITORIAL HERO BANNER */}
      <section
        style={{
          position: 'relative',
          backgroundColor: '#0A1F16',
          backgroundImage: `linear-gradient(90deg, #0A1F16 0%, #0A1F16 36%, rgba(10, 31, 22, 0.78) 60%, rgba(10, 31, 22, 0.16) 100%), url('/images/hero-dunk.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <div className="container-ebf" style={{ paddingTop: 56, paddingBottom: 64, position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: 540 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#FAD02C',
                marginBottom: 14,
              }}
            >
              <span style={{ width: 22, height: 2, background: '#FAD02C', display: 'inline-block' }} />
              {t.heroEyebrow}
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.4rem)',
                fontWeight: 800,
                lineHeight: 0.94,
                margin: '0 0 18px',
                textTransform: 'uppercase',
                letterSpacing: '0.01em',
              }}
            >
              <span style={{ display: 'block', color: '#FFFFFF' }}>{t.heroLine1}</span>
              <span style={{ display: 'block', color: '#FAD02C' }}>{t.heroLine2}</span>
            </h1>

            <p
              style={{
                fontSize: '0.98rem',
                lineHeight: 1.58,
                color: '#D5E2DB',
                margin: '0 0 26px',
                maxWidth: 430,
              }}
            >
              {t.heroSub}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button className="ebf-btn-gold" onClick={() => onNavigate('national-teams')}>
                {t.heroCtaPrimary} <ArrowRight size={15} />
              </button>
              <button
                onClick={() => onNavigate('competitions')}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.34)',
                  borderRadius: 7,
                  padding: '11px 20px',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {t.heroCtaSecondary}
              </button>
            </div>
          </div>
        </div>

        {/* Ethiopian Tricolor Bottom Stripe */}
        <div className="tricolor-bar">
          <div style={{ background: '#147A4B' }} />
          <div style={{ background: '#FAD02C' }} />
          <div style={{ background: '#D92D20' }} />
        </div>
      </section>

      {/* MAIN CONTENT FLOW */}
      <div className="container-ebf" style={{ display: 'flex', flexDirection: 'column', gap: 44, paddingTop: 34 }}>
        {/* 2. GAME CENTER STRIP */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="live-dot" />
              <h2 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)', textTransform: 'uppercase' }}>
                {t.gameCenterTitle}
              </h2>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: 5,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  fontSize: '0.66rem',
                  fontWeight: 800,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                {t.gameCenterLiveTag}
              </span>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(
                [
                  { id: 'ALL', label: t.filterAllGames },
                  { id: 'FINAL', label: t.filterFinal },
                  { id: 'UPCOMING', label: t.filterUpcoming },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  onClick={() => setGameFilter(f.id)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 7,
                    border: gameFilter === f.id ? '1px solid var(--ebf-green)' : '1px solid var(--border)',
                    background: gameFilter === f.id ? 'var(--ebf-green)' : 'var(--bg-card)',
                    color: gameFilter === f.id ? '#FFFFFF' : 'var(--text-secondary)',
                    fontWeight: 700,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filteredGames.map((rawG) => {
              const g = localizeGame(rawG, lang);
              const rawHome = CLUBS.find((c) => c.id === g.homeTeamId);
              const rawAway = CLUBS.find((c) => c.id === g.awayTeamId);
              const home = rawHome ? localizeClub(rawHome, lang) : undefined;
              const away = rawAway ? localizeClub(rawAway, lang) : undefined;
              const isLive = g.status === 'LIVE';
              const isUpcoming = g.status === 'UPCOMING';

              return (
                <div
                  key={g.id}
                  className="ebf-card ebf-card-hover"
                  style={{ padding: '16px 18px', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 12 }}
                  onClick={() => onSelectGame(rawG)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem' }}>
                    <span style={{ fontWeight: 700, color: isLive ? '#EF4444' : 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      {isLive && <span className="live-dot-red" />}
                      {g.quarterOrTime}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{g.city}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        {home && (
                          <ClubBadge shortName={home.shortName} primary={home.primaryColor} secondary={home.secondaryColor} size={24} />
                        )}
                        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-heading)' }}>{home?.name}</span>
                      </div>
                      <span className="tabular-nums" style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-heading)' }}>
                        {isUpcoming ? '—' : g.homeScore}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        {away && (
                          <ClubBadge shortName={away.shortName} primary={away.primaryColor} secondary={away.secondaryColor} size={24} />
                        )}
                        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-heading)' }}>{away?.name}</span>
                      </div>
                      <span className="tabular-nums" style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-heading)' }}>
                        {isUpcoming ? '—' : g.awayScore}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. AROUND THE GAME · LATEST NEWS (3-CARD EDITORIAL PHOTO GRID) */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ebf-blue)', marginBottom: 4 }}>
                {t.aroundGame}
              </div>
              <h2 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, margin: 0, lineHeight: 0.95, color: 'var(--text-heading)', textTransform: 'uppercase' }}>
                {t.latestNewsCaps}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('news')}
              className="ebf-btn-outline"
              style={{ padding: '8px 14px' }}
            >
              {t.allNewsBtn} <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid-3">
            {featuredArticles.map(({ raw, loc, image }) => (
              <article
                key={raw.id}
                className="ebf-card ebf-card-hover"
                style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                onClick={() => onSelectArticle(raw)}
              >
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', background: '#0B2218' }}>
                  <img
                    src={image}
                    alt={loc.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '16px 18px 20px', flex: 1 }}>
                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--ebf-blue)',
                      marginBottom: 6,
                    }}
                  >
                    {loc.category}
                  </div>
                  <h3
                    className="font-display"
                    style={{
                      margin: 0,
                      fontSize: '1.35rem',
                      fontWeight: 800,
                      lineHeight: 1.06,
                      textTransform: 'uppercase',
                      color: 'var(--text-heading)',
                    }}
                  >
                    {loc.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. LEAGUE TABLE · EBF LIVE STANDINGS */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ebf-blue)', marginBottom: 4 }}>
                {t.leagueTableEyebrow}
              </div>
              <h2 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, margin: 0, lineHeight: 0.95, color: 'var(--text-heading)', textTransform: 'uppercase' }}>
                {t.headerTitle}
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              {(['Men Premier', 'Women Premier'] as const).map((div) => (
                <button
                  key={div}
                  onClick={() => setDivision(div)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 7,
                    border: division === div ? '1px solid var(--ebf-green)' : '1px solid var(--border)',
                    background: division === div ? 'var(--ebf-green)' : 'var(--bg-card)',
                    color: division === div ? '#FFFFFF' : 'var(--text-secondary)',
                    fontWeight: 700,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                  }}
                >
                  {div === 'Men Premier' ? t.menPremier : t.womenPremier}
                </button>
              ))}

              <button
                onClick={handleShare}
                className="ebf-btn-outline"
                style={{ padding: '7px 12px', fontSize: '0.76rem' }}
              >
                {copied ? <Check size={14} /> : <Share2 size={14} />}
                {copied ? t.copied : t.share}
              </button>
            </div>
          </div>

          <div className="ebf-card" style={{ overflow: 'hidden' }}>
            <div
              style={{
                padding: '14px 18px',
                background: '#0B2218',
                color: '#FFFFFF',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <EbfLogo size={30} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.leagueName}</div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#FAD02C' }}>
                    {divisionLabel}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, fontSize: '0.84rem', color: '#FAD02C' }}>{t.round14}</div>
                <div style={{ fontSize: '0.72rem', color: '#A3B8AE' }}>{t.season2026}</div>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="ebf-table">
                <thead>
                  <tr>
                    <th style={{ width: 42 }}>{t.colRank}</th>
                    <th>{t.colTeam}</th>
                    <th style={{ textAlign: 'center' }}>{t.colGp}</th>
                    <th style={{ textAlign: 'center' }}>{t.colW}</th>
                    <th style={{ textAlign: 'center' }}>{t.colL}</th>
                    <th style={{ textAlign: 'center' }}>{t.colDiff}</th>
                    <th className="hide-mobile" style={{ textAlign: 'center' }}>{t.colForm}</th>
                    <th style={{ textAlign: 'right' }}>{t.colPts}</th>
                  </tr>
                </thead>
                <tbody>
                  {standings.map((team, idx) => {
                    const diff = team.pf - team.pa;
                    const form = getRecentForm(team.streak, team.w, team.l);
                    return (
                      <tr key={team.id}>
                        <td className="tabular-nums" style={{ fontWeight: 800, color: idx < 2 ? '#16A34A' : 'var(--text-muted)' }}>
                          {idx + 1}
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <ClubBadge
                              shortName={team.shortName}
                              primary={team.primaryColor}
                              secondary={team.secondaryColor}
                              size={26}
                            />
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-heading)' }}>{team.name}</div>
                              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{team.city}</div>
                            </div>
                          </div>
                        </td>
                        <td className="tabular-nums" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>{team.gp}</td>
                        <td className="tabular-nums" style={{ textAlign: 'center', fontWeight: 800 }}>{team.w}</td>
                        <td className="tabular-nums" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>{team.l}</td>
                        <td
                          className="tabular-nums"
                          style={{
                            textAlign: 'center',
                            fontWeight: 800,
                            color: diff > 0 ? '#16A34A' : diff < 0 ? '#DC2626' : 'var(--text-secondary)',
                          }}
                        >
                          {diff > 0 ? `+${diff}` : diff}
                        </td>
                        <td className="hide-mobile" style={{ textAlign: 'center' }}>
                          <div style={{ display: 'inline-flex', gap: 3 }}>
                            {form.map((res, i) => (
                              <span key={i} className={`form-pill ${res === 'W' ? 'form-pill-w' : 'form-pill-l'}`}>
                                {res === 'W' ? t.formW : t.formL}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <span className="pts-badge">{team.pts}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div
            className="ebf-card"
            style={{
              marginTop: 12,
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Info size={15} />
              <span>
                <strong style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.06em' }}>
                  {t.fibaRuleLabel}
                </strong>{' '}
                {t.fibaRuleText}
              </span>
            </div>
            <button
              onClick={() => onNavigate('competitions')}
              style={{ background: 'transparent', border: 'none', color: 'var(--ebf-blue)', fontWeight: 700, cursor: 'pointer', fontSize: '0.78rem' }}
            >
              {tc.bracketTab} & {tc.leadersTab} →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
