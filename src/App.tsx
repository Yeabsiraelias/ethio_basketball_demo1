import React, { useEffect, useState } from 'react';
import { CLUBS } from './data/ethiopiaData';
import { BranchId, GameMatch, LanguageMode, NewsArticle } from './types';
import { EbfLogo } from './components/BrandVisuals';
import { ScoreTickerAndNav } from './components/ScoreTickerAndNav';
import { HomeView } from './components/HomeView';
import { CompetitionsBranch, NationalTeamsBranch } from './components/CompetitionsAndTeams';
import { RankingsBranch, Tour3x3Branch } from './components/Tour3x3AndRankings';
import {
  AboutAndDocsBranch,
  DevelopmentBranch,
  EsportsBranch,
  NewsMediaBranch,
} from './components/NewsDevEsportsAbout';
import { ArticleReaderModal, GameDetailModal, GlobalSearchModal } from './components/Modals';

export function App() {
  const [branch, setBranch] = useState<BranchId>('home');
  const [lang, setLang] = useState<LanguageMode>('en');
  const [lowData, setLowData] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<GameMatch | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (next: BranchId) => {
    setBranch(next);
    window.scrollTo({ top: 0, behavior: lowData ? 'auto' : 'smooth' });
  };

  return (
    <div className={lowData ? 'low-data' : ''} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScoreTickerAndNav
        activeBranch={branch}
        onSelectBranch={navigate}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'am' : 'en'))}
        lowData={lowData}
        onToggleLowData={() => setLowData((prev) => !prev)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectGame={setSelectedGame}
      />

      {lowData && (
        <div
          style={{
            background: '#0D8A4E',
            color: '#FFFFFF',
            textAlign: 'center',
            padding: '5px 12px',
            fontSize: '0.76rem',
            fontWeight: 700,
          }}
        >
          Lite Data Mode Active — Animations paused & compressed audio/text priorities enabled for Ethiopian mobile networks.
        </div>
      )}

      <main style={{ flex: 1 }}>
        {branch === 'home' && (
          <HomeView
            lang={lang}
            onNavigate={navigate}
            onSelectGame={setSelectedGame}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {branch === 'competitions' && <CompetitionsBranch onSelectGame={setSelectedGame} />}
        {branch === 'national-teams' && <NationalTeamsBranch />}
        {branch === '3x3' && <Tour3x3Branch />}
        {branch === 'rankings' && <RankingsBranch />}
        {branch === 'news' && <NewsMediaBranch onSelectArticle={setSelectedArticle} />}
        {branch === 'development' && <DevelopmentBranch />}
        {branch === 'esports' && <EsportsBranch />}
        {branch === 'about' && <AboutAndDocsBranch />}
      </main>

      {/* FIBA-style Multi-Branch Footer */}
      <footer
        style={{
          background: '#040B1C',
          color: '#CBD5E1',
          borderTop: '4px solid #0D8A4E',
          padding: '34px 0 24px',
        }}
      >
        <div className="container-ebf">
          <div className="grid-4" style={{ marginBottom: 24 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <EbfLogo size={36} />
                <div>
                  <div className="font-display" style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.1rem' }}>
                    ETHIOPIA BASKETBALL
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#F4B400' }}>FIBA Zone 5 · Est. 1949</div>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', lineHeight: 1.55, color: '#94A3B8', margin: 0 }}>
                Official digital portal for the Ethiopian Basketball Federation (EBF), uniting Premier League clubs, 3x3 urban tours, youth schools, and grassroots solar courts.
              </p>
            </div>

            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.84rem', marginBottom: 10 }}>
                COMPETITIONS & TEAMS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem' }}>
                <button onClick={() => navigate('competitions')} style={footerLinkStyle}>Premier League & Women</button>
                <button onClick={() => navigate('national-teams')} style={footerLinkStyle}>Walias National Teams</button>
                <button onClick={() => navigate('3x3')} style={footerLinkStyle}>FIBA 3x3 Ethiopia Tour</button>
                <button onClick={() => navigate('rankings')} style={footerLinkStyle}>FIBA & Domestic Rankings</button>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.84rem', marginBottom: 10 }}>
                DEVELOPMENT & MEDIA
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem' }}>
                <button onClick={() => navigate('development')} style={footerLinkStyle}>Solar Courts & Youth Map</button>
                <button onClick={() => navigate('development')} style={footerLinkStyle}>WABC Coaches & iRef</button>
                <button onClick={() => navigate('news')} style={footerLinkStyle}>Courtside Ethiopia Radio</button>
                <button onClick={() => navigate('esports')} style={footerLinkStyle}>eFIBA Ethiopia Series</button>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.84rem', marginBottom: 10 }}>
                FEDERATION & HEADQUARTERS
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.6 }}>
                Arat Kilo National Sports Complex, Addis Ababa, Ethiopia
                <br />
                Active Clubs Tracked: {CLUBS.length} · Official Docs: 4
              </div>
              <button
                onClick={() => navigate('about')}
                className="ebf-btn-outline"
                style={{ marginTop: 10, padding: '6px 12px', fontSize: '0.78rem' }}
              >
                Regional Directory & Rules
              </button>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: 14,
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: '0.75rem',
              color: '#64748B',
            }}
          >
            <span>© 2026 Ethiopian Basketball Federation (EBF) Portal · Built for Ethiopia</span>
            <span>FIBA Africa Zone 5 · Accessible Low-Data Basketball Platform</span>
          </div>
        </div>
      </footer>

      <GameDetailModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onSelectArticle={setSelectedArticle}
      />
    </div>
  );
}

const footerLinkStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  color: '#CBD5E1',
  textAlign: 'left',
  padding: 0,
  cursor: 'pointer',
  fontSize: '0.8rem',
};

export default App;
