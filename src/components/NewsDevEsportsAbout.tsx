import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  Gamepad2,
  HeartHandshake,
  MapPin,
  Play,
  Radio,
  Sun,
  Users,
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
import { NewsArticle, OfficialDocument } from '../types';
import { EthiopiaCourtsMap } from './BrandVisuals';

export const NewsMediaBranch: React.FC<{ onSelectArticle: (a: NewsArticle) => void }> = ({
  onSelectArticle,
}) => {
  const [category, setCategory] = useState<'ALL' | NewsArticle['category']>('ALL');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const articles =
    category === 'ALL' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((n) => n.category === category);

  return (
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div style={{ marginBottom: 20 }}>
        <span className="ebf-pill" style={{ background: '#D1FAE5', color: '#065F46' }}>
          News & Courtside Ethiopia
        </span>
        <h1 className="font-display" style={{ fontSize: '2.2rem', margin: '8px 0 4px' }}>
          EDITORIAL NEWS, VIDEO HIGHLIGHTS & LOW-DATA AUDIO
        </h1>
        <p style={{ margin: 0, color: '#475569' }}>
          Built for fans across Ethiopia with 240p compressed highlights and 18 kbps live radio commentary.
        </p>
      </div>

      {/* Courtside Media Strip */}
      <div className="ebf-card-dark" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', margin: 0, color: '#F4B400' }}>
            <Radio size={18} style={{ verticalAlign: 'middle', marginRight: 8 }} />
            COURTSIDE ETHIOPIA · STREAM & HIGHLIGHTS
          </h2>
          <span style={{ fontSize: '0.78rem', color: '#A7F3D0' }}>
            Adaptive bitrate enabled for 3G / mobile data networks
          </span>
        </div>

        <div className="grid-4">
          {MEDIA_HIGHLIGHTS.map((m) => {
            const isPlaying = playingId === m.id;
            return (
              <div
                key={m.id}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: isPlaying ? '1px solid #F4B400' : '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 12,
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <span className="ebf-pill" style={{ background: m.accent, color: '#FFFFFF' }}>
                    {m.category}
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: 10, lineHeight: 1.35 }}>
                    {m.title}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#CBD5E1', marginTop: 6 }}>
                    {m.venue} · {m.views}
                  </div>
                </div>
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontSize: '0.72rem', color: '#FDE68A', marginBottom: 8 }}>{m.lowDataSize}</div>
                  <button
                    onClick={() => setPlayingId(isPlaying ? null : m.id)}
                    className="ebf-btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '7px 10px', fontSize: '0.8rem' }}
                  >
                    {isPlaying ? <Volume2 size={14} /> : <Play size={14} />}
                    {isPlaying ? 'Streaming Audio / Preview...' : `Play (${m.duration})`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* News Filter & Grid */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {(['ALL', 'National Team', 'Premier League', '3x3', 'Youth & Schools', 'Grassroots', 'Official'] as const).map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={category === cat ? 'ebf-btn-primary' : 'ebf-btn-outline'}
            >
              {cat}
            </button>
          ),
        )}
      </div>

      <div className="grid-3">
        {articles.map((a) => (
          <article
            key={a.id}
            className="ebf-card"
            style={{ padding: 18, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            onClick={() => onSelectArticle(a)}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span className="ebf-pill" style={{ background: `${a.accentColor}18`, color: a.accentColor }}>
                  {a.category}
                </span>
                <span style={{ fontSize: '0.74rem', color: '#64748B' }}>{a.date}</span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', lineHeight: 1.35 }}>{a.title}</h3>
              <div style={{ fontSize: '0.78rem', color: '#0D8A4E', fontWeight: 600, marginBottom: 8 }}>
                {a.amharicTitle}
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>{a.summary}</p>
            </div>
            <div style={{ marginTop: 14, fontSize: '0.78rem', color: '#07122B', fontWeight: 700 }}>
              Read Full Story ({a.readTime}) →
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const DevelopmentBranch: React.FC = () => {
  const [selectedCourtId, setSelectedCourtId] = useState(COURT_PROJECTS[0].id);
  const [pledgedTotal, setPledgedTotal] = useState(42);
  const [clinicSubmitted, setClinicSubmitted] = useState(false);

  const selectedCourt = COURT_PROJECTS.find((c) => c.id === selectedCourtId) ?? COURT_PROJECTS[0];

  return (
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div style={{ marginBottom: 20 }}>
        <span className="ebf-pill" style={{ background: '#D1FAE5', color: '#065F46' }}>
          EBF Foundation · Basketball For Good
        </span>
        <h1 className="font-display" style={{ fontSize: '2.2rem', margin: '8px 0 4px' }}>
          SOLAR COURTS, WABC COACHES & iREF REFEREE ACADEMY
        </h1>
        <p style={{ margin: 0, color: '#475569' }}>
          Expanding safe basketball infrastructure, certified coaching, and equipment access across developing communities in Ethiopia.
        </p>
      </div>

      {/* Interactive Ethiopia Court Infrastructure Map */}
      <div className="grid-2" style={{ marginBottom: 26 }}>
        <EthiopiaCourtsMap
          projects={COURT_PROJECTS}
          selectedId={selectedCourtId}
          onSelect={setSelectedCourtId}
        />

        <div className="ebf-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="ebf-pill" style={{ background: '#ECFDF5', color: '#065F46' }}>
                {selectedCourt.status}
              </span>
              {selectedCourt.solarLit && (
                <span className="ebf-pill" style={{ background: '#FEF3C7', color: '#92400E' }}>
                  <Sun size={12} /> Off-Grid Solar LED
                </span>
              )}
            </div>
            <h2 className="font-display" style={{ fontSize: '1.7rem', margin: '10px 0 4px' }}>
              {selectedCourt.name}
            </h2>
            <div style={{ fontSize: '0.84rem', color: '#475569', marginBottom: 14 }}>
              <MapPin size={14} style={{ verticalAlign: 'middle' }} /> {selectedCourt.city}, {selectedCourt.region}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div style={{ padding: 12, background: '#F8FAFC', borderRadius: 10 }}>
                <div style={{ fontSize: '0.73rem', color: '#64748B' }}>SURFACE</div>
                <div style={{ fontWeight: 700, fontSize: '0.86rem', marginTop: 2 }}>{selectedCourt.surface}</div>
              </div>
              <div style={{ padding: 12, background: '#F8FAFC', borderRadius: 10 }}>
                <div style={{ fontSize: '0.73rem', color: '#64748B' }}>YOUTH SERVED / YR</div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0D8A4E', marginTop: 2 }}>
                  {selectedCourt.youthServed.toLocaleString()}+
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
              Completion Progress: {selectedCourt.progressPct}% ({selectedCourt.partner})
            </div>
            <div style={{ height: 10, background: '#E2E8F0', borderRadius: 99, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${selectedCourt.progressPct}%`,
                  height: '100%',
                  background: selectedCourt.progressPct === 100 ? '#0D8A4E' : '#F4B400',
                }}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: 14,
              background: '#07122B',
              color: '#FFFFFF',
              borderRadius: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: '#F4B400', fontWeight: 700 }}>
                <HeartHandshake size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                EQUIPMENT & BALL DRIVE
              </div>
              <div style={{ fontSize: '0.82rem' }}>{pledgedTotal} School Basketball Kits Pledged This Month</div>
            </div>
            <button
              className="ebf-btn-primary"
              onClick={() => setPledgedTotal((n) => n + 1)}
              style={{ padding: '8px 14px', fontSize: '0.82rem' }}
            >
              + Pledge 1 Kit
            </button>
          </div>
        </div>
      </div>

      {/* WABC Coaches & iRef Referees */}
      <div className="grid-2">
        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.45rem', margin: '0 0 10px' }}>
            <Award size={18} color="#F4B400" style={{ verticalAlign: 'middle', marginRight: 6 }} />
            WABC COACHES & iREF ETHIOPIA CERTIFICATION
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              {
                title: 'WABC Level 1 Community & School Coach Clinic',
                meta: 'Dec 18–20 · Arat Kilo Gymnasium & Zoom (Low-Data)',
                badge: 'Free for Public Schools',
              },
              {
                title: 'FIBA iRef Ethiopia 2-Person & 3-Person Officiating',
                meta: 'Jan 04–06 · Hawassa & Bahir Dar Regional Centers',
                badge: '170 Certified Refs Target',
              },
              {
                title: 'Girls Hoops & Youth Safeguarding Certification',
                meta: 'Monthly · Online + Regional Practicals',
                badge: 'Mandatory for ASBL',
              },
            ].map((prog) => (
              <div key={prog.title} style={{ padding: 12, background: '#F8FAFC', borderRadius: 10, border: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '0.9rem' }}>{prog.title}</strong>
                  <span className="ebf-pill" style={{ background: '#DBEAFE', color: '#1E40AF' }}>{prog.badge}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: 4 }}>{prog.meta}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.45rem', margin: '0 0 8px' }}>
            APPLY FOR COACHING / REFEREE CLINIC
          </h3>
          {clinicSubmitted ? (
            <div style={{ padding: 16, background: '#ECFDF5', borderRadius: 10, color: '#065F46' }}>
              <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Registration received! Your regional federation will SMS your clinic schedule.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setClinicSubmitted(true);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <input required placeholder="Full Name" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <select style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}>
                  <option>WABC Coach Level 1</option>
                  <option>FIBA iRef Referee</option>
                  <option>Table Official / Stats</option>
                </select>
                <select style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}>
                  <option>Addis Ababa</option>
                  <option>Oromia</option>
                  <option>Sidama</option>
                  <option>Amhara</option>
                  <option>Tigray</option>
                  <option>Dire Dawa</option>
                </select>
              </div>
              <input required placeholder="Phone (+251...) or Email" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
              <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                Enroll in Next EBF Workshop
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const EsportsBranch: React.FC = () => {
  const [joined, setJoined] = useState(false);

  return (
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div
        style={{
          background: 'linear-gradient(125deg, #1E1B4B 0%, #312E81 50%, #07122B 100%)',
          color: '#FFFFFF',
          borderRadius: 16,
          padding: 26,
          marginBottom: 24,
        }}
      >
        <span className="fiba-slant" style={{ background: '#F4B400', color: '#07122B', padding: '4px 12px', fontSize: '0.75rem', fontWeight: 800 }}>
          eFIBA AFRICA ZONE · ETHIOPIA
        </span>
        <h1 className="font-display" style={{ fontSize: '2.3rem', margin: '10px 0 6px' }}>
          <Gamepad2 size={28} style={{ verticalAlign: 'middle', marginRight: 10 }} color="#F4B400" />
          ETHIOPIA NATIONAL eBASKETBALL SERIES
        </h1>
        <p style={{ margin: 0, color: '#C7D2FE', maxWidth: 720 }}>
          Official Ethiopian qualifier circuit for the FIBA eSports Open & eFIBA World Finals, linking gaming cafes and university clubs in Addis, Bahir Dar, Hawassa, and Adama.
        </p>
      </div>

      <div className="grid-2">
        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.45rem', margin: '0 0 14px' }}>
            2026 eFIBA ETHIOPIA PRO-AM STANDINGS
          </h3>
          <table className="ebf-table">
            <thead>
              <tr>
                <th>#</th>
                <th>GamerTag</th>
                <th>City</th>
                <th>W-L</th>
                <th>+/-</th>
              </tr>
            </thead>
            <tbody>
              {ESPORTS_STANDINGS.map((e) => (
                <tr key={e.gamerTag}>
                  <td style={{ fontWeight: 800, color: '#4338CA' }}>{e.rank}</td>
                  <td>
                    <div style={{ fontWeight: 700 }}>{e.gamerTag}</div>
                    <div style={{ fontSize: '0.73rem', color: '#64748B' }}>{e.playerName} · {e.club}</div>
                  </td>
                  <td>{e.city}</td>
                  <td style={{ fontWeight: 700 }}>{e.wins}-{e.losses}</td>
                  <td style={{ fontWeight: 700, color: e.ptsDiff.startsWith('+') ? '#0D8A4E' : '#D92D20' }}>
                    {e.ptsDiff}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.45rem', margin: '0 0 10px' }}>
            JOIN THE ETHIOPIA WALIAS eSPORTS TRYOUTS
          </h3>
          <p style={{ fontSize: '0.86rem', color: '#475569' }}>
            Top 5 players earn spots on Ethiopia’s 5v5 NBA 2K National Squad for eFIBA Africa Regional Play. Low-ping Addis LAN hub available for finalists.
          </p>
          {joined ? (
            <div style={{ padding: 16, background: '#EEF2FF', borderRadius: 10, color: '#312E81', fontWeight: 600 }}>
              <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Entered into December eFIBA Ethiopia Qualifier Bracket!
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <input required placeholder="PSN / Xbox GamerTag" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
              <input required placeholder="Primary Position (PG / Lock / Center)" style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
              <button type="submit" className="ebf-btn-primary" style={{ justifyContent: 'center' }}>
                Register for eFIBA Qualifiers
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const AboutAndDocsBranch: React.FC = () => {
  const [regionQuery, setRegionQuery] = useState('');
  const [previewDoc, setPreviewDoc] = useState<OfficialDocument>(OFFICIAL_DOCUMENTS[0]);

  const filteredRegions = REGIONAL_FEDERATIONS.filter(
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
    <div className="container-ebf" style={{ paddingTop: 26, paddingBottom: 48 }}>
      <div className="ebf-card-dark" style={{ padding: 24, marginBottom: 24 }}>
        <span className="fiba-slant" style={{ background: '#F4B400', color: '#07122B', padding: '4px 12px', fontSize: '0.74rem', fontWeight: 800 }}>
          ESTABLISHED 1949 · FIBA MEMBER FEDERATION
        </span>
        <h1 className="font-display" style={{ fontSize: '2.2rem', margin: '10px 0 6px' }}>
          ABOUT THE ETHIOPIAN BASKETBALL FEDERATION (EBF)
        </h1>
        <p style={{ margin: 0, color: '#CBD5E1', maxWidth: 780, lineHeight: 1.6 }}>
          One of Africa’s earliest FIBA members (1949), EBF governs national championships, regional associations, coaching & referee licensing, and grassroots court development across Ethiopia.
        </p>
        <div className="grid-4" style={{ marginTop: 18 }}>
          {[
            { label: 'FIBA Affiliation', val: 'Since 1949' },
            { label: 'Regional Associations', val: '12 Regions & Cities' },
            { label: 'Registered Players', val: '5,770+ Active' },
            { label: '2030 Target Courts', val: '50 Solar Hubs' },
          ].map((stat) => (
            <div key={stat.label} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 10, padding: 12 }}>
              <div style={{ fontSize: '0.73rem', color: '#94A3B8' }}>{stat.label}</div>
              <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F4B400' }}>
                {stat.val}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Regional Federations Directory */}
      <div className="ebf-card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', margin: 0 }}>
            <Users size={18} color="#0D8A4E" style={{ verticalAlign: 'middle', marginRight: 6 }} />
            ETHIOPIA REGIONAL FEDERATIONS DIRECTORY
          </h2>
          <input
            value={regionQuery}
            onChange={(e) => setRegionQuery(e.target.value)}
            placeholder="Filter region or city (e.g., Hawassa, Oromia)..."
            style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #CBD5E1', minWidth: 260 }}
          />
        </div>

        <div className="grid-3">
          {filteredRegions.map((rf) => (
            <div key={rf.id} style={{ padding: 14, borderRadius: 10, border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#07122B' }}>{rf.name}</div>
              <div style={{ fontSize: '0.78rem', color: '#0D8A4E', fontWeight: 600, marginTop: 2 }}>
                Hub: {rf.capital}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 10, fontSize: '0.78rem', color: '#334155' }}>
                <span>Clubs: <strong>{rf.clubs}</strong></span>
                <span>Players: <strong>{rf.registeredPlayers}</strong></span>
                <span>Courts: <strong>{rf.courts}</strong></span>
                <span>Referees: <strong>{rf.referees}</strong></span>
              </div>
              <div style={{ marginTop: 10, fontSize: '0.74rem', color: '#64748B' }}>
                Chair: {rf.president} · {rf.email}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Document Center */}
      <div className="grid-2">
        <div className="ebf-card" style={{ padding: 20 }}>
          <h3 className="font-display" style={{ fontSize: '1.45rem', margin: '0 0 12px' }}>
            <BookOpen size={18} color="#F4B400" style={{ verticalAlign: 'middle', marginRight: 6 }} />
            OFFICIAL DOCUMENTS & RULEBOOKS
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {OFFICIAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setPreviewDoc(doc)}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  border: previewDoc.id === doc.id ? '2px solid #07122B' : '1px solid #E2E8F0',
                  background: previewDoc.id === doc.id ? '#F8FAFC' : '#FFFFFF',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontSize: '0.88rem' }}>{doc.title}</strong>
                  <span style={{ fontSize: '0.72rem', color: '#0D8A4E', fontWeight: 700 }}>{doc.sizeLabel}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: 4 }}>
                  {doc.category} · {doc.version} · Updated {doc.updated}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ebf-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="ebf-pill" style={{ background: '#FEF3C7', color: '#92400E' }}>
              {previewDoc.category}
            </span>
            <h3 style={{ margin: '10px 0 6px', fontSize: '1.1rem' }}>{previewDoc.title}</h3>
            <p style={{ fontSize: '0.85rem', color: '#475569' }}>{previewDoc.summary}</p>
            <pre
              style={{
                background: '#07122B',
                color: '#E2E8F0',
                padding: 14,
                borderRadius: 10,
                fontSize: '0.8rem',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.55,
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
            <Download size={16} /> Download Low-Data Summary ({previewDoc.sizeLabel})
          </button>
        </div>
      </div>
    </div>
  );
};
