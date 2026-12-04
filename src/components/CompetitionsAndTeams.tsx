import React, { useState } from 'react';
import { Award, Calendar, CheckCircle2, Globe, MapPin, Shield, Trophy } from 'lucide-react';
import { CLUBS, COMPETITIONS, GAMES, PLAYERS } from '../data/ethiopiaData';
import { GameMatch, PlayerProfile } from '../types';
import { ClubBadge } from './BrandVisuals';

export const CompetitionsBranch: React.FC<{ onSelectGame: (g: GameMatch) => void }> = ({
  onSelectGame,
}) => {
  const [selectedCompId, setSelectedCompId] = useState(COMPETITIONS[0].id);
  const [subTab, setSubTab] = useState<'standings' | 'games' | 'bracket' | 'leaders'>('standings');

  const comp = COMPETITIONS.find((c) => c.id === selectedCompId) ?? COMPETITIONS[0];
  const compGames = GAMES.filter((g) => g.competitionId === comp.id);

  const standingsClubs =
    comp.id === 'eth-women'
      ? CLUBS.filter((c) => c.division === 'Women Premier')
      : comp.id === 'zone5-qualifiers'
      ? CLUBS.filter((c) => c.division === 'National')
      : CLUBS.filter((c) => c.division === 'Men Premier');

  const leaders = [...PLAYERS].sort((a, b) => b.ppg - a.ppg);

  return (
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div style={{ marginBottom: 20 }}>
        <span className="ebf-pill" style={{ background: '#FEF3C7', color: '#92400E' }}>
          FIBA Competition Center · Ethiopia
        </span>
        <h1 className="font-display" style={{ fontSize: '2.2rem', margin: '8px 0 4px' }}>
          COMPETITIONS, STANDINGS & BRACKETS
        </h1>
        <p style={{ color: '#475569', margin: 0 }}>
          Track every Ethiopian Premier League, Women’s National League, School U18, 3x3, and FIBA Zone 5 Qualifier.
        </p>
      </div>

      {/* Competition Selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {COMPETITIONS.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCompId(c.id)}
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              border: selectedCompId === c.id ? '2px solid #07122B' : '1px solid #CBD5E1',
              background: selectedCompId === c.id ? '#07122B' : '#FFFFFF',
              color: selectedCompId === c.id ? '#F4B400' : '#0F172A',
              fontWeight: 700,
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div style={{ fontSize: '0.88rem' }}>{c.name}</div>
            <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>{c.tier} · {c.status}</div>
          </button>
        ))}
      </div>

      {/* Selected Competition Banner */}
      <div className="ebf-card-dark" style={{ padding: 20, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#F4B400', fontWeight: 700 }}>{comp.season} · {comp.tier}</div>
            <h2 className="font-display" style={{ fontSize: '1.8rem', margin: '4px 0' }}>{comp.name}</h2>
            <div style={{ fontSize: '0.86rem', color: '#A7F3D0', marginBottom: 8 }}>{comp.amharicName}</div>
            <p style={{ margin: 0, color: '#CBD5E1', fontSize: '0.9rem', maxWidth: 740 }}>{comp.description}</p>
          </div>
          <div style={{ minWidth: 230, background: 'rgba(255,255,255,0.06)', borderRadius: 10, padding: 14, fontSize: '0.82rem' }}>
            <div><strong>Teams:</strong> {comp.teamsCount}</div>
            <div style={{ marginTop: 6 }}><strong>Venues:</strong> {comp.venueHub}</div>
            <div style={{ marginTop: 6, color: '#F4B400' }}><strong>Pathway:</strong> {comp.qualificationNote}</div>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {[
          { id: 'standings', label: 'Standings Table' },
          { id: 'games', label: `Schedule & Results (${compGames.length})` },
          { id: 'bracket', label: 'Playoff Bracket' },
          { id: 'leaders', label: 'Statistical Leaders' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id as typeof subTab)}
            className={subTab === t.id ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'standings' && (
        <div className="ebf-card" style={{ padding: 18, overflowX: 'auto' }}>
          <table className="ebf-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Team / Club</th>
                <th>City</th>
                <th>GP</th>
                <th>W</th>
                <th>L</th>
                <th>PF</th>
                <th>PA</th>
                <th>+/-</th>
                <th>PTS</th>
                <th>Streak</th>
              </tr>
            </thead>
            <tbody>
              {standingsClubs.map((c, idx) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 800, color: idx < 2 ? '#0D8A4E' : '#334155' }}>{idx + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <ClubBadge shortName={c.shortName} primary={c.primaryColor} secondary={c.secondaryColor} size={28} />
                      <div>
                        <div style={{ fontWeight: 700 }}>{c.name}</div>
                        <div style={{ fontSize: '0.73rem', color: '#64748B' }}>{c.venue}</div>
                      </div>
                    </div>
                  </td>
                  <td>{c.city}</td>
                  <td>{c.gp}</td>
                  <td style={{ fontWeight: 700 }}>{c.w}</td>
                  <td>{c.l}</td>
                  <td>{c.pf}</td>
                  <td>{c.pa}</td>
                  <td style={{ color: c.pf - c.pa >= 0 ? '#0D8A4E' : '#D92D20', fontWeight: 700 }}>
                    {c.pf - c.pa >= 0 ? `+${c.pf - c.pa}` : c.pf - c.pa}
                  </td>
                  <td style={{ fontWeight: 800 }}>{c.pts}</td>
                  <td>
                    <span
                      className="ebf-pill"
                      style={{
                        background: c.streak.startsWith('W') ? '#D1FAE5' : '#FEE2E2',
                        color: c.streak.startsWith('W') ? '#065F46' : '#991B1B',
                      }}
                    >
                      {c.streak}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {subTab === 'games' && (
        <div className="grid-2">
          {(compGames.length > 0 ? compGames : GAMES).map((g) => {
            const home = CLUBS.find((c) => c.id === g.homeTeamId);
            const away = CLUBS.find((c) => c.id === g.awayTeamId);
            return (
              <div
                key={g.id}
                className="ebf-card"
                style={{ padding: 16, cursor: 'pointer' }}
                onClick={() => onSelectGame(g)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 10 }}>
                  <span style={{ fontWeight: 700, color: g.status === 'LIVE' ? '#D92D20' : '#0D8A4E' }}>
                    {g.status === 'LIVE' ? '● LIVE · ' : ''}
                    {g.quarterOrTime}
                  </span>
                  <span style={{ color: '#64748B' }}>{g.venue}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700 }}>
                  <span>{home?.name}</span>
                  <span className="font-display" style={{ fontSize: '1.35rem', color: '#07122B' }}>
                    {g.status === 'UPCOMING' ? 'vs' : `${g.homeScore} - ${g.awayScore}`}
                  </span>
                  <span>{away?.name}</span>
                </div>
                <div style={{ marginTop: 10, fontSize: '0.76rem', color: '#475569' }}>
                  Click for full Box Score & Play-by-Play →
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'bracket' && (
        <div className="grid-2">
          {comp.bracket.map((round) => (
            <div key={round.round} className="ebf-card" style={{ padding: 18 }}>
              <h3 className="font-display" style={{ fontSize: '1.25rem', margin: '0 0 12px', color: '#07122B' }}>
                <Trophy size={16} color="#F4B400" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                {round.round}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {round.matchups.map((m, idx) => (
                  <div key={idx} style={{ border: '1px solid #E2E8F0', borderRadius: 10, overflow: 'hidden' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        background: m.winner === 'A' ? '#ECFDF5' : '#FFFFFF',
                        fontWeight: m.winner === 'A' ? 800 : 600,
                      }}
                    >
                      <span>{m.teamA}</span>
                      <span>{m.scoreA}</span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        borderTop: '1px solid #E2E8F0',
                        background: m.winner === 'B' ? '#ECFDF5' : '#FFFFFF',
                        fontWeight: m.winner === 'B' ? 800 : 600,
                      }}
                    >
                      <span>{m.teamB}</span>
                      <span>{m.scoreB}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'leaders' && (
        <div className="ebf-card" style={{ padding: 18, overflowX: 'auto' }}>
          <table className="ebf-table">
            <thead>
              <tr>
                <th>Player</th>
                <th>Squad</th>
                <th>Pos</th>
                <th>PPG</th>
                <th>RPG</th>
                <th>APG</th>
                <th>SPG</th>
                <th>EFF</th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ fontSize: '0.73rem', color: '#64748B' }}>{p.clubLabel}</div>
                  </td>
                  <td>{p.squad}</td>
                  <td>{p.position}</td>
                  <td style={{ fontWeight: 800, color: '#0D8A4E' }}>{p.ppg}</td>
                  <td>{p.rpg}</td>
                  <td>{p.apg}</td>
                  <td>{p.spg}</td>
                  <td style={{ fontWeight: 700 }}>{p.eff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export const NationalTeamsBranch: React.FC = () => {
  const [squadFilter, setSquadFilter] = useState<'ALL' | PlayerProfile['squad']>('ALL');
  const [diasporaSubmitted, setDiasporaSubmitted] = useState(false);

  const visiblePlayers =
    squadFilter === 'ALL' ? PLAYERS : PLAYERS.filter((p) => p.squad === squadFilter);

  return (
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div className="ebf-card-dark" style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="fiba-slant" style={{ background: '#0D8A4E', color: '#FFFFFF', padding: '4px 12px', fontSize: '0.74rem', fontWeight: 800 }}>
              THE WALIAS · NATIONAL TEAMS HUB
            </span>
            <h1 className="font-display" style={{ fontSize: '2.3rem', margin: '10px 0 6px' }}>
              ETHIOPIA NATIONAL BASKETBALL TEAMS
            </h1>
            <p style={{ margin: 0, color: '#CBD5E1', maxWidth: 720 }}>
              Senior Men, Senior Women, U18 Youth Academies, and 3x3 National Squads representing Ethiopia across FIBA Zone 5 and Africa.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ textAlign: 'center', padding: '10px 16px', background: 'rgba(255,255,255,0.07)', borderRadius: 10 }}>
              <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#F4B400' }}>#19</div>
              <div style={{ fontSize: '0.72rem', color: '#CBD5E1' }}>FIBA Africa Men</div>
            </div>
            <div style={{ textAlign: 'center', padding: '10px 16px', background: 'rgba(255,255,255,0.07)', borderRadius: 10 }}>
              <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#34D399' }}>#15</div>
              <div style={{ fontSize: '0.72rem', color: '#CBD5E1' }}>FIBA Africa Women</div>
            </div>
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
          >
            {sq === 'ALL' ? 'All National Squads' : sq}
          </button>
        ))}
      </div>

      {/* Player Roster Cards */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {visiblePlayers.map((p) => (
          <div key={p.id} className="ebf-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="ebf-pill" style={{ background: '#07122B', color: '#F4B400' }}>
                #{p.number} · {p.position}
              </span>
              <span className="ebf-pill" style={{ background: '#ECFDF5', color: '#065F46' }}>
                {p.squad}
              </span>
            </div>
            <h3 style={{ margin: '12px 0 2px', fontSize: '1.15rem' }}>{p.name}</h3>
            <div style={{ fontSize: '0.84rem', color: '#0D8A4E', fontWeight: 600 }}>{p.amharicName}</div>
            <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: 4 }}>
              <MapPin size={12} style={{ verticalAlign: 'middle' }} /> {p.birthplace} · {p.heightCm} cm · Age {p.age}
            </div>
            <p style={{ fontSize: '0.84rem', color: '#334155', lineHeight: 1.5, margin: '10px 0' }}>{p.bio}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, paddingTop: 10, borderTop: '1px solid #E2E8F0', textAlign: 'center' }}>
              <div><div style={{ fontWeight: 800 }}>{p.ppg}</div><div style={{ fontSize: '0.68rem', color: '#64748B' }}>PPG</div></div>
              <div><div style={{ fontWeight: 800 }}>{p.rpg}</div><div style={{ fontSize: '0.68rem', color: '#64748B' }}>RPG</div></div>
              <div><div style={{ fontWeight: 800 }}>{p.apg}</div><div style={{ fontSize: '0.68rem', color: '#64748B' }}>APG</div></div>
              <div><div style={{ fontWeight: 800, color: '#0D8A4E' }}>{p.eff}</div><div style={{ fontSize: '0.68rem', color: '#64748B' }}>EFF</div></div>
            </div>
          </div>
        ))}
      </div>

      {/* Diaspora & Domestic Scouting Pathway */}
      <div className="grid-2">
        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>
            <Globe size={18} color="#0D8A4E" style={{ verticalAlign: 'middle', marginRight: 6 }} />
            DIASPORA & NCAA TALENT IDENTIFICATION
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
            EBF connects domestic Premier League standouts with international scholarships while welcoming Ethiopian-heritage players competing in NCAA, European, and BAL academies into national team camps.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12, fontSize: '0.84rem' }}>
            <div><Shield size={14} color="#0D8A4E" /> Dual-citizenship & FIBA passport clearance desk</div>
            <div><Calendar size={14} color="#0D8A4E" /> Annual June Summer Selection Camp in Addis Ababa</div>
            <div><Award size={14} color="#0D8A4E" /> Direct U18 Basketball Without Borders (BWB) nominations</div>
          </div>
        </div>

        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>
            SUBMIT PLAYER SCOUTING PROFILE
          </h3>
          {diasporaSubmitted ? (
            <div style={{ padding: 16, background: '#ECFDF5', borderRadius: 10, color: '#065F46', display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={20} />
              <span>Scouting dossier submitted to EBF Technical Committee (Addis Ababa).</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDiasporaSubmitted(true);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <input required placeholder="Full Name" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input required placeholder="City / Country" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
                <input required placeholder="Position & Height (cm)" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
              </div>
              <input placeholder="Current School / Club & Highlight Link" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
              <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                Register for EBF National Scouting
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
