import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Gamepad2,
  MapPin,
  Play,
  Sun,
  Volume2,
} from 'lucide-react';
import { NEWS_ARTICLES } from '../data/ethiopiaData';
import {
  COURT_PROJECTS,
  ESPORTS_STANDINGS,
  MEDIA_HIGHLIGHTS,
  OFFICIAL_DOCUMENTS,
  REGIONAL_FEDERATIONS,
} from '../data/branchesData';
import {
  UI_COPY,
  localizeArticle,
  localizeCity,
  localizeCourt,
  localizeDocument,
  localizeEsports,
  localizeMedia,
  localizeRegionalFed,
} from '../i18n/translations';
import { LanguageMode, NewsArticle, OfficialDocument } from '../types';
import { EthiopiaCourtsMap } from './BrandVisuals';

const ARTICLE_IMAGES: Record<string, string> = {
  n1: '/images/news-team.jpg',
  n2: '/images/news-youth.jpg',
  n4: '/images/news-women.jpg',
};

export const NewsMediaBranch: React.FC<{ lang: LanguageMode; onSelectArticle: (a: NewsArticle) => void }> = ({
  lang,
  onSelectArticle,
}) => {
  const [view, setView] = useState<'articles' | 'media'>('articles');
  const [category, setCategory] = useState<'ALL' | NewsArticle['category']>('ALL');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const t = UI_COPY[lang].news;
  const tn = lang === 'am'
    ? {
        ALL: t.all,
        'National Team': 'ብሔራዊ ቡድን',
        'Premier League': 'ፕሪሚየር ሊግ',
        '3x3': '3x3',
        'Youth & Schools': 'ወጣቶች እና ት/ቤቶች',
        Official: 'ይፋዊ መግለጫ',
      }
    : {
        ALL: t.all,
        'National Team': 'National Team',
        'Premier League': 'Premier League',
        '3x3': '3x3',
        'Youth & Schools': 'Youth & Schools',
        Official: 'Official',
      };

  const filteredRawArticles =
    category === 'ALL' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((n) => n.category === category);
  const mediaList = MEDIA_HIGHLIGHTS.map((m) => localizeMedia(m, lang));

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

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <button
          onClick={() => setView('articles')}
          className={view === 'articles' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.articlesTab} ({NEWS_ARTICLES.length})
        </button>
        <button
          onClick={() => setView('media')}
          className={view === 'media' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.mediaTab} ({MEDIA_HIGHLIGHTS.length})
        </button>
      </div>

      {view === 'articles' ? (
        <>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
            {(['ALL', 'National Team', 'Premier League', '3x3', 'Youth & Schools', 'Official'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: category === cat ? '1px solid var(--ebf-blue)' : '1px solid var(--border)',
                    background: category === cat ? 'var(--ebf-blue)' : 'var(--bg-card)',
                    color: category === cat ? '#FFFFFF' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                  }}
                >
                  {tn[cat]}
                </button>
              ),
            )}
          </div>

          <div className="grid-3">
            {filteredRawArticles.map((rawA) => {
              const a = localizeArticle(rawA, lang);
              const img = ARTICLE_IMAGES[rawA.id];
              return (
                <article
                  key={a.id}
                  className="ebf-card ebf-card-hover"
                  style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  onClick={() => onSelectArticle(rawA)}
                >
                  <div>
                    {img && (
                      <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: '#0B2218' }}>
                        <img src={img} alt={a.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      </div>
                    )}
                    <div style={{ padding: 18 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--ebf-blue)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {a.category}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{a.date}</span>
                      </div>
                      <h3 className="font-display" style={{ margin: '0 0 8px', fontSize: '1.3rem', fontWeight: 800, lineHeight: 1.08, textTransform: 'uppercase', color: 'var(--text-heading)' }}>
                        {a.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{a.summary}</p>
                    </div>
                  </div>
                  <div style={{ padding: '0 18px 16px', fontSize: '0.78rem', color: 'var(--ebf-blue)', fontWeight: 700 }}>
                    {t.read} ({a.readTime}) →
                  </div>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <div className="grid-2">
          {mediaList.map((m) => {
            const isPlaying = playingId === m.id;
            return (
              <div
                key={m.id}
                className="ebf-card"
                style={{
                  padding: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                  borderColor: isPlaying ? 'var(--ebf-blue)' : undefined,
                }}
              >
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--ebf-blue)', fontWeight: 800, textTransform: 'uppercase' }}>
                    {m.category} · {m.lowDataSize}
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginTop: 4, color: 'var(--text-heading)' }}>{m.title}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>{m.venue}</div>
                </div>
                <button
                  onClick={() => setPlayingId(isPlaying ? null : m.id)}
                  className="ebf-btn-primary"
                  style={{ flexShrink: 0, padding: '8px 14px', fontSize: '0.8rem' }}
                >
                  {isPlaying ? <Volume2 size={14} /> : <Play size={14} />}
                  {isPlaying ? t.playing : m.duration}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const DevelopmentBranch: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const [tab, setTab] = useState<'courts' | 'coaching'>('courts');
  const [selectedCourtId, setSelectedCourtId] = useState(COURT_PROJECTS[0].id);
  const [pledgedTotal, setPledgedTotal] = useState(42);
  const [clinicSubmitted, setClinicSubmitted] = useState(false);

  const t = UI_COPY[lang].development;
  const rawCourt = COURT_PROJECTS.find((c) => c.id === selectedCourtId) ?? COURT_PROJECTS[0];
  const selectedCourt = localizeCourt(rawCourt, lang);

  const clinics =
    lang === 'am'
      ? [
          {
            title: 'የWABC ደረጃ 1 የማህበረሰብ እና ት/ቤት አሰልጣኞች ስልጠና',
            meta: 'ታህሳስ 18–20 · አራት ኪሎ ጂም እና ዙም',
          },
          {
            title: 'የፊባ iRef የኢትዮጵያ ዳኞች ስልጠና',
            meta: 'ጥር 04–06 · ሐዋሳ እና ባህር ዳር',
          },
          {
            title: 'የሴቶች ቅርጫት ኳስ እና የወጣቶች ደህንነት ስልጠና',
            meta: 'በየወሩ · ኦንላይን + ክልላዊ',
          },
        ]
      : [
          {
            title: 'WABC Level 1 Community & School Coach Clinic',
            meta: 'Dec 18–20 · Arat Kilo Gym & Zoom',
          },
          {
            title: 'FIBA iRef Ethiopia Officiating Clinic',
            meta: 'Jan 04–06 · Hawassa & Bahir Dar',
          },
          {
            title: 'Girls Hoops & Youth Safeguarding',
            meta: 'Monthly · Online + Regional',
          },
        ];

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

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <button
          onClick={() => setTab('courts')}
          className={tab === 'courts' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.courtsTab}
        </button>
        <button
          onClick={() => setTab('coaching')}
          className={tab === 'coaching' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.coachingTab}
        </button>
      </div>

      {tab === 'courts' ? (
        <div className="grid-2">
          <EthiopiaCourtsMap
            lang={lang}
            projects={COURT_PROJECTS}
            selectedId={selectedCourtId}
            onSelect={setSelectedCourtId}
          />

          <div className="ebf-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="ebf-pill" style={{ background: 'rgba(16, 185, 129, 0.14)', color: '#10B981' }}>
                  {selectedCourt.status}
                </span>
                {selectedCourt.solarLit && (
                  <span style={{ fontSize: '0.76rem', color: '#F59E0B', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Sun size={14} /> {t.solarLed}
                  </span>
                )}
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '10px 0 4px', color: 'var(--text-heading)' }}>
                {selectedCourt.name}
              </h2>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 16 }}>
                <MapPin size={14} style={{ verticalAlign: 'middle' }} /> {selectedCourt.city}, {selectedCourt.region}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                <div style={{ padding: 12, background: 'var(--bg-surface)', borderRadius: 10 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>{t.surface}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', marginTop: 2, color: 'var(--text-heading)' }}>{selectedCourt.surface}</div>
                </div>
                <div style={{ padding: 12, background: 'var(--bg-surface)', borderRadius: 10 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>{t.youthServed}</div>
                  <div className="tabular-nums" style={{ fontWeight: 800, fontSize: '1rem', color: '#10B981', marginTop: 2 }}>
                    {selectedCourt.youthServed.toLocaleString()}+ {t.perYear}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
                {t.progress}: {selectedCourt.progressPct}% ({selectedCourt.partner})
              </div>
              <div style={{ height: 8, background: 'var(--bg-surface)', borderRadius: 99, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${selectedCourt.progressPct}%`,
                    height: '100%',
                    background: selectedCourt.progressPct === 100 ? '#10B981' : '#F59E0B',
                  }}
                />
              </div>
            </div>

            <div
              style={{
                padding: 14,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-heading)' }}>{pledgedTotal}</strong> {t.kitsPledged}
              </div>
              <button
                className="ebf-btn-primary"
                onClick={() => setPledgedTotal((n) => n + 1)}
                style={{ padding: '7px 12px', fontSize: '0.8rem' }}
              >
                {t.pledgeKit}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid-2">
          <div className="ebf-card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 12px', color: 'var(--text-heading)' }}>
              {t.clinicsTitle}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {clinics.map((prog) => (
                <div key={prog.title} style={{ padding: 12, background: 'var(--bg-surface)', borderRadius: 10, border: '1px solid var(--border)' }}>
                  <strong style={{ fontSize: '0.88rem', color: 'var(--text-heading)' }}>{prog.title}</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>{prog.meta}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="ebf-card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 12px', color: 'var(--text-heading)' }}>
              {t.enrollTitle}
            </h2>
            {clinicSubmitted ? (
              <div style={{ padding: 14, background: 'rgba(16, 185, 129, 0.12)', borderRadius: 10, color: '#10B981', fontWeight: 600 }}>
                <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                {t.enrolledMsg}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setClinicSubmitted(true);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <input required placeholder={t.fullName} className="ebf-input" />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <select className="ebf-input">
                    <option>{t.clinicRole1}</option>
                    <option>{t.clinicRole2}</option>
                    <option>{t.clinicRole3}</option>
                  </select>
                  <select className="ebf-input">
                    {['Addis Ababa', 'Oromia', 'Sidama', 'Amhara', 'Tigray', 'Dire Dawa'].map((r) => (
                      <option key={r} value={r}>
                        {localizeCity(r, lang)}
                      </option>
                    ))}
                  </select>
                </div>
                <input required placeholder={t.phoneEmail} className="ebf-input" />
                <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                  {t.submitReg}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const EsportsBranch: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const [joined, setJoined] = useState(false);

  const t = UI_COPY[lang].esports;
  const th = UI_COPY[lang].home;
  const tc = UI_COPY[lang].competitions;
  const standings = ESPORTS_STANDINGS.map((e) => localizeEsports(e, lang));

  return (
    <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 56 }}>
      <div className="ebf-card" style={{ padding: '20px 22px', marginBottom: 18 }}>
        <h1 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 4px', color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Gamepad2 size={20} color="var(--ebf-blue)" />
          {t.title}
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          {t.sub}
        </p>
      </div>

      <div className="grid-2">
        <div className="ebf-card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)' }}>
              {t.standingsTitle}
            </h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="ebf-table">
              <thead>
                <tr>
                  <th>{th.colRank}</th>
                  <th>{t.gamerTag}</th>
                  <th>{t.city}</th>
                  <th style={{ textAlign: 'center' }}>{tc.colWl}</th>
                  <th style={{ textAlign: 'right' }}>{th.colDiff}</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((e) => (
                  <tr key={e.gamerTag}>
                    <td className="tabular-nums" style={{ fontWeight: 800, color: 'var(--ebf-blue)' }}>{e.rank}</td>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{e.gamerTag}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{e.playerName}</div>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{e.city}</td>
                    <td className="tabular-nums" style={{ textAlign: 'center', fontWeight: 700 }}>{e.wins}-{e.losses}</td>
                    <td
                      className="tabular-nums"
                      style={{ textAlign: 'right', fontWeight: 700, color: e.ptsDiff.startsWith('+') ? '#10B981' : '#F43F5E' }}
                    >
                      {e.ptsDiff}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="ebf-card" style={{ padding: 20 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 8px', color: 'var(--text-heading)' }}>
            {t.tryoutsTitle}
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 0 }}>
            {t.tryoutsSub}
          </p>
          {joined ? (
            <div style={{ padding: 14, background: 'var(--ebf-blue-soft)', borderRadius: 10, color: 'var(--ebf-blue)', fontWeight: 600 }}>
              <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {t.joinedMsg}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <input required placeholder={t.tagPlaceholder} className="ebf-input" />
              <input required placeholder={t.posPlaceholder} className="ebf-input" />
              <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                {t.registerBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const AboutAndDocsBranch: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const [tab, setTab] = useState<'docs' | 'regions'>('docs');
  const [regionQuery, setRegionQuery] = useState('');
  const [previewDocId, setPreviewDocId] = useState<string>(OFFICIAL_DOCUMENTS[0].id);

  const t = UI_COPY[lang].about;
  const tr = UI_COPY[lang].rankings;

  const docs = OFFICIAL_DOCUMENTS.map((d) => localizeDocument(d, lang));
  const previewDoc = docs.find((d) => d.id === previewDocId) ?? docs[0];

  const regions = REGIONAL_FEDERATIONS.map((rf) => localizeRegionalFed(rf, lang));
  const filteredRegions = regions.filter(
    (r) =>
      !regionQuery.trim() ||
      r.name.toLowerCase().includes(regionQuery.toLowerCase()) ||
      r.capital.toLowerCase().includes(regionQuery.toLowerCase()),
  );

  const downloadDoc = (doc: OfficialDocument) => {
    const blob = new Blob([`${doc.title}\nVersion: ${doc.version}\n\n${doc.contentPreview}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.id}-ebf-ethiopia.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 56 }}>
      <div className="ebf-card" style={{ padding: '20px 22px', marginBottom: 18 }}>
        <h1 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 6px', color: 'var(--text-heading)' }}>
          {t.title}
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', maxWidth: 700, lineHeight: 1.55, fontSize: '0.86rem' }}>
          {t.sub}
        </p>
        <div className="grid-4" style={{ marginTop: 16 }}>
          {[
            { label: t.statMember, val: t.statMemberVal },
            { label: t.statRegions, val: t.statRegionsVal },
            { label: t.statPlayers, val: t.statPlayersVal },
            { label: t.statTarget, val: t.statTargetVal },
          ].map((stat) => (
            <div key={stat.label} style={{ background: 'var(--bg-surface)', borderRadius: 10, padding: 12, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>{stat.label}</div>
              <div className="font-display" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--ebf-blue)', marginTop: 2 }}>
                {stat.val}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <button
          onClick={() => setTab('docs')}
          className={tab === 'docs' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.docsTab}
        </button>
        <button
          onClick={() => setTab('regions')}
          className={tab === 'regions' ? 'ebf-btn-primary' : 'ebf-btn-outline'}
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          {t.regionsTab}
        </button>
      </div>

      {tab === 'docs' ? (
        <div className="grid-2">
          <div className="ebf-card" style={{ padding: 18 }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 12px', color: 'var(--text-heading)' }}>
              {t.documentsTitle}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {docs.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => setPreviewDocId(doc.id)}
                  style={{
                    padding: 12,
                    borderRadius: 10,
                    border: previewDoc.id === doc.id ? '2px solid var(--ebf-blue)' : '1px solid var(--border)',
                    background: previewDoc.id === doc.id ? 'var(--bg-surface)' : 'var(--bg-card)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <strong style={{ fontSize: '0.86rem', color: 'var(--text-heading)' }}>{doc.title}</strong>
                    <span style={{ fontSize: '0.72rem', color: '#10B981', fontWeight: 700 }}>{doc.sizeLabel}</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {doc.category} · {doc.version}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ebf-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', color: 'var(--text-heading)' }}>{previewDoc.title}</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{previewDoc.summary}</p>
              <pre
                style={{
                  background: '#0F172A',
                  color: '#E2E8F0',
                  padding: 14,
                  borderRadius: 10,
                  fontSize: '0.78rem',
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.55,
                  border: '1px solid var(--border)',
                }}
              >
                {previewDoc.contentPreview}
              </pre>
            </div>
            <button
              className="ebf-btn-primary"
              style={{ justifyContent: 'center', marginTop: 12 }}
              onClick={() => downloadDoc(previewDoc)}
            >
              <Download size={16} /> {t.download} ({previewDoc.sizeLabel})
            </button>
          </div>
        </div>
      ) : (
        <div className="ebf-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: 0, color: 'var(--text-heading)' }}>
              {t.regionalTitle}
            </h2>
            <input
              value={regionQuery}
              onChange={(e) => setRegionQuery(e.target.value)}
              placeholder={t.filterPlaceholder}
              className="ebf-input"
              style={{ maxWidth: 260 }}
            />
          </div>

          <div className="grid-3">
            {filteredRegions.map((rf) => (
              <div key={rf.id} style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-heading)' }}>{rf.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: 600, marginTop: 2 }}>
                  {rf.capital}
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <span><strong>{rf.clubs}</strong> {tr.clubs}</span>
                  <span><strong>{rf.courts}</strong> {tr.courts}</span>
                  <span><strong>{rf.registeredPlayers}</strong> {tr.players}</span>
                </div>
                <div style={{ marginTop: 8, fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {rf.email}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
