import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Check,
  Flame,
  Info,
  Share2,
  Trophy,
  Users,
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

export const HomeView: React.FC<Props> = ({ lang, onNavigate, onSelectGame, onSelectArticle }) => {
  const [division, setDivision] = useState<'Men Premier' | 'Women Premier'>('Men Premier');
  const [copied, setCopied] = useState(false);

  const t = UI_COPY[lang].home;
  const featuredStory = localizeArticle(NEWS_ARTICLES[0], lang);
  const latestStories = NEWS_ARTICLES.slice(1, 4).map((a) => localizeArticle(a, lang));
  const rawLiveGame = GAMES[0];
  const liveGame = localizeGame(rawLiveGame, lang);
  const rawHomeClub = CLUBS.find((c) => c.id === rawLiveGame.homeTeamId);
  const rawAwayClub = CLUBS.find((c) => c.id === rawLiveGame.awayTeamId);
  const homeClub = rawHomeClub ? localizeClub(rawHomeClub, lang) : undefined;
  const awayClub = rawAwayClub ? localizeClub(rawAwayClub, lang) : undefined;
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
    <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* 1. FEDERATION HEADER CARD */}
      <section className="ebf-card" style={{ padding: '20px 22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <EbfLogo size={40} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 3px', color: 'var(--text-heading)', letterSpacing: '-0.01em' }}>
                {t.headerTitle}
              </h1>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                {t.headerSub}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 14px',
              borderRadius: 999,
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              color: '#10B981',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            <span className="live-dot" />
            <span>{t.liveRound}</span>
          </div>
        </div>
      </section>

      {/* 2. LIVE MATCH & FEATURED STORY ROW */}
      <section className="grid-2">
        <div className="ebf-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontWeight: 800, color: '#F43F5E', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              <span className="live-dot-red" /> {liveGame.competitionName}
            </span>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--ebf-blue)' }}>{liveGame.quarterOrTime}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 10, textAlign: 'center' }}>
            <div>
              {homeClub && (
                <ClubBadge shortName={homeClub.shortName} primary={homeClub.primaryColor} secondary={homeClub.secondaryColor} size={40} />
              )}
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: 6 }}>{homeClub?.name}</div>
            </div>

            <div>
              <div className="font-display tabular-nums" style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-heading)', lineHeight: 1 }}>
                {liveGame.homeScore} - {liveGame.awayScore}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>{liveGame.venue}</div>
            </div>

            <div>
              {awayClub && (
                <ClubBadge shortName={awayClub.shortName} primary={awayClub.primaryColor} secondary={awayClub.secondaryColor} size={40} />
              )}
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: 6 }}>{awayClub?.name}</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="ebf-btn-primary"
              style={{ flex: 1, justifyContent: 'center', padding: '8px 12px', fontSize: '0.82rem' }}
              onClick={() => onSelectGame(rawLiveGame)}
            >
              {t.viewBoxScore}
            </button>
            <button
              className="ebf-btn-outline"
              style={{ padding: '8px 12px', fontSize: '0.82rem' }}
              onClick={() => onNavigate('competitions')}
            >
              {t.allMatches}
            </button>
          </div>
        </div>

        <div
          className="ebf-card"
          style={{ padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }}
          onClick={() => onSelectArticle(NEWS_ARTICLES[0])}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--ebf-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t.topStory} · {featuredStory.category}
              </span>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{featuredStory.date}</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem', lineHeight: 1.32, color: 'var(--text-heading)' }}>
              {featuredStory.title}
            </h2>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {featuredStory.summary}
            </p>
          </div>

          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ebf-blue)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              {t.readStory} <ArrowRight size={14} />
            </span>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{featuredStory.readTime}</span>
          </div>
        </div>
      </section>

      {/* 3. LIVE STANDINGS TABLE */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {(['Men Premier', 'Women Premier'] as const).map((div) => (
              <button
                key={div}
                onClick={() => setDivision(div)}
                style={{
                  padding: '7px 14px',
                  borderRadius: 999,
                  border: division === div ? '1px solid var(--ebf-blue)' : '1px solid var(--border)',
                  background: division === div ? 'var(--ebf-blue)' : 'var(--bg-card)',
                  color: division === div ? '#FFFFFF' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                {div === 'Men Premier' ? t.menPremier : t.womenPremier}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={handleShare}
              className="ebf-btn-outline"
              style={{ padding: '6px 12px', fontSize: '0.76rem', color: 'var(--ebf-blue)' }}
            >
              {copied ? <Check size={14} /> : <Share2 size={14} />}
              {copied ? t.copied : t.share}
            </button>
            <button
              onClick={() => onNavigate('competitions')}
              className="ebf-btn-outline"
              style={{ padding: '6px 12px', fontSize: '0.76rem' }}
            >
              {t.bracketsStats}
            </button>
          </div>
        </div>

        <div className="ebf-card" style={{ overflow: 'hidden' }}>
          <div
            style={{
              padding: '14px 18px',
              background: 'var(--bg-surface)',
              borderBottom: '1px solid var(--border)',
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
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-heading)' }}>
                  {t.leagueName}
                </div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  {divisionLabel}
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--ebf-blue)' }}>{t.round14}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{t.season2026}</div>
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
                      <td className="tabular-nums" style={{ fontWeight: 800, color: idx < 2 ? '#10B981' : 'var(--text-muted)' }}>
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
                          color: diff > 0 ? '#10B981' : diff < 0 ? '#F43F5E' : 'var(--text-secondary)',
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
            alignItems: 'center',
            gap: 12,
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              background: 'var(--bg-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Info size={15} />
          </div>
          <div>
            <strong style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.06em' }}>
              {t.fibaRuleLabel}
            </strong>{' '}
            {t.fibaRuleText}
          </div>
        </div>
      </section>

      {/* 4. QUICK EXPLORE & LATEST STORIES */}
      <section className="grid-2">
        <div className="ebf-card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)' }}>
              {t.latestNews}
            </h2>
            <button
              onClick={() => onNavigate('news')}
              style={{ background: 'transparent', border: 'none', color: 'var(--ebf-blue)', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }}
            >
              {t.allNews}
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {latestStories.map((story, idx) => (
              <div
                key={story.id}
                onClick={() => onSelectArticle(NEWS_ARTICLES[idx + 1])}
                style={{
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'var(--bg-surface)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--ebf-blue)', textTransform: 'uppercase' }}>
                    {story.category} · {story.date}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--text-heading)', marginTop: 2 }}>
                    {story.title}
                  </div>
                </div>
                <ArrowRight size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>

        <div className="ebf-card" style={{ padding: 18 }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 12px', color: 'var(--text-heading)' }}>
            {t.exploreTitle}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { id: 'competitions' as BranchId, title: t.quickLeagues, icon: <Trophy size={16} color="#F59E0B" /> },
              { id: 'national-teams' as BranchId, title: t.quickTeams, icon: <Users size={16} color="#10B981" /> },
              { id: '3x3' as BranchId, title: t.quick3x3, icon: <Flame size={16} color="#F97316" /> },
              { id: 'development' as BranchId, title: t.quickCourts, icon: <Award size={16} color="#3B82F6" /> },
              { id: 'rankings' as BranchId, title: t.quickRankings, icon: <BarChart3 size={16} color="#8B5CF6" /> },
              { id: 'about' as BranchId, title: t.quickAbout, icon: <Info size={16} color="#64748B" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                style={{
                  padding: '12px',
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-heading)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  textAlign: 'left',
                }}
              >
                {item.icon}
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
