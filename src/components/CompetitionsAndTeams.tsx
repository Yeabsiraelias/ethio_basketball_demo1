import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, MapPin, Trophy } from 'lucide-react';
import { CLUBS, COMPETITIONS, GAMES, PLAYERS } from '../data/ethiopiaData';
import {
  UI_COPY,
  localizeClub,
  localizeCompetition,
  localizeGame,
  localizePlayer,
} from '../i18n/translations';
import { GameMatch, LanguageMode, PlayerProfile } from '../types';
import { ClubBadge } from './BrandVisuals';

export const CompetitionsBranch: React.FC<{ lang: LanguageMode; onSelectGame: (g: GameMatch) => void }> = ({
  lang,
  onSelectGame,
}) => {
  const [selectedCompId, setSelectedCompId] = useState(COMPETITIONS[0].id);
  const [subTab, setSubTab] = useState<'games' | 'standings' | 'bracket' | 'leaders'>('games');
  const [matchStatusFilter, setMatchStatusFilter] = useState<'All' | 'LIVE' | 'UPCOMING' | 'FINAL'>('All');

  const t = UI_COPY[lang].competitions;
  const th = UI_COPY[lang].home;

  const rawComp = COMPETITIONS.find((c) => c.id === selectedCompId) ?? COMPETITIONS[0];
  const comp = localizeCompetition(rawComp, lang);
  const compGames = GAMES.filter((g) => g.competitionId === rawComp.id);
  const baseGames = compGames.length > 0 ? compGames : GAMES;
  const visibleGames =
    matchStatusFilter === 'All' ? baseGames : baseGames.filter((g) => g.status === matchStatusFilter);

  const standingsClubs = (
    rawComp.id === 'eth-women'
      ? CLUBS.filter((c) => c.division === 'Women Premier')
      : rawComp.id === 'zone5-qualifiers'
      ? CLUBS.filter((c) => c.division === 'National')
      : CLUBS.filter((c) => c.division === 'Men Premier')
  ).map((c) => localizeClub(c, lang));

  const leaders = [...PLAYERS].sort((a, b) => b.ppg - a.ppg).map((p) => localizePlayer(p, lang));

  return (
    <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 56 }}>
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 4px', color: 'var(--text-heading)' }}>
          {t.title}
        </h1>
        <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.86rem' }}>
          {t.sub}
        </p>
      </div>

      {/* Competition Selector Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        {COMPETITIONS.map((rawC) => {
          const c = localizeCompetition(rawC, lang);
          return (
            <button
              key={c.id}
              onClick={() => setSelectedCompId(c.id)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: selectedCompId === c.id ? '1px solid var(--ebf-blue)' : '1px solid var(--border)',
                background: selectedCompId === c.id ? 'var(--ebf-blue)' : 'var(--bg-card)',
                color: selectedCompId === c.id ? '#FFFFFF' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {/* Compact Selected League Summary Card */}
      <div
        className="ebf-card"
        style={{
          padding: '16px 20px',
          marginBottom: 18,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.18rem', fontWeight: 800, margin: '0 0 3px', color: 'var(--text-heading)' }}>
            {comp.name}
          </h2>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {comp.season} · {comp.teamsCount} {t.teams} · {comp.venueHub}
          </div>
        </div>
        <span
          className="ebf-pill"
          style={{
            background: 'rgba(16, 185, 129, 0.12)',
            color: '#10B981',
            border: '1px solid rgba(16, 185, 129, 0.28)',
          }}
        >
          {comp.status}
        </span>
      </div>

      {/* View Switcher */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {[
          { id: 'games', label: `${t.matchesTab} (${baseGames.length})` },
          { id: 'standings', label: t.standingsTab },
          { id: 'bracket', label: t.bracketTab },
          { id: 'leaders', label: t.leadersTab },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSubTab(item.id as typeof subTab)}
            className={subTab === item.id ? 'ebf-btn-primary' : 'ebf-btn-outline'}
            style={{ padding: '7px 14px', fontSize: '0.82rem' }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {subTab === 'games' && (
        <>
          <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
            {(
              [
                { id: 'All', label: t.filterAll },
                { id: 'LIVE', label: t.filterLive },
                { id: 'UPCOMING', label: t.filterScheduled },
                { id: 'FINAL', label: t.filterCompleted },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                onClick={() => setMatchStatusFilter(st.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: matchStatusFilter === st.id ? '1px solid var(--ebf-blue)' : '1px solid var(--border)',
                  background: matchStatusFilter === st.id ? 'var(--ebf-blue-soft)' : 'var(--bg-card)',
                  color: matchStatusFilter === st.id ? 'var(--ebf-blue)' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                }}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visibleGames.map((rawG) => {
              const g = localizeGame(rawG, lang);
              const rawHome = CLUBS.find((c) => c.id === g.homeTeamId);
              const rawAway = CLUBS.find((c) => c.id === g.awayTeamId);
              const home = rawHome ? localizeClub(rawHome, lang) : undefined;
              const away = rawAway ? localizeClub(rawAway, lang) : undefined;

              return (
                <div
                  key={g.id}
                  className="ebf-card"
                  style={{ padding: 16, cursor: 'pointer' }}
                  onClick={() => onSelectGame(rawG)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: 12 }}>
                    <span
                      style={{
                        fontWeight: 700,
                        color: g.status === 'LIVE' ? '#F43F5E' : g.status === 'UPCOMING' ? '#F59E0B' : '#10B981',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      {g.status === 'LIVE' && <span className="live-dot-red" />}
                      {g.quarterOrTime}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {g.date} · {g.city}
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {home && (
                        <ClubBadge shortName={home.shortName} primary={home.primaryColor} secondary={home.secondaryColor} size={26} />
                      )}
                      <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-heading)' }}>{home?.name}</span>
                    </div>

                    <span className="font-display tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--ebf-blue)' }}>
                      {g.status === 'UPCOMING' ? t.vs : `${g.homeScore} - ${g.awayScore}`}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, textAlign: 'right' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-heading)' }}>{away?.name}</span>
                      {away && (
                        <ClubBadge shortName={away.shortName} primary={away.primaryColor} secondary={away.secondaryColor} size={26} />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {subTab === 'standings' && (
        <div className="ebf-card" style={{ overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="ebf-table">
              <thead>
                <tr>
                  <th>{th.colRank}</th>
                  <th>{t.colClub}</th>
                  <th style={{ textAlign: 'center' }}>{th.colGp}</th>
                  <th style={{ textAlign: 'center' }}>{t.colWl}</th>
                  <th style={{ textAlign: 'center' }}>{th.colDiff}</th>
                  <th style={{ textAlign: 'right' }}>{th.colPts}</th>
                </tr>
              </thead>
              <tbody>
                {standingsClubs.map((c, idx) => {
                  const diff = c.pf - c.pa;
                  return (
                    <tr key={c.id}>
                      <td className="tabular-nums" style={{ fontWeight: 800, color: idx < 2 ? '#10B981' : 'var(--text-muted)' }}>
                        {idx + 1}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <ClubBadge shortName={c.shortName} primary={c.primaryColor} secondary={c.secondaryColor} size={26} />
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{c.name}</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.city}</div>
                          </div>
                        </div>
                      </td>
                      <td className="tabular-nums" style={{ textAlign: 'center' }}>{c.gp}</td>
                      <td className="tabular-nums" style={{ textAlign: 'center', fontWeight: 700 }}>{c.w}-{c.l}</td>
                      <td
                        className="tabular-nums"
                        style={{
                          textAlign: 'center',
                          fontWeight: 700,
                          color: diff >= 0 ? '#10B981' : '#F43F5E',
                        }}
                      >
                        {diff >= 0 ? `+${diff}` : diff}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="pts-badge">{c.pts}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'bracket' && (
        <div className="grid-2">
          {comp.bracket.map((round) => (
            <div key={round.round} className="ebf-card" style={{ padding: 18 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 12px', color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: 7 }}>
                <Trophy size={16} color="#F59E0B" />
                {round.round}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {round.matchups.map((m, idx) => (
                  <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '9px 12px',
                        background: m.winner === 'A' ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg-card)',
                        fontWeight: m.winner === 'A' ? 800 : 600,
                        fontSize: '0.86rem',
                      }}
                    >
                      <span>{m.teamA}</span>
                      <span className="tabular-nums">{m.scoreA}</span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '9px 12px',
                        borderTop: '1px solid var(--border)',
                        background: m.winner === 'B' ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg-card)',
                        fontWeight: m.winner === 'B' ? 800 : 600,
                        fontSize: '0.86rem',
                      }}
                    >
                      <span>{m.teamB}</span>
                      <span className="tabular-nums">{m.scoreB}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'leaders' && (
        <div className="ebf-card" style={{ overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="ebf-table">
              <thead>
                <tr>
                  <th>{t.colPlayer}</th>
                  <th>{t.colPos}</th>
                  <th style={{ textAlign: 'center' }}>{t.colPpg}</th>
                  <th style={{ textAlign: 'center' }}>{t.colRpg}</th>
                  <th style={{ textAlign: 'center' }}>{t.colApg}</th>
                </tr>
              </thead>
              <tbody>
                {leaders.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{p.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{p.clubLabel}</div>
                    </td>
                    <td>{p.position}</td>
                    <td className="tabular-nums" style={{ textAlign: 'center', fontWeight: 800, color: '#10B981' }}>{p.ppg}</td>
                    <td className="tabular-nums" style={{ textAlign: 'center' }}>{p.rpg}</td>
                    <td className="tabular-nums" style={{ textAlign: 'center' }}>{p.apg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export const NationalTeamsBranch: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const [squadFilter, setSquadFilter] = useState<'ALL' | PlayerProfile['squad']>('ALL');
  const [expandedPlayerId, setExpandedPlayerId] = useState<string | null>(null);
  const [showScouting, setShowScouting] = useState(false);
  const [diasporaSubmitted, setDiasporaSubmitted] = useState(false);

  const t = UI_COPY[lang].nationalTeams;
  const tc = UI_COPY[lang].competitions;

  const visiblePlayers = (
    squadFilter === 'ALL' ? PLAYERS : PLAYERS.filter((p) => p.squad === squadFilter)
  ).map((p) => localizePlayer(p, lang));

  const squadLabels: Record<'ALL' | PlayerProfile['squad'], string> = {
    ALL: t.allSquads,
    'Senior Men': t.seniorMen,
    'Senior Women': t.seniorWomen,
    'U18 Boys': t.u18Boys,
    '3x3 National': t.national3x3,
  };

  return (
    <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 56 }}>
      <div
        className="ebf-card"
        style={{
          padding: '20px 22px',
          marginBottom: 18,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 4px', color: 'var(--text-heading)' }}>
            {t.title}
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.86rem' }}>
            {t.sub}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-surface)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <div className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--ebf-blue)' }}>#19</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700 }}>{t.africaMen}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-surface)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <div className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10B981' }}>#15</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700 }}>{t.africaWomen}</div>
          </div>
        </div>
      </div>

      {/* Squad Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {(['ALL', 'Senior Men', 'Senior Women', 'U18 Boys', '3x3 National'] as const).map((sq) => (
          <button
            key={sq}
            onClick={() => setSquadFilter(sq)}
            className={squadFilter === sq ? 'ebf-btn-primary' : 'ebf-btn-outline'}
            style={{ padding: '7px 14px', fontSize: '0.82rem' }}
          >
            {squadLabels[sq]}
          </button>
        ))}
      </div>

      {/* Player Roster Cards */}
      <div className="grid-3" style={{ marginBottom: 22 }}>
        {visiblePlayers.map((p) => {
          const isOpen = expandedPlayerId === p.id;
          return (
            <div key={p.id} className="ebf-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="ebf-pill" style={{ background: 'var(--ebf-blue-soft)', color: 'var(--ebf-blue)' }}>
                  #{p.number} · {p.position}
                </span>
                <span style={{ fontSize: '0.74rem', color: '#10B981', fontWeight: 700 }}>{p.squad}</span>
              </div>

              <h3 style={{ margin: '12px 0 2px', fontSize: '1.08rem', color: 'var(--text-heading)' }}>{p.name}</h3>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <MapPin size={12} style={{ verticalAlign: 'middle' }} /> {p.birthplace} · {p.clubLabel}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 8,
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: '1px solid var(--border)',
                  textAlign: 'center',
                }}
              >
                <div>
                  <div className="tabular-nums" style={{ fontWeight: 800, color: 'var(--text-heading)' }}>{p.ppg}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{tc.colPpg}</div>
                </div>
                <div>
                  <div className="tabular-nums" style={{ fontWeight: 800, color: 'var(--text-heading)' }}>{p.rpg}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{tc.colRpg}</div>
                </div>
                <div>
                  <div className="tabular-nums" style={{ fontWeight: 800, color: 'var(--text-heading)' }}>{p.apg}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{tc.colApg}</div>
                </div>
              </div>

              <button
                onClick={() => setExpandedPlayerId(isOpen ? null : p.id)}
                style={{
                  marginTop: 12,
                  width: '100%',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: '6px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                {isOpen ? <>{t.hideBio} <ChevronUp size={14} /></> : <>{t.playerBio} <ChevronDown size={14} /></>}
              </button>

              {isOpen && (
                <div style={{ marginTop: 10, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <div style={{ color: '#10B981', fontWeight: 600, marginBottom: 4 }}>
                    {p.heightCm} {t.cm} · {t.age} {p.age}
                  </div>
                  {p.bio}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Collapsible Scouting Application */}
      <div className="ebf-card" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)' }}>
              {t.scoutingTitle}
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {t.scoutingSub}
            </p>
          </div>
          <button
            className="ebf-btn-outline"
            onClick={() => setShowScouting((prev) => !prev)}
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            {showScouting ? t.closeForm : t.applyScouting}
          </button>
        </div>

        {showScouting && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            {diasporaSubmitted ? (
              <div style={{ padding: 14, background: 'rgba(16, 185, 129, 0.12)', borderRadius: 10, color: '#10B981', display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600 }}>
                <CheckCircle2 size={18} />
                <span>{t.submitted}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setDiasporaSubmitted(true);
                }}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}
              >
                <input required placeholder={t.fullName} className="ebf-input" />
                <input required placeholder={t.cityCountry} className="ebf-input" />
                <input required placeholder={t.posHeight} className="ebf-input" />
                <input placeholder={t.clubHighlight} className="ebf-input" />
                <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                  {t.submitProfile}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
