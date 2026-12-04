import React, { useState } from 'react';
import { BarChart3, CheckCircle2, Flame, MapPin, Trophy } from 'lucide-react';
import { CLUBS } from '../data/ethiopiaData';
import {
  FIBA_RANKING_OVERVIEW,
  RANKINGS_3X3_PLAYERS,
  REGIONAL_FEDERATIONS,
  TOUR_3X3_STOPS,
} from '../data/branchesData';
import { ClubBadge, RankingSparkline } from './BrandVisuals';

export const Tour3x3Branch: React.FC = () => {
  const [cat, setCat] = useState<'Men' | 'Women' | 'U21'>('Men');
  const [registeredTeam, setRegisteredTeam] = useState<string | null>(null);
  const [teamName, setTeamName] = useState('');
  const [city, setCity] = useState('Addis Ababa');

  const players = RANKINGS_3X3_PLAYERS.filter((p) => p.category === cat);

  return (
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div
        style={{
          background: 'linear-gradient(125deg, #1E0B05 0%, #7C2D12 50%, #07122B 100%)',
          color: '#FFFFFF',
          borderRadius: 16,
          padding: 26,
          marginBottom: 24,
        }}
      >
        <span className="fiba-slant" style={{ background: '#F4B400', color: '#07122B', padding: '4px 12px', fontSize: '0.75rem', fontWeight: 800 }}>
          FIBA 3x3 ETHIOPIA URBAN TOUR
        </span>
        <h1 className="font-display" style={{ fontSize: '2.4rem', margin: '10px 0 6px' }}>
          FROM STREETS TO THE WORLD · 3x3 ETHIOPIA
        </h1>
        <p style={{ margin: 0, color: '#FED7AA', maxWidth: 740, lineHeight: 1.55 }}>
          Built for fast growth in developing cities—one half-court, solar LED lighting, and 10-minute high-intensity basketball that feeds directly into FIBA 3x3 World Rankings.
        </p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Tour Stops */}
        <div className="ebf-card" style={{ padding: 20 }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', margin: '0 0 14px' }}>
            <Flame size={18} color="#EA580C" style={{ verticalAlign: 'middle', marginRight: 6 }} />
            2026 ETHIOPIA 3x3 TOUR STOPS
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {TOUR_3X3_STOPS.map((s) => (
              <div key={s.id} style={{ padding: 14, borderRadius: 10, border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontSize: '0.96rem' }}>{s.name}</strong>
                  <span
                    className="ebf-pill"
                    style={{
                      background:
                        s.status === 'Completed' ? '#D1FAE5' : s.status === 'Registration Open' ? '#FEF3C7' : '#DBEAFE',
                      color:
                        s.status === 'Completed' ? '#065F46' : s.status === 'Registration Open' ? '#92400E' : '#1E40AF',
                    }}
                  >
                    {s.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: 4 }}>
                  <MapPin size={12} style={{ verticalAlign: 'middle' }} /> {s.city} ({s.venue}) · {s.date}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginTop: 8, color: '#0F172A' }}>
                  <span>Prize: <strong>{s.prizeEtb}</strong></span>
                  <span>{s.teamsRegistered} Teams</span>
                </div>
                {s.winner && (
                  <div style={{ marginTop: 6, fontSize: '0.78rem', color: '#0D8A4E', fontWeight: 700 }}>
                    Champion: {s.winner}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Register a 3x3 Squad + Official Rules */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="ebf-card" style={{ padding: 20 }}>
            <h3 className="font-display" style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>
              REGISTER YOUR 3x3 SQUAD OR STREET EVENT
            </h3>
            {registeredTeam ? (
              <div style={{ padding: 16, background: '#ECFDF5', borderRadius: 10, color: '#065F46' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <CheckCircle2 size={18} /> Team Registered: {registeredTeam}
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.84rem' }}>
                  Assigned to {city} Qualifier Pool · Official FIBA 3x3 Planet ID confirmation generated.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRegisteredTeam(teamName || 'Addis Street Ballers');
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <input
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Team Name (e.g., Bole High Flyers 3x3)"
                  style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                  >
                    <option>Hawassa</option>
                    <option>Bahir Dar</option>
                    <option>Addis Ababa</option>
                    <option>Dire Dawa</option>
                    <option>Adama</option>
                  </select>
                  <select style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}>
                    <option>Men Open</option>
                    <option>Women Open</option>
                    <option>U21 Youth</option>
                    <option>Host Local Event</option>
                  </select>
                </div>
                <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                  Register for FIBA 3x3 Points
                </button>
              </form>
            )}
          </div>

          <div className="ebf-card-dark" style={{ padding: 18 }}>
            <h4 className="font-display" style={{ fontSize: '1.25rem', margin: '0 0 8px', color: '#F4B400' }}>
              FIBA 3x3 OFFICIAL QUICK RULES
            </h4>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: '#CBD5E1', lineHeight: 1.7 }}>
              <li>Half-court, 1 hoop, 3 active players + 1 substitute per team.</li>
              <li><strong>12-second shot clock</strong>; 1-pt inside arc, 2-pt behind the arc.</li>
              <li>First to <strong>21 points</strong> wins, or highest score after 10 minutes.</li>
              <li>Zero-referee community mode supported for grassroots school qualifiers.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3x3 Individual Rankings */}
      <div className="ebf-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
          <h3 className="font-display" style={{ fontSize: '1.45rem', margin: 0 }}>
            ETHIOPIA INDIVIDUAL 3x3 PLAYER RANKINGS
          </h3>
          <div style={{ display: 'flex', gap: 6 }}>
            {(['Men', 'Women', 'U21'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cat === c ? 'ebf-btn-primary' : 'ebf-btn-outline'}
                style={{ padding: '6px 12px' }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <table className="ebf-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>City Hub</th>
              <th>Events Played</th>
              <th>FIBA 3x3 Points</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p) => (
              <tr key={p.name}>
                <td style={{ fontWeight: 800, color: '#EA580C' }}>#{p.rank}</td>
                <td style={{ fontWeight: 700 }}>{p.name}</td>
                <td>{p.city}</td>
                <td>{p.events}</td>
                <td style={{ fontWeight: 800, color: '#07122B' }}>{p.points.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const RankingsBranch: React.FC = () => {
  const [clubDivision, setClubDivision] = useState<'Men Premier' | 'Women Premier'>('Men Premier');
  const clubs = CLUBS.filter((c) => c.division === clubDivision);

  return (
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div style={{ marginBottom: 20 }}>
        <span className="ebf-pill" style={{ background: '#DBEAFE', color: '#1E40AF' }}>
          Official FIBA & EBF Index
        </span>
        <h1 className="font-display" style={{ fontSize: '2.2rem', margin: '8px 0 4px' }}>
          FIBA WORLD, AFRICA & DOMESTIC ETHIOPIA RANKINGS
        </h1>
        <p style={{ margin: 0, color: '#475569' }}>
          Real-time tracking of Ethiopia’s climb in FIBA 5x5 and 3x3 rankings alongside domestic club & regional federation power ratings.
        </p>
      </div>

      {/* FIBA World & Africa Cards */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {FIBA_RANKING_OVERVIEW.map((r) => (
          <div key={r.category} className="ebf-card-dark" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.82rem', color: '#94A3B8', fontWeight: 700 }}>{r.category}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 6 }}>
                  <span className="font-display" style={{ fontSize: '2.5rem', fontWeight: 800, color: '#F4B400' }}>
                    {r.worldRank}
                  </span>
                  <span style={{ color: '#34D399', fontWeight: 700, fontSize: '0.86rem' }}>{r.delta}</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: 6 }}>
                  Africa Rank: <strong>{r.africaRank}</strong> · Zone 5: <strong>{r.zone5Rank}</strong> · Rating Pts: <strong>{r.points}</strong>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: 4 }}>2025–2026 Climb</div>
                <RankingSparkline values={r.trend} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Domestic Club Power Index */}
        <div className="ebf-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <h3 className="font-display" style={{ fontSize: '1.4rem', margin: 0 }}>
              <Trophy size={16} color="#F4B400" style={{ verticalAlign: 'middle', marginRight: 6 }} />
              ETHIOPIA CLUB POWER RANKINGS
            </h3>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['Men Premier', 'Women Premier'] as const).map((div) => (
                <button
                  key={div}
                  onClick={() => setClubDivision(div)}
                  className={clubDivision === div ? 'ebf-btn-primary' : 'ebf-btn-outline'}
                  style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                >
                  {div}
                </button>
              ))}
            </div>
          </div>
          <table className="ebf-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Club</th>
                <th>Win %</th>
                <th>Diff</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {clubs.map((c, idx) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 800 }}>{idx + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <ClubBadge shortName={c.shortName} primary={c.primaryColor} secondary={c.secondaryColor} size={24} />
                      <span style={{ fontWeight: 700 }}>{c.name}</span>
                    </div>
                  </td>
                  <td>{Math.round((c.w / c.gp) * 100)}%</td>
                  <td style={{ color: c.pf - c.pa >= 0 ? '#0D8A4E' : '#D92D20', fontWeight: 700 }}>
                    {c.pf - c.pa >= 0 ? `+${c.pf - c.pa}` : c.pf - c.pa}
                  </td>
                  <td style={{ fontWeight: 800 }}>{(720 - idx * 34 + (c.pf - c.pa) * 0.4).toFixed(0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Regional Federation Activity Index */}
        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.4rem', margin: '0 0 14px' }}>
            <BarChart3 size={16} color="#0D8A4E" style={{ verticalAlign: 'middle', marginRight: 6 }} />
            REGIONAL FEDERATION GROWTH INDEX
          </h3>
          <table className="ebf-table">
            <thead>
              <tr>
                <th>Region</th>
                <th>Clubs</th>
                <th>Players</th>
                <th>Courts</th>
              </tr>
            </thead>
            <tbody>
              {REGIONAL_FEDERATIONS.map((rf) => (
                <tr key={rf.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{rf.name}</div>
                    <div style={{ fontSize: '0.73rem', color: '#64748B' }}>{rf.capital}</div>
                  </td>
                  <td>{rf.clubs}</td>
                  <td style={{ fontWeight: 700 }}>{rf.registeredPlayers.toLocaleString()}</td>
                  <td>{rf.courts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
