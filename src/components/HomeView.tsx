import React from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Flame,
  Gamepad2,
  MapPin,
  Play,
  Radio,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';
import { CLUBS, COMPETITIONS, GAMES, NEWS_ARTICLES, PLAYERS } from '../data/ethiopiaData';
import { COURT_PROJECTS, FIBA_RANKING_OVERVIEW, MEDIA_HIGHLIGHTS } from '../data/branchesData';
import { BranchId, GameMatch, LanguageMode, NewsArticle } from '../types';
import { ClubBadge, HeroCourtBackdrop, RankingSparkline } from './BrandVisuals';

interface Props {
  lang: LanguageMode;
  onNavigate: (b: BranchId) => void;
  onSelectGame: (g: GameMatch) => void;
  onSelectArticle: (a: NewsArticle) => void;
}

export const HomeView: React.FC<Props> = ({ lang, onNavigate, onSelectGame, onSelectArticle }) => {
  const featuredStory = NEWS_ARTICLES[0];
  const secondaryStories = NEWS_ARTICLES.slice(1, 5);
  const liveGame = GAMES[0];
  const homeClub = CLUBS.find((c) => c.id === liveGame.homeTeamId);
  const awayClub = CLUBS.find((c) => c.id === liveGame.awayTeamId);
  const topStandings = CLUBS.filter((c) => c.division === 'Men Premier').slice(0, 5);
  const featuredPlayers = PLAYERS.slice(0, 4);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 48 }}>
      {/* HERO BROADCAST SECTION */}
      <section
        style={{
          background: 'linear-gradient(125deg, #07122B 0%, #0D1E45 55%, #0B3A2D 100%)',
          color: '#FFFFFF',
          position: 'relative',
          overflow: 'hidden',
          padding: '34px 0 38px',
        }}
      >
        <HeroCourtBackdrop />
        <div className="container-ebf" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-2" style={{ alignItems: 'center', gap: 28 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                <span className="fiba-slant" style={{ background: '#F4B400', color: '#07122B', padding: '4px 12px', fontWeight: 800, fontSize: '0.74rem' }}>
                  FIBA AFROBASKET ZONE 5
                </span>
                <span style={{ fontSize: '0.82rem', color: '#A7F3D0', fontWeight: 600 }}>
                  {lang === 'am' ? 'ዋና ዜና · አዲስ አበባ' : 'HEADLINE · ADDIS ABABA'}
                </span>
              </div>

              <h1
                className="font-display"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', lineHeight: 1.04, margin: '0 0 12px', fontWeight: 800 }}
              >
                {lang === 'am' ? featuredStory.amharicTitle : featuredStory.title}
              </h1>

              <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: 1.6, margin: '0 0 20px', maxWidth: 600 }}>
                {featuredStory.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button className="ebf-btn-primary" onClick={() => onSelectArticle(featuredStory)}>
                  {lang === 'am' ? 'ሙሉ ዘገባ አንብብ' : 'Read Full Story'} <ArrowRight size={16} />
                </button>
                <button className="ebf-btn-outline" onClick={() => onNavigate('competitions')}>
                  <Trophy size={16} /> {lang === 'am' ? 'ውድድሮች እና ደረጃ' : 'Explore Competitions'}
                </button>
                <button className="ebf-btn-outline" onClick={() => onNavigate('development')}>
                  <Sun size={16} /> {lang === 'am' ? 'የሶላር ሜዳዎች' : 'Solar Courts & Youth'}
                </button>
              </div>
            </div>

            {/* Right Column: Live Featured Match Card */}
            <div
              className="ebf-card-dark"
              style={{
                padding: 20,
                background: 'rgba(4, 11, 28, 0.78)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: '0.76rem', fontWeight: 800, color: '#FCA5A5' }}>
                  <span className="live-dot" /> LIVE PREMIER LEAGUE
                </span>
                <span style={{ fontSize: '0.76rem', color: '#F4B400', fontWeight: 700 }}>{liveGame.quarterOrTime}</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 12, textAlign: 'center' }}>
                <div>
                  {homeClub && (
                    <ClubBadge shortName={homeClub.shortName} primary={homeClub.primaryColor} secondary={homeClub.secondaryColor} size={46} />
                  )}
                  <div style={{ fontWeight: 700, marginTop: 6, fontSize: '0.94rem' }}>{homeClub?.name}</div>
                </div>
                <div>
                  <div className="font-display" style={{ fontSize: '2.4rem', fontWeight: 800, color: '#F4B400' }}>
                    {liveGame.homeScore} - {liveGame.awayScore}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>{liveGame.venue}</div>
                </div>
                <div>
                  {awayClub && (
                    <ClubBadge shortName={awayClub.shortName} primary={awayClub.primaryColor} secondary={awayClub.secondaryColor} size={46} />
                  )}
                  <div style={{ fontWeight: 700, marginTop: 6, fontSize: '0.94rem' }}>{awayClub?.name}</div>
                </div>
              </div>

              <div style={{ marginTop: 14, padding: '10px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 8, fontSize: '0.8rem', color: '#E2E8F0' }}>
                {liveGame.playByPlay[0]}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: '#34D399' }}>
                  <Radio size={14} /> {liveGame.radioStream}
                </span>
                <button className="ebf-btn-primary" style={{ padding: '7px 14px', fontSize: '0.82rem' }} onClick={() => onSelectGame(liveGame)}>
                  Box Score
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL FIBA-STYLE BRANCH QUICK ACCESS GRID */}
      <section className="container-ebf">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
          <h2 className="font-display" style={{ fontSize: '1.6rem', margin: 0 }}>
            {lang === 'am' ? 'ሁሉም የኢትዮጵያ ቅርጫት ኳስ ዘርፎች' : 'ETHIOPIA BASKETBALL PORTAL BRANCHES'}
          </h2>
          <span style={{ fontSize: '0.82rem', color: '#475569' }}>Full FIBA-grade ecosystem adapted for Ethiopia</span>
        </div>

        <div className="grid-4">
          {[
            { id: 'competitions' as BranchId, title: 'Competitions & Brackets', sub: 'Premier League, Women, ASBL U18, Zone 5', icon: <Trophy size={20} color="#F4B400" />, bg: '#07122B' },
            { id: 'national-teams' as BranchId, title: 'National Teams (Walias)', sub: 'Senior Men, Women, U18 & Diaspora Pathway', icon: <Users size={20} color="#0D8A4E" />, bg: '#0A2E25' },
            { id: '3x3' as BranchId, title: 'FIBA 3x3 Ethiopia', sub: 'Meskel Square, Hawassa, Bahir Dar Tour & Rules', icon: <Flame size={20} color="#F97316" />, bg: '#2B140B' },
            { id: 'development' as BranchId, title: 'Solar Courts & Coaching', sub: 'WABC Coaches, iRef, Basketball For Good', icon: <Award size={20} color="#38BDF8" />, bg: '#0C243D' },
          ].map((card) => (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              style={{
                textAlign: 'left',
                border: 'none',
                borderRadius: 12,
                padding: 16,
                background: card.bg,
                color: '#FFFFFF',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {card.icon}
                <ArrowRight size={15} color="#94A3B8" />
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{card.title}</div>
              <div style={{ fontSize: '0.78rem', color: '#CBD5E1' }}>{card.sub}</div>
            </button>
          ))}
        </div>
      </section>

      {/* TOP STORIES + PREMIER STANDINGS */}
      <section className="container-ebf">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.55fr) minmax(0, 1fr)', gap: 22 }} className="home-split">
          {/* Stories */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 className="font-display" style={{ fontSize: '1.55rem', margin: 0 }}>
                {lang === 'am' ? 'የቅርብ ጊዜ ዜናዎች' : 'LATEST FEDERATION NEWS'}
              </h2>
              <button className="ebf-btn-outline" style={{ padding: '6px 12px' }} onClick={() => onNavigate('news')}>
                All News
              </button>
            </div>
            <div className="grid-2">
              {secondaryStories.map((story) => (
                <article
                  key={story.id}
                  className="ebf-card"
                  style={{ padding: 16, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  onClick={() => onSelectArticle(story)}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span
                        className="ebf-pill"
                        style={{ background: `${story.accentColor}18`, color: story.accentColor }}
                      >
                        {story.category}
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#64748B' }}>{story.date}</span>
                    </div>
                    <h3 style={{ margin: '0 0 8px', fontSize: '1rem', lineHeight: 1.35 }}>{story.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>{story.summary}</p>
                  </div>
                  <div style={{ marginTop: 12, fontSize: '0.76rem', color: '#0D8A4E', fontWeight: 700 }}>
                    {story.location} · {story.readTime} →
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Premier League Standings Snapshot */}
          <div className="ebf-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 className="font-display" style={{ fontSize: '1.35rem', margin: 0 }}>
                ETHIOPIAN PREMIER LEAGUE
              </h3>
              <button
                onClick={() => onNavigate('competitions')}
                style={{ background: 'transparent', border: 'none', color: '#0D8A4E', fontWeight: 700, cursor: 'pointer' }}
              >
                Full Table →
              </button>
            </div>

            <table className="ebf-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Club</th>
                  <th>W-L</th>
                  <th>PTS</th>
                  <th>STRK</th>
                </tr>
              </thead>
              <tbody>
                {topStandings.map((team, idx) => (
                  <tr key={team.id}>
                    <td style={{ fontWeight: 800, color: idx < 2 ? '#0D8A4E' : '#475569' }}>{idx + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ClubBadge
                          shortName={team.shortName}
                          primary={team.primaryColor}
                          secondary={team.secondaryColor}
                          size={24}
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>{team.name}</div>
                          <div style={{ fontSize: '0.72rem', color: '#64748B' }}>{team.city}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {team.w}-{team.l}
                    </td>
                    <td style={{ fontWeight: 800 }}>{team.pts}</td>
                    <td>
                      <span
                        className="ebf-pill"
                        style={{
                          background: team.streak.startsWith('W') ? '#D1FAE5' : '#FEE2E2',
                          color: team.streak.startsWith('W') ? '#065F46' : '#991B1B',
                        }}
                      >
                        {team.streak}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: 14, padding: 12, background: '#F8FAFC', borderRadius: 10, fontSize: '0.8rem', color: '#334155' }}>
              <strong>Road to BAL Pathway:</strong> The Ethiopian Premier League champion earns direct qualification to the Basketball Africa League (BAL) East Division qualifiers.
            </div>
          </div>
        </div>
      </section>

      {/* NATIONAL STARS & FIBA RANKINGS BAND */}
      <section style={{ background: '#07122B', color: '#FFFFFF', padding: '32px 0' }}>
        <div className="container-ebf">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 className="font-display" style={{ fontSize: '1.65rem', margin: 0, color: '#F4B400' }}>
                FIBA WORLD & AFRICA RANKINGS · ETHIOPIA RISE
              </h2>
              <div style={{ fontSize: '0.84rem', color: '#94A3B8' }}>
                Powered by 5x5 Zone 5 wins and nationwide 3x3 urban tour points
              </div>
            </div>
            <button className="ebf-btn-primary" onClick={() => onNavigate('rankings')}>
              <BarChart3 size={16} /> Full Rankings Center
            </button>
          </div>

          <div className="grid-4" style={{ marginBottom: 24 }}>
            {FIBA_RANKING_OVERVIEW.map((r) => (
              <div key={r.category} className="ebf-card-dark" style={{ padding: 16 }}>
                <div style={{ fontSize: '0.78rem', color: '#94A3B8', fontWeight: 600 }}>{r.category}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                  <div>
                    <div className="font-display" style={{ fontSize: '2rem', fontWeight: 800, color: '#FFFFFF' }}>
                      {r.worldRank}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#34D399', fontWeight: 700 }}>{r.delta}</div>
                  </div>
                  <RankingSparkline values={r.trend} />
                </div>
                <div style={{ marginTop: 8, fontSize: '0.75rem', color: '#CBD5E1' }}>
                  Africa: <strong>{r.africaRank}</strong> · Zone 5: <strong>{r.zone5Rank}</strong>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 className="font-display" style={{ fontSize: '1.4rem', margin: 0 }}>
              ETHIOPIA PLAYER SPOTLIGHT
            </h3>
            <button
              onClick={() => onNavigate('national-teams')}
              style={{ background: 'transparent', border: 'none', color: '#F4B400', fontWeight: 700, cursor: 'pointer' }}
            >
              All National Players →
            </button>
          </div>

          <div className="grid-4">
            {featuredPlayers.map((p) => (
              <div
                key={p.id}
                onClick={() => onNavigate('national-teams')}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 12,
                  padding: 15,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="ebf-pill" style={{ background: '#0D8A4E', color: '#FFFFFF' }}>
                    #{p.number} · {p.position}
                  </span>
                  <span style={{ fontSize: '0.74rem', color: '#CBD5E1' }}>{p.heightCm} cm</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', marginTop: 10 }}>{p.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#F4B400' }}>{p.amharicName} · {p.birthplace}</div>
                <div style={{ display: 'flex', gap: 12, marginTop: 12, fontSize: '0.8rem' }}>
                  <span><strong>{p.ppg}</strong> PPG</span>
                  <span><strong>{p.rpg}</strong> RPG</span>
                  <span><strong>{p.apg}</strong> APG</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURTSIDE ETHIOPIA + DEVELOPING-NATION INFRASTRUCTURE + ESPORTS */}
      <section className="container-ebf">
        <div className="grid-3">
          {/* Courtside Low-Bandwidth Watch */}
          <div className="ebf-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 className="font-display" style={{ fontSize: '1.3rem', margin: 0 }}>COURTSIDE ETHIOPIA</h3>
              <span className="ebf-pill" style={{ background: '#FEF3C7', color: '#92400E' }}>240p + Audio</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {MEDIA_HIGHLIGHTS.slice(0, 3).map((m) => (
                <div
                  key={m.id}
                  onClick={() => onNavigate('news')}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: '1px solid #E2E8F0',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9,
                      background: m.accent,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Play size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', lineHeight: 1.3 }}>{m.title}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 2 }}>
                      {m.duration} · {m.lowDataSize}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solar Court Infrastructure */}
          <div className="ebf-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 className="font-display" style={{ fontSize: '1.3rem', margin: 0 }}>SOLAR COURTS PROGRESS</h3>
              <button
                onClick={() => onNavigate('development')}
                style={{ border: 'none', background: 'transparent', color: '#0D8A4E', fontWeight: 700, cursor: 'pointer' }}
              >
                Map →
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {COURT_PROJECTS.slice(0, 4).map((c) => (
                <div key={c.id} style={{ fontSize: '0.82rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <span>
                      <MapPin size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} color="#0D8A4E" />
                      {c.city}
                    </span>
                    <span style={{ color: c.progressPct === 100 ? '#0D8A4E' : '#B45309' }}>{c.progressPct}%</span>
                  </div>
                  <div style={{ height: 6, background: '#E2E8F0', borderRadius: 99, marginTop: 5, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${c.progressPct}%`,
                        height: '100%',
                        background: c.progressPct === 100 ? '#0D8A4E' : '#F4B400',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Competitions + eFIBA */}
          <div className="ebf-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 className="font-display" style={{ fontSize: '1.3rem', margin: 0 }}>ACTIVE COMPETITIONS</h3>
                <span className="ebf-pill" style={{ background: '#DBEAFE', color: '#1E40AF' }}>5 Circuits</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {COMPETITIONS.slice(0, 3).map((comp) => (
                  <div
                    key={comp.id}
                    onClick={() => onNavigate('competitions')}
                    style={{
                      padding: '8px 10px',
                      background: '#F8FAFC',
                      borderRadius: 8,
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>{comp.name}</div>
                    <div style={{ fontSize: '0.73rem', color: '#64748B' }}>
                      {comp.teamsCount} Teams · {comp.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('esports')}
              style={{
                marginTop: 12,
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                background: '#07122B',
                color: '#F4B400',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Gamepad2 size={16} /> eFIBA Ethiopia Africa Qualifiers →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
