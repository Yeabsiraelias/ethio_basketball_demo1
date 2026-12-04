import React, { useState } from 'react';
import { Radio, Search, X } from 'lucide-react';
import { CLUBS, COMPETITIONS, NEWS_ARTICLES, PLAYERS } from '../data/ethiopiaData';
import { OFFICIAL_DOCUMENTS } from '../data/branchesData';
import { BranchId, GameMatch, NewsArticle } from '../types';
import { ClubBadge } from './BrandVisuals';

export const GameDetailModal: React.FC<{
  game: GameMatch | null;
  onClose: () => void;
}> = ({ game, onClose }) => {
  const [tab, setTab] = useState<'box' | 'pbp'>('box');
  if (!game) return null;

  const home = CLUBS.find((c) => c.id === game.homeTeamId);
  const away = CLUBS.find((c) => c.id === game.awayTeamId);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(4, 11, 28, 0.78)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        className="ebf-card"
        style={{ width: '100%', maxWidth: 820, maxHeight: '90vh', overflowY: 'auto', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #07122B 0%, #132859 100%)',
            color: '#FFFFFF',
            padding: '18px 22px',
            borderRadius: '14px 14px 0 0',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {game.status === 'LIVE' && <span className="live-dot" />}
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#F4B400', textTransform: 'uppercase' }}>
                {game.competitionName} · {game.quarterOrTime}
              </span>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: 'none',
                color: '#FFFFFF',
                borderRadius: 8,
                padding: 6,
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: 16,
              marginTop: 16,
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              {home && (
                <ClubBadge
                  shortName={home.shortName}
                  primary={home.primaryColor}
                  secondary={home.secondaryColor}
                  size={48}
                />
              )}
              <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{home?.name}</div>
              <div style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>{home?.city}</div>
            </div>

            <div>
              <div className="font-display" style={{ fontSize: '2.5rem', fontWeight: 800, color: '#F4B400' }}>
                {game.status === 'UPCOMING' ? 'VS' : `${game.homeScore} : ${game.awayScore}`}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>{game.venue}</div>
              <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>Attendance: {game.attendance}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              {away && (
                <ClubBadge
                  shortName={away.shortName}
                  primary={away.primaryColor}
                  secondary={away.secondaryColor}
                  size={48}
                />
              )}
              <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{away?.name}</div>
              <div style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>{away?.city}</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
              background: 'rgba(13, 138, 78, 0.22)',
              border: '1px solid rgba(13, 138, 78, 0.5)',
              borderRadius: 8,
              padding: '7px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.78rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Radio size={14} color="#34D399" /> {game.radioStream}
            </span>
            <span style={{ color: '#A7F3D0', fontWeight: 600 }}>Low-Data Compatible</span>
          </div>
        </div>

        <div style={{ padding: 20 }}>
          {game.quarters.length > 0 && (
            <table className="ebf-table" style={{ marginBottom: 18 }}>
              <thead>
                <tr>
                  <th>Team</th>
                  {game.quarters.map((q) => (
                    <th key={q.q}>{q.q}</th>
                  ))}
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 700 }}>{home?.shortName}</td>
                  {game.quarters.map((q) => (
                    <td key={q.q}>{q.home}</td>
                  ))}
                  <td style={{ fontWeight: 800 }}>{game.homeScore}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700 }}>{away?.shortName}</td>
                  {game.quarters.map((q) => (
                    <td key={q.q}>{q.away}</td>
                  ))}
                  <td style={{ fontWeight: 800 }}>{game.awayScore}</td>
                </tr>
              </tbody>
            </table>
          )}

          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button
              onClick={() => setTab('box')}
              className={tab === 'box' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
              style={{ padding: '7px 14px' }}
            >
              Box Score
            </button>
            <button
              onClick={() => setTab('pbp')}
              className={tab === 'pbp' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
              style={{ padding: '7px 14px' }}
            >
              Play-by-Play ({game.playByPlay.length})
            </button>
          </div>

          {tab === 'pbp' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {game.playByPlay.map((line, i) => (
                <div
                  key={i}
                  style={{
                    padding: '10px 12px',
                    background: '#F8FAFC',
                    borderRadius: 8,
                    borderLeft: '3px solid #F4B400',
                    fontSize: '0.86rem',
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          ) : game.homeBox.length === 0 ? (
            <div style={{ padding: 18, background: '#F8FAFC', borderRadius: 10, color: '#475569' }}>
              Official match rosters & live FIBA LiveStats box score will activate 30 minutes before tip-off.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: home?.name ?? 'Home', rows: game.homeBox },
                { label: away?.name ?? 'Away', rows: game.awayBox },
              ].map((side) => (
                <div key={side.label}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '0.92rem' }}>{side.label}</h4>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="ebf-table">
                      <thead>
                        <tr>
                          <th>Player</th>
                          <th>Pos</th>
                          <th>MIN</th>
                          <th>PTS</th>
                          <th>REB</th>
                          <th>AST</th>
                          <th>STL</th>
                          <th>FG</th>
                          <th>3PT</th>
                        </tr>
                      </thead>
                      <tbody>
                        {side.rows.map((r) => (
                          <tr key={r.player}>
                            <td style={{ fontWeight: 600 }}>{r.player}</td>
                            <td>{r.pos}</td>
                            <td>{r.min}</td>
                            <td style={{ fontWeight: 700, color: '#07122B' }}>{r.pts}</td>
                            <td>{r.reb}</td>
                            <td>{r.ast}</td>
                            <td>{r.stl}</td>
                            <td>{r.fg}</td>
                            <td>{r.threePt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ArticleReaderModal: React.FC<{
  article: NewsArticle | null;
  onClose: () => void;
}> = ({ article, onClose }) => {
  if (!article) return null;
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(4, 11, 28, 0.78)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        className="ebf-card"
        style={{ width: '100%', maxWidth: 720, maxHeight: '88vh', overflowY: 'auto', padding: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span
            className="ebf-pill"
            style={{ background: `${article.accentColor}20`, color: article.accentColor }}
          >
            {article.category}
          </span>
          <button
            onClick={onClose}
            style={{ background: '#F1F5F9', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer' }}
          >
            <X size={18} />
          </button>
        </div>
        <h2 className="font-display" style={{ fontSize: '1.85rem', margin: '6px 0' }}>
          {article.title}
        </h2>
        <div style={{ fontSize: '0.84rem', color: '#0D8A4E', fontWeight: 600, marginBottom: 8 }}>
          {article.amharicTitle}
        </div>
        <div style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: 16 }}>
          {article.author} · {article.location} · {article.date} · {article.readTime}
        </div>
        <p style={{ fontWeight: 600, fontSize: '1rem', lineHeight: 1.55, color: '#1E293B' }}>{article.summary}</p>
        <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', margin: '16px 0' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, lineHeight: 1.65, color: '#334155' }}>
          {article.body.map((para, idx) => (
            <p key={idx} style={{ margin: 0 }}>
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export const GlobalSearchModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onNavigate: (b: BranchId) => void;
  onSelectArticle: (a: NewsArticle) => void;
}> = ({ open, onClose, onNavigate, onSelectArticle }) => {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedClubs = CLUBS.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q),
  ).slice(0, 4);
  const matchedPlayers = PLAYERS.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.birthplace.toLowerCase().includes(q),
  ).slice(0, 4);
  const matchedComps = COMPETITIONS.filter(
    (c) => !q || c.name.toLowerCase().includes(q),
  ).slice(0, 3);
  const matchedNews = NEWS_ARTICLES.filter(
    (n) => !q || n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q),
  ).slice(0, 3);
  const matchedDocs = OFFICIAL_DOCUMENTS.filter(
    (d) => !q || d.title.toLowerCase().includes(q),
  ).slice(0, 2);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 65,
        background: 'rgba(4, 11, 28, 0.78)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '64px 16px 16px',
      }}
      onClick={onClose}
    >
      <div
        className="ebf-card"
        style={{ width: '100%', maxWidth: 680, padding: 18, maxHeight: '80vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: '2px solid #07122B',
            borderRadius: 10,
            padding: '10px 14px',
          }}
        >
          <Search size={18} color="#475569" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Ethiopian clubs, players, Zone 5 qualifiers, 3x3, rules..."
            style={{ border: 'none', outline: 'none', flex: 1, fontSize: '0.95rem' }}
          />
          <button onClick={onClose} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: 6 }}>
              CLUBS & NATIONAL TEAMS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {matchedClubs.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onNavigate('competitions');
                    onClose();
                  }}
                  className="ebf-btn-outline"
                  style={{ padding: '6px 10px', fontSize: '0.82rem' }}
                >
                  {c.name} ({c.city})
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: 6 }}>PLAYERS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {matchedPlayers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onNavigate('national-teams');
                    onClose();
                  }}
                  className="ebf-btn-outline"
                  style={{ padding: '6px 10px', fontSize: '0.82rem' }}
                >
                  #{p.number} {p.name} · {p.ppg} PPG
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: 6 }}>
              COMPETITIONS & DOCUMENTS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {matchedComps.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onNavigate('competitions');
                    onClose();
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: '1px solid #E2E8F0',
                    background: '#F8FAFC',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  {c.name} — <span style={{ color: '#0D8A4E' }}>{c.status}</span>
                </button>
              ))}
              {matchedDocs.map((d) => (
                <button
                  key={d.id}
                  onClick={() => {
                    onNavigate('about');
                    onClose();
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: '1px solid #E2E8F0',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                  }}
                >
                  📄 {d.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: 6 }}>NEWS</div>
            {matchedNews.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  onSelectArticle(n);
                  onClose();
                }}
                style={{
                  padding: '8px 10px',
                  borderBottom: '1px solid #E2E8F0',
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                {n.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
