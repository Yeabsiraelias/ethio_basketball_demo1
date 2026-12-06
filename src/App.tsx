import React, { useEffect, useState } from 'react';
import { BranchId, GameMatch, LanguageMode, NewsArticle } from './types';
import { UI_COPY } from './i18n/translations';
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
  const [dark, setDark] = useState<boolean>(() => localStorage.getItem('ebf-theme') === 'dark');
  const [lowData, setLowData] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<GameMatch | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const t = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t.pageTitle]);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('ebf-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('ebf-theme', 'light');
    }
  }, [dark]);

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
        onSetLang={setLang}
        dark={dark}
        onToggleDark={() => setDark((prev) => !prev)}
        lowData={lowData}
        onToggleLowData={() => setLowData((prev) => !prev)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {lowData && (
        <div
          style={{
            background: '#10B981',
            color: '#FFFFFF',
            textAlign: 'center',
            padding: '5px 12px',
            fontSize: '0.76rem',
            fontWeight: 700,
          }}
        >
          {t.controls.liteBanner}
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
        {branch === 'competitions' && <CompetitionsBranch lang={lang} onSelectGame={setSelectedGame} />}
        {branch === 'national-teams' && <NationalTeamsBranch lang={lang} />}
        {branch === '3x3' && <Tour3x3Branch lang={lang} />}
        {branch === 'rankings' && <RankingsBranch lang={lang} />}
        {branch === 'news' && <NewsMediaBranch lang={lang} onSelectArticle={setSelectedArticle} />}
        {branch === 'development' && <DevelopmentBranch lang={lang} />}
        {branch === 'esports' && <EsportsBranch lang={lang} />}
        {branch === 'about' && <AboutAndDocsBranch lang={lang} />}
      </main>

      {/* Editorial Dark Forest Green Footer */}
      <footer
        style={{
          background: '#0B2218',
          color: '#CBD9D2',
        }}
      >
        <div className="tricolor-bar">
          <div style={{ background: '#147A4B' }} />
          <div style={{ background: '#FAD02C' }} />
          <div style={{ background: '#D92D20' }} />
        </div>
        <div className="container-ebf" style={{ paddingTop: 24, paddingBottom: 24 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
              paddingBottom: 14,
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <EbfLogo size={28} />
              <div>
                <div className="font-display" style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.05rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  {t.footer.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#A3B8AE' }}>
                  {t.footer.sub}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              <button onClick={() => navigate('home')} style={footerLinkStyle}>{t.footer.standings}</button>
              <button onClick={() => navigate('competitions')} style={footerLinkStyle}>{t.footer.matches}</button>
              <button onClick={() => navigate('national-teams')} style={footerLinkStyle}>{t.footer.teams}</button>
              <button onClick={() => navigate('3x3')} style={footerLinkStyle}>{t.footer.tour3x3}</button>
              <button onClick={() => navigate('about')} style={footerLinkStyle}>{t.footer.about}</button>
            </div>
          </div>

          <div
            style={{
              paddingTop: 12,
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: '0.72rem',
              color: '#8AA396',
            }}
          >
            <span>{t.footer.copyright}</span>
            <span style={{ color: '#FAD02C', fontWeight: 600 }}>{t.footer.zone}</span>
          </div>
        </div>
      </footer>

      <GameDetailModal lang={lang} game={selectedGame} onClose={() => setSelectedGame(null)} />
      <ArticleReaderModal lang={lang} article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <GlobalSearchModal
        lang={lang}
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
  color: '#D5E2DB',
  padding: 0,
  cursor: 'pointer',
  fontSize: '0.8rem',
  fontWeight: 600,
};

export default App;
