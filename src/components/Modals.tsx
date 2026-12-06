import React, { useState } from 'react';
import { Radio, Search, X } from 'lucide-react';
import { CLUBS, COMPETITIONS, NEWS_ARTICLES, PLAYERS } from '../data/ethiopiaData';
import { OFFICIAL_DOCUMENTS } from '../data/branchesData';
import {
  UI_COPY,
  localizeArticle,
  localizeClub,
  localizeCompetition,
  localizeDocument,
  localizeGame,
  localizePlayer,
} from '../i18n/translations';
import { BranchId, GameMatch, LanguageMode, NewsArticle } from '../types';
import { ClubBadge } from './BrandVisuals';

export const GameDetailModal: React.FC<{
  lang: LanguageMode;
  game: GameMatch | null;
  onClose: () => void;
}> = ({ lang, game, onClose }) => {
  const [tab, setTab] = useState<'box' | 'pbp'>('box');
  if (!game) return null;

  const t = UI_COPY[lang].modals;
  const tc = UI_COPY[lang].competitions;
  const localizedGame = localizeGame(game, lang);
  const rawHome = CLUBS.find((c) => c.id === game.homeTeamId);
  const rawAway = CLUBS.find((c) => c.id === game.awayTeamId);
  const home = rawHome ? localizeClub(rawHome, lang) : undefined;
  const away = rawAway ? localizeClub(rawAway, lang) : undefined;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        className="ebf-card"
        style={{ width: '100%', maxWidth: 800, maxHeight: '90vh', overflowY: 'auto', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            background: 'var(--bg-surface)',
            borderBottom: '1px solid var(--border)',
            padding: '18px 22px',
            borderRadius: '14px 14px 0 0',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {localizedGame.status === 'LIVE' && <span className="live-dot-red" />}
              <span style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--ebf-blue)', textTransform: 'uppercase' }}>
                {localizedGame.competitionName} · {localizedGame.quarterOrTime}
              </span>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                borderRadius: 8,
                padding: 6,
                cursor: 'pointer',
              }}
            >
              <X size={16} />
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
                  size={44}
                />
              )}
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-heading)' }}>{home?.name}</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{home?.city}</div>
            </div>

            <div>
              <div className="font-display tabular-nums" style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--ebf-blue)' }}>
                {localizedGame.status === 'UPCOMING' ? tc.vs : `${localizedGame.homeScore} : ${localizedGame.awayScore}`}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>{localizedGame.venue}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{t.attendance}: {localizedGame.attendance}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              {away && (
                <ClubBadge
                  shortName={away.shortName}
                  primary={away.primaryColor}
                  secondary={away.secondaryColor}
                  size={44}
                />
              )}
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-heading)' }}>{away?.name}</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{away?.city}</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: 8,
              padding: '7px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: '#10B981',
              fontWeight: 600,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Radio size={14} /> {localizedGame.radioStream}
            </span>
            <span>{t.lowDataCompatible}</span>
          </div>
        </div>

        <div style={{ padding: 20 }}>
          {localizedGame.quarters.length > 0 && (
            <table className="ebf-table" style={{ marginBottom: 18 }}>
              <thead>
                <tr>
                  <th>{t.team}</th>
                  {localizedGame.quarters.map((q) => (
                    <th key={q.q}>{q.q}</th>
                  ))}
                  <th>{t.total}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 700 }}>{home?.shortName}</td>
                  {localizedGame.quarters.map((q) => (
                    <td key={q.q} className="tabular-nums">{q.home}</td>
                  ))}
                  <td className="tabular-nums" style={{ fontWeight: 800 }}>{localizedGame.homeScore}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700 }}>{away?.shortName}</td>
                  {localizedGame.quarters.map((q) => (
                    <td key={q.q} className="tabular-nums">{q.away}</td>
                  ))}
                  <td className="tabular-nums" style={{ fontWeight: 800 }}>{localizedGame.awayScore}</td>
                </tr>
              </tbody>
            </table>
          )}

          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button
              onClick={() => setTab('box')}
              className={tab === 'box' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
            >
              {t.boxScore}
            </button>
            <button
              onClick={() => setTab('pbp')}
              className={tab === 'pbp' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
            >
              {t.playByPlay} ({localizedGame.playByPlay.length})
            </button>
          </div>

          {tab === 'pbp' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {localizedGame.playByPlay.map((line, i) => (
                <div
                  key={i}
                  style={{
                    padding: '10px 12px',
                    background: 'var(--bg-surface)',
                    borderRadius: 8,
                    borderLeft: '3px solid var(--ebf-blue)',
                    fontSize: '0.84rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          ) : localizedGame.homeBox.length === 0 ? (
            <div style={{ padding: 18, background: 'var(--bg-surface)', borderRadius: 10, color: 'var(--text-muted)', fontSize: '0.86rem' }}>
              {t.pendingBoxScore}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: home?.name ?? t.homeSide, rows: localizedGame.homeBox },
                { label: away?.name ?? t.awaySide, rows: localizedGame.awayBox },
              ].map((side) => (
                <div key={side.label}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '0.9rem', color: 'var(--text-heading)' }}>{side.label}</h4>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="ebf-table">
                      <thead>
                        <tr>
                          <th>{tc.colPlayer}</th>
                          <th>{tc.colPos}</th>
                          <th>{t.min}</th>
                          <th>{t.pts}</th>
                          <th>{t.reb}</th>
                          <th>{t.ast}</th>
                          <th>{t.stl}</th>
                          <th>{t.fg}</th>
                          <th>{t.threePt}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {side.rows.map((r) => (
                          <tr key={r.player}>
                            <td style={{ fontWeight: 600 }}>{r.player}</td>
                            <td>{r.pos}</td>
                            <td className="tabular-nums">{r.min}</td>
                            <td className="tabular-nums" style={{ fontWeight: 800, color: 'var(--ebf-blue)' }}>{r.pts}</td>
                            <td className="tabular-nums">{r.reb}</td>
                            <td className="tabular-nums">{r.ast}</td>
                            <td className="tabular-nums">{r.stl}</td>
                            <td className="tabular-nums">{r.fg}</td>
                            <td className="tabular-nums">{r.threePt}</td>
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
  lang: LanguageMode;
  article: NewsArticle | null;
  onClose: () => void;
}> = ({ lang, article, onClose }) => {
  if (!article) return null;
  const a = localizeArticle(article, lang);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        className="ebf-card"
        style={{ width: '100%', maxWidth: 680, maxHeight: '88vh', overflowY: 'auto', padding: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span
            className="ebf-pill"
            style={{ background: 'var(--ebf-blue-soft)', color: 'var(--ebf-blue)' }}
          >
            {a.category}
          </span>
          <button
            onClick={onClose}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              borderRadius: 8,
              padding: 6,
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>
        <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '6px 0', color: 'var(--text-heading)' }}>
          {a.title}
        </h2>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 16 }}>
          {a.author} · {a.location} · {a.date} · {a.readTime}
        </div>
        <p style={{ fontWeight: 600, fontSize: '0.96rem', lineHeight: 1.55, color: 'var(--text-primary)' }}>{a.summary}</p>
        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '16px 0' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, lineHeight: 1.65, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          {a.body.map((para, idx) => (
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
  lang: LanguageMode;
  open: boolean;
  onClose: () => void;
  onNavigate: (b: BranchId) => void;
  onSelectArticle: (a: NewsArticle) => void;
}> = ({ lang, open, onClose, onNavigate, onSelectArticle }) => {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const t = UI_COPY[lang].modals;
  const q = query.trim().toLowerCase();

  const matchedClubs = CLUBS.map((c) => localizeClub(c, lang))
    .filter((c, i) => !q || c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q) || CLUBS[i].name.toLowerCase().includes(q))
    .slice(0, 4);

  const matchedPlayers = PLAYERS.map((p) => localizePlayer(p, lang))
    .filter((p, i) => !q || p.name.toLowerCase().includes(q) || p.birthplace.toLowerCase().includes(q) || PLAYERS[i].name.toLowerCase().includes(q))
    .slice(0, 4);

  const matchedComps = COMPETITIONS.map((c) => localizeCompetition(c, lang))
    .filter((c, i) => !q || c.name.toLowerCase().includes(q) || COMPETITIONS[i].name.toLowerCase().includes(q))
    .slice(0, 3);

  const matchedNews = NEWS_ARTICLES.map((raw, i) => ({ raw, loc: localizeArticle(raw, lang), idx: i }))
    .filter(({ raw, loc }) => !q || loc.title.toLowerCase().includes(q) || raw.title.toLowerCase().includes(q) || loc.category.toLowerCase().includes(q))
    .slice(0, 3);

  const matchedDocs = OFFICIAL_DOCUMENTS.map((d) => localizeDocument(d, lang))
    .filter((d, i) => !q || d.title.toLowerCase().includes(q) || OFFICIAL_DOCUMENTS[i].title.toLowerCase().includes(q))
    .slice(0, 2);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 65,
        background: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '64px 16px 16px',
      }}
      onClick={onClose}
    >
      <div
        className="ebf-card"
        style={{ width: '100%', maxWidth: 640, padding: 18, maxHeight: '80vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: '2px solid var(--ebf-blue)',
            borderRadius: 10,
            padding: '10px 14px',
            background: 'var(--bg-input)',
          }}
        >
          <Search size={18} color="var(--text-muted)" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            style={{
              border: 'none',
              outline: 'none',
              flex: 1,
              fontSize: '0.92rem',
              background: 'transparent',
              color: 'var(--text-primary)',
            }}
          />
          <button
            onClick={onClose}
            style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
              {t.clubsTeams}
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
                  style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                >
                  {c.name} ({c.city})
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>{t.playersLabel}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {matchedPlayers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onNavigate('national-teams');
                    onClose();
                  }}
                  className="ebf-btn-outline"
                  style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                >
                  #{p.number} {p.name} · {p.ppg} {t.ppg}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
              {t.compsDocs}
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
                    border: '1px solid var(--border)',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-heading)',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.84rem',
                  }}
                >
                  {c.name} — <span style={{ color: '#10B981' }}>{c.status}</span>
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
                    border: '1px solid var(--border)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-heading)',
                    cursor: 'pointer',
                    fontSize: '0.84rem',
                  }}
                >
                  📄 {d.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>{t.newsLabel}</div>
            {matchedNews.map(({ raw, loc }) => (
              <div
                key={raw.id}
                onClick={() => {
                  onSelectArticle(raw);
                  onClose();
                }}
                style={{
                  padding: '8px 10px',
                  borderBottom: '1px solid var(--border)',
                  cursor: 'pointer',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  color: 'var(--text-heading)',
                }}
              >
                {loc.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
