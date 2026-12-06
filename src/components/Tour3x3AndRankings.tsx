import React, { useState } from 'react';
import { CheckCircle2, Flame, MapPin } from 'lucide-react';
import { CLUBS } from '../data/ethiopiaData';
import {
  FIBA_RANKING_OVERVIEW,
  RANKINGS_3X3_PLAYERS,
  REGIONAL_FEDERATIONS,
  TOUR_3X3_STOPS,
} from '../data/branchesData';
import {
  UI_COPY,
  localize3x3Player,
  localizeCity,
  localizeClub,
  localizeRankingItem,
  localizeRegionalFed,
  localizeTourStop,
} from '../i18n/translations';
import { LanguageMode } from '../types';
import { ClubBadge } from './BrandVisuals';

export const Tour3x3Branch: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const [tab, setTab] = useState<'stops' | 'rankings' | 'register'>('stops');
  const [cat, setCat] = useState<'Men' | 'Women' | 'U21'>('Men');
  const [registeredTeam, setRegisteredTeam] = useState<string | null>(null);
  const [teamName, setTeamName] = useState('');
  const [city, setCity] = useState('Addis Ababa');

  const t = UI_COPY[lang].tour3x3;
  const th = UI_COPY[lang].home;
  const tc = UI_COPY[lang].competitions;

  const stops = TOUR_3X3_STOPS.map((s) => localizeTourStop(s, lang));
  const players = RANKINGS_3X3_PLAYERS.filter((p) => p.category === cat).map((p) =>
    localize3x3Player(p, lang),
  );

  const catLabel = (c: 'Men' | 'Women' | 'U21') =>
    c === 'Men' ? t.men : c === 'Women' ? t.women : t.u21;

  return (
    <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 56 }}>
      <div className="ebf-card" style={{ padding: '20px 22px', marginBottom: 18 }}>
        <h1 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 4px', color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Flame size={20} color="#F97316" />
          {t.title}
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          {t.sub}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {[
          { id: 'stops', label: t.stopsTab },
          { id: 'rankings', label: t.rankingsTab },
          { id: 'register', label: t.registerTab },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as typeof tab)}
            className={tab === item.id ? 'ebf-btn-primary' : 'ebf-btn-outline'}
            style={{ padding: '7px 14px', fontSize: '0.82rem' }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'stops' && (
        <div className="grid-2">
          {stops.map((s, idx) => {
            const rawStatus = TOUR_3X3_STOPS[idx].status;
            return (
              <div key={s.id} className="ebf-card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontSize: '0.96rem', color: 'var(--text-heading)' }}>{s.name}</strong>
                  <span
                    className="ebf-pill"
                    style={{
                      background:
                        rawStatus === 'Completed'
                          ? 'rgba(16, 185, 129, 0.14)'
                          : rawStatus === 'Registration Open'
                          ? 'rgba(245, 158, 11, 0.14)'
                          : 'var(--ebf-blue-soft)',
                      color:
                        rawStatus === 'Completed'
                          ? '#10B981'
                          : rawStatus === 'Registration Open'
                          ? '#F59E0B'
                          : 'var(--ebf-blue)',
                    }}
                  >
                    {s.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  <MapPin size={13} style={{ verticalAlign: 'middle' }} /> {s.city} · {s.date}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginTop: 12, color: 'var(--text-secondary)' }}>
                  <span>{t.prize}: <strong style={{ color: 'var(--text-heading)' }}>{s.prizeEtb}</strong></span>
                  <span>{s.teamsRegistered} {t.teams}</span>
                </div>
                {s.winner && (
                  <div style={{ marginTop: 8, fontSize: '0.8rem', color: '#10B981', fontWeight: 700 }}>
                    {t.winner}: {s.winner}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'rankings' && (
        <div className="ebf-card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)' }}>
              {t.playerRankings}
            </h2>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['Men', 'Women', 'U21'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={cat === c ? 'ebf-btn-primary' : 'ebf-btn-outline'}
                  style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                >
                  {catLabel(c)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="ebf-table">
              <thead>
                <tr>
                  <th>{th.colRank}</th>
                  <th>{tc.colPlayer}</th>
                  <th>{t.colCity}</th>
                  <th style={{ textAlign: 'center' }}>{t.colEvents}</th>
                  <th style={{ textAlign: 'right' }}>{t.colPoints}</th>
                </tr>
              </thead>
              <tbody>
                {players.map((p) => (
                  <tr key={p.name}>
                    <td className="tabular-nums" style={{ fontWeight: 800, color: '#F97316' }}>{p.rank}</td>
                    <td style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{p.name}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{p.city}</td>
                    <td className="tabular-nums" style={{ textAlign: 'center' }}>{p.events}</td>
                    <td style={{ textAlign: 'right' }}>
                      <span className="pts-badge">{p.points.toLocaleString()}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'register' && (
        <div className="grid-2">
          <div className="ebf-card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 12px', color: 'var(--text-heading)' }}>
              {t.registerTitle}
            </h2>
            {registeredTeam ? (
              <div style={{ padding: 14, background: 'rgba(16, 185, 129, 0.12)', borderRadius: 10, color: '#10B981' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <CheckCircle2 size={18} /> {t.registeredMsg} {registeredTeam}
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.84rem' }}>
                  {t.addedPool} {localizeCity(city, lang)}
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
                  placeholder={t.teamPlaceholder}
                  className="ebf-input"
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <select value={city} onChange={(e) => setCity(e.target.value)} className="ebf-input">
                    {['Hawassa', 'Bahir Dar', 'Addis Ababa', 'Dire Dawa', 'Adama'].map((c) => (
                      <option key={c} value={c}>
                        {localizeCity(c, lang)}
                      </option>
                    ))}
                  </select>
                  <select className="ebf-input">
                    <option>{t.menOpen}</option>
                    <option>{t.womenOpen}</option>
                    <option>{t.u21Youth}</option>
                  </select>
                </div>
                <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                  {t.registerBtn}
                </button>
              </form>
            )}
          </div>

          <div className="ebf-card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 10px', color: 'var(--text-heading)' }}>
              {t.rulesTitle}
            </h3>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              <li>{t.rule1}</li>
              <li>{t.rule2}</li>
              <li>{t.rule3}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export const RankingsBranch: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const [tableTab, setTableTab] = useState<'clubs' | 'regions'>('clubs');
  const [clubDivision, setClubDivision] = useState<'Men Premier' | 'Women Premier'>('Men Premier');

  const t = UI_COPY[lang].rankings;
  const th = UI_COPY[lang].home;
  const tc = UI_COPY[lang].competitions;

  const rankingOverview = FIBA_RANKING_OVERVIEW.map((r) => localizeRankingItem(r, lang));
  const clubs = CLUBS.filter((c) => c.division === clubDivision).map((c) => localizeClub(c, lang));
  const regions = REGIONAL_FEDERATIONS.map((rf) => localizeRegionalFed(rf, lang));

  return (
    <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 56 }}>
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 4px', color: 'var(--text-heading)' }}>
          {t.title}
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          {t.sub}
        </p>
      </div>

      {/* FIBA World & Africa Cards */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        {rankingOverview.map((r) => (
          <div key={r.category} className="ebf-card" style={{ padding: 16 }}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700 }}>{r.category}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
              <span className="font-display tabular-nums" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--ebf-blue)' }}>
                {r.worldRank}
              </span>
              <span style={{ color: '#10B981', fontWeight: 700, fontSize: '0.76rem' }}>{r.delta}</span>
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 6 }}>
              {t.africa}: <strong>{r.africaRank}</strong> · {t.zone5}: <strong>{r.zone5Rank}</strong>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          onClick={() => setTableTab('clubs')}
          className={tableTab === 'clubs' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.clubPowerTab}
        </button>
        <button
          onClick={() => setTableTab('regions')}
          className={tableTab === 'regions' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.regionsTab}
        </button>
      </div>

      {tableTab === 'clubs' ? (
        <div className="ebf-card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)' }}>
              {t.clubPowerTab}
            </h2>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['Men Premier', 'Women Premier'] as const).map((div) => (
                <button
                  key={div}
                  onClick={() => setClubDivision(div)}
                  className={clubDivision === div ? 'ebf-btn-primary' : 'ebf-btn-outline'}
                  style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                >
                  {div === 'Men Premier' ? th.menPremier : th.womenPremier}
                </button>
              ))}
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="ebf-table">
              <thead>
                <tr>
                  <th>{th.colRank}</th>
                  <th>{tc.colClub}</th>
                  <th style={{ textAlign: 'center' }}>{t.winPct}</th>
                  <th style={{ textAlign: 'center' }}>{t.diff}</th>
                  <th style={{ textAlign: 'right' }}>{t.rating}</th>
                </tr>
              </thead>
              <tbody>
                {clubs.map((c, idx) => {
                  const diff = c.pf - c.pa;
                  return (
                    <tr key={c.id}>
                      <td className="tabular-nums" style={{ fontWeight: 800 }}>{idx + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <ClubBadge shortName={c.shortName} primary={c.primaryColor} secondary={c.secondaryColor} size={24} />
                          <span style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{c.name}</span>
                        </div>
                      </td>
                      <td className="tabular-nums" style={{ textAlign: 'center' }}>{Math.round((c.w / c.gp) * 100)}%</td>
                      <td
                        className="tabular-nums"
                        style={{ textAlign: 'center', color: diff >= 0 ? '#10B981' : '#F43F5E', fontWeight: 700 }}
                      >
                        {diff >= 0 ? `+${diff}` : diff}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="pts-badge">{(720 - idx * 34 + diff * 0.4).toFixed(0)}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="ebf-card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)' }}>
              {t.regionsTab}
            </h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="ebf-table">
              <thead>
                <tr>
                  <th>{t.region}</th>
                  <th style={{ textAlign: 'center' }}>{t.clubs}</th>
                  <th style={{ textAlign: 'center' }}>{t.players}</th>
                  <th style={{ textAlign: 'right' }}>{t.courts}</th>
                </tr>
              </thead>
              <tbody>
                {regions.map((rf) => (
                  <tr key={rf.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{rf.name}</div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{rf.capital}</div>
                    </td>
                    <td className="tabular-nums" style={{ textAlign: 'center' }}>{rf.clubs}</td>
                    <td className="tabular-nums" style={{ textAlign: 'center', fontWeight: 700 }}>{rf.registeredPlayers.toLocaleString()}</td>
                    <td className="tabular-nums" style={{ textAlign: 'right' }}>{rf.courts}</td>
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
