import {
  Competition,
  CourtProject,
  EsportsEntry,
  GameMatch,
  LanguageMode,
  MediaHighlight,
  NewsArticle,
  OfficialDocument,
  PlayerProfile,
  RegionalFederation,
  TeamClub,
  Tour3x3Player,
  Tour3x3Stop,
} from '../types';

export const UI_COPY = {
  en: {
    pageTitle: 'Live Standings – EBF League | Ethiopia Basketball',
    brandTitle: 'ETHIOPIA',
    brandSub: 'BASKETBALL',
    topbarBrand: 'ET ETHIOPIA BASKETBALL',
    topbarPortal: 'Ethiopian Basketball Federation · Demo',
    gameCenterBtn: 'GAME CENTER',
    nav: {
      home: 'Home',
      competitions: 'Competitions',
      nationalTeams: 'National Teams',
      news: 'News',
      rankings: 'Rankings',
      about: 'About',
      more: 'More',
      tour3x3: '3x3 Ethiopia',
      development: 'Courts & Coaching',
      esports: 'eFIBA Esports',
    },
    controls: {
      searchTitle: 'Search (Ctrl+K)',
      themeDark: 'Switch to Dark Mode',
      themeLight: 'Switch to Light Mode',
      liteOn: 'Lite Data Mode: ON',
      liteOff: 'Lite Data Mode: OFF',
      liteBanner: 'Lite Data Mode Active — Animations paused for slower mobile connections.',
    },
    footer: {
      title: 'EBF League',
      sub: 'Ethiopian Basketball Federation · Addis Ababa',
      standings: 'Standings',
      matches: 'Matches',
      teams: 'National Teams',
      tour3x3: '3x3 Tour',
      about: 'About & Rules',
      copyright: '© 2026 Ethiopian Basketball Federation (EBF)',
      zone: 'FIBA Zone 5 · Est. 1949',
    },
    home: {
      heroEyebrow: 'THE HOME OF ETHIOPIAN HOOPS',
      heroLine1: 'ONE NATION.',
      heroLine2: 'ONE GAME.',
      heroSub: "Follow Ethiopia's national teams, discover upcoming competitions, and get closer to the game.",
      heroCtaPrimary: 'EXPLORE OUR TEAMS',
      heroCtaSecondary: 'VIEW GAMES',
      gameCenterTitle: 'GAME CENTER',
      gameCenterLiveTag: 'LIVE',
      filterAllGames: 'All games',
      filterFinal: 'Final',
      filterUpcoming: 'Upcoming',
      aroundGame: 'AROUND THE GAME',
      latestNewsCaps: 'LATEST NEWS',
      allNewsBtn: 'ALL NEWS',
      leagueTableEyebrow: 'LEAGUE TABLE',
      headerTitle: 'EBF LIVE STANDINGS',
      headerSub: 'Ethiopian Basketball Federation · 2026 Season',
      liveRound: 'Live Round 14',
      viewBoxScore: 'View Box Score',
      allMatches: 'All Matches',
      topStory: 'Top Story',
      readStory: 'Read Story',
      menPremier: 'Men Premier',
      womenPremier: 'Women Premier',
      share: 'Share',
      copied: 'Link Copied',
      bracketsStats: 'Brackets & Stats →',
      leagueName: 'Ethiopian Premier League',
      round14: 'Round 14',
      season2026: '2026 Season',
      colRank: '#',
      colTeam: 'Team',
      colGp: 'GP',
      colW: 'W',
      colL: 'L',
      colDiff: '+/-',
      colForm: 'Form',
      colPts: 'PTS',
      formW: 'W',
      formL: 'L',
      fibaRuleLabel: 'FIBA Official Classification:',
      fibaRuleText: 'Win = 2 pts · Loss = 1 pt · Forfeit = 0 pts. Top 4 clubs advance to the Championship Playoffs.',
      latestNews: 'Latest Federation News',
      allNews: 'All News →',
      exploreTitle: 'Explore Ethiopia Basketball',
      quickLeagues: 'Leagues & Brackets',
      quickTeams: 'Walias Teams',
      quick3x3: '3x3 Tour',
      quickCourts: 'Solar Courts',
      quickRankings: 'FIBA Rankings',
      quickAbout: 'Rules & Directory',
    },
    competitions: {
      title: 'Matches & Leagues',
      sub: 'Select a competition to check schedules, live scores, standings, and playoff brackets.',
      teams: 'Teams',
      matchesTab: 'Matches',
      standingsTab: 'Standings',
      bracketTab: 'Bracket',
      leadersTab: 'Top Players',
      filterAll: 'All',
      filterLive: 'Live',
      filterScheduled: 'Scheduled',
      filterCompleted: 'Completed',
      vs: 'vs',
      colClub: 'Club',
      colWl: 'W-L',
      colPlayer: 'Player',
      colPos: 'Pos',
      colPpg: 'PPG',
      colRpg: 'RPG',
      colApg: 'APG',
    },
    nationalTeams: {
      title: 'Ethiopia National Teams (The Walias)',
      sub: 'National rosters and season averages across Senior, U18, and 3x3 squads.',
      africaMen: 'AFRICA MEN',
      africaWomen: 'AFRICA WOMEN',
      allSquads: 'All Squads',
      seniorMen: 'Senior Men',
      seniorWomen: 'Senior Women',
      u18Boys: 'U18 Boys',
      national3x3: '3x3 National',
      hideBio: 'Hide Bio',
      playerBio: 'Player Bio',
      cm: 'cm',
      age: 'Age',
      scoutingTitle: 'National Team & Diaspora Scouting',
      scoutingSub: 'Submit your profile for EBF Senior, U18, or Diaspora summer evaluation camps.',
      closeForm: 'Close Form',
      applyScouting: 'Apply for Scouting',
      submitted: 'Scouting profile submitted to the EBF Technical Committee.',
      fullName: 'Full Name',
      cityCountry: 'City / Country',
      posHeight: 'Position & Height (cm)',
      clubHighlight: 'Current Club / Highlight Link',
      submitProfile: 'Submit Profile',
    },
    tour3x3: {
      title: 'FIBA 3x3 Ethiopia Tour',
      sub: 'City stops, player rankings, and quick team registration across Ethiopia.',
      stopsTab: 'Tour Stops',
      rankingsTab: 'Player Rankings',
      registerTab: 'Register & Rules',
      prize: 'Prize',
      teams: 'Teams',
      winner: 'Winner',
      playerRankings: '3x3 Player Rankings',
      men: 'Men',
      women: 'Women',
      u21: 'U21',
      colCity: 'City',
      colEvents: 'Events',
      colPoints: 'Points',
      registerTitle: 'Register Your 3x3 Squad',
      registeredMsg: 'Registered:',
      addedPool: 'Added to qualifier pool:',
      teamPlaceholder: 'Team Name (e.g., Bole High Flyers)',
      menOpen: 'Men Open',
      womenOpen: 'Women Open',
      u21Youth: 'U21 Youth',
      registerBtn: 'Register Team',
      rulesTitle: '3x3 Quick Rules',
      rule1: 'Half-court, 1 hoop, 3 players + 1 substitute per team.',
      rule2: '12-second shot clock · 1 pt inside arc, 2 pts outside.',
      rule3: 'First to 21 points wins, or highest score at 10 minutes.',
    },
    rankings: {
      title: 'FIBA & Ethiopia Rankings',
      sub: 'National world rankings alongside domestic club and regional federation standings.',
      africa: 'Africa',
      zone5: 'Zone 5',
      clubPowerTab: 'Club Power Rankings',
      regionsTab: 'Regional Growth Index',
      winPct: 'Win %',
      diff: 'Diff',
      rating: 'Rating',
      region: 'Region',
      clubs: 'Clubs',
      players: 'Players',
      courts: 'Courts',
    },
    news: {
      title: 'News & Media',
      sub: 'Federation stories, low-data highlights, and live Courtside Ethiopia radio.',
      articlesTab: 'Articles',
      mediaTab: 'Audio & Highlights',
      all: 'All',
      read: 'Read',
      playing: 'Playing',
    },
    development: {
      title: 'Courts & Coaching',
      sub: 'Solar community courts across Ethiopia and WABC/iRef certification clinics.',
      courtsTab: 'Solar Courts Map',
      coachingTab: 'Coaching & Referees',
      solarLed: 'Solar LED',
      surface: 'SURFACE',
      youthServed: 'YOUTH SERVED',
      perYear: '/ yr',
      progress: 'Progress',
      kitsPledged: 'school basketball kits pledged',
      pledgeKit: '+ Pledge 1 Kit',
      clinicsTitle: 'Upcoming Clinics',
      enrollTitle: 'Enroll in a Clinic',
      enrolledMsg: 'Registration received! Your regional association will confirm by SMS.',
      fullName: 'Full Name',
      phoneEmail: 'Phone (+251...) or Email',
      submitReg: 'Submit Registration',
      clinicRole1: 'WABC Coach Level 1',
      clinicRole2: 'FIBA iRef Referee',
      clinicRole3: 'Table Official',
      mapTitle: 'ETHIOPIA SOLAR & COMMUNITY COURT NETWORK',
      mapHint: 'Click any city hub',
      completed: 'Completed',
      underConstruction: 'Under Construction',
      fundedNext: 'Funded / Next',
    },
    esports: {
      title: 'eFIBA Ethiopia Series',
      sub: 'National NBA 2K qualifier circuit for the eFIBA Africa Regional Finals.',
      standingsTitle: 'Pro-Am Standings',
      gamerTag: 'GamerTag',
      city: 'City',
      tryoutsTitle: 'Join Tryouts',
      tryoutsSub: 'Top 5 players represent Ethiopia in eFIBA Africa Regional Play.',
      joinedMsg: 'Entered into the December eFIBA Qualifier Bracket!',
      tagPlaceholder: 'PSN / Xbox GamerTag',
      posPlaceholder: 'Position (PG / Lock / Center)',
      registerBtn: 'Register for Qualifiers',
    },
    about: {
      title: 'About EBF & Official Rules',
      sub: 'FIBA member since 1949, governing national leagues, regional associations, coaching licenses, and community courts across Ethiopia.',
      statMember: 'FIBA Member',
      statMemberVal: 'Since 1949',
      statRegions: 'Regions',
      statRegionsVal: '12 Associations',
      statPlayers: 'Players',
      statPlayersVal: '5,770+ Active',
      statTarget: '2030 Target',
      statTargetVal: '50 Solar Courts',
      docsTab: 'Official Rulebooks',
      regionsTab: 'Regional Directory',
      documentsTitle: 'Documents',
      download: 'Download',
      regionalTitle: 'Regional Federations',
      filterPlaceholder: 'Filter region or city...',
    },
    modals: {
      attendance: 'Attendance',
      lowDataCompatible: 'Low-Data Compatible',
      team: 'Team',
      total: 'Total',
      boxScore: 'Box Score',
      playByPlay: 'Play-by-Play',
      pendingBoxScore: 'Official match rosters & live FIBA LiveStats box score will activate 30 minutes before tip-off.',
      searchPlaceholder: 'Search Ethiopian clubs, players, Zone 5 qualifiers, 3x3, rules...',
      clubsTeams: 'CLUBS & NATIONAL TEAMS',
      playersLabel: 'PLAYERS',
      compsDocs: 'COMPETITIONS & DOCUMENTS',
      newsLabel: 'NEWS',
      ppg: 'PPG',
      min: 'MIN',
      pts: 'PTS',
      reb: 'REB',
      ast: 'AST',
      stl: 'STL',
      fg: 'FG',
      threePt: '3PT',
      homeSide: 'Home',
      awaySide: 'Away',
    },
  },
  am: {
    pageTitle: 'የቀጥታ ደረጃዎች – የኢትዮጵያ ቅርጫት ኳስ ሊግ',
    brandTitle: 'ኢትዮጵያ',
    brandSub: 'ቅርጫት ኳስ',
    topbarBrand: 'ET ኢትዮጵያ ቅርጫት ኳስ',
    topbarPortal: 'የኢትዮጵያ ቅርጫት ኳስ ፌዴሬሽን',
    gameCenterBtn: 'የጨዋታ ማዕከል',
    nav: {
      home: 'መነሻ',
      competitions: 'ውድድሮች',
      nationalTeams: 'ብሔራዊ ቡድኖች',
      news: 'ዜና',
      rankings: 'ደረጃዎች',
      about: 'ስለ እኛ',
      more: 'ተጨማሪ',
      tour3x3: '3x3 ኢትዮጵያ',
      development: 'ሜዳዎች እና ስልጠና',
      esports: 'ኢ-ስፖርት',
    },
    controls: {
      searchTitle: 'ፈልግ (Ctrl+K)',
      themeDark: 'ወደ ጨለማ ገጽታ ቀይር',
      themeLight: 'ወደ ብሩህ ገጽታ ቀይር',
      liteOn: 'ዝቅተኛ ዳታ ሁነታ: በርቷል',
      liteOff: 'ዝቅተኛ ዳታ ሁነታ: ጠፍቷል',
      liteBanner: 'ዝቅተኛ ዳታ ሁነታ ነቅቷል — ለፈጣን የሞባይል አጠቃቀም እንቅስቃሴዎች ቆመዋል።',
    },
    footer: {
      title: 'የኢትዮጵያ ቅርጫት ኳስ ሊግ',
      sub: 'የኢትዮጵያ ቅርጫት ኳስ ፌዴሬሽን · አዲስ አበባ',
      standings: 'ደረጃዎች',
      matches: 'ጨዋታዎች',
      teams: 'ብሔራዊ ቡድኖች',
      tour3x3: 'የ3x3 ጉዞ',
      about: 'ስለ ፌዴሬሽኑ',
      copyright: '© 2026 የኢትዮጵያ ቅርጫት ኳስ ፌዴሬሽን',
      zone: 'ፊባ ዞን 5 · ከ1949 ዓ.ም ጀምሮ',
    },
    home: {
      heroEyebrow: 'የኢትዮጵያ ቅርጫት ኳስ መናኸሪያ',
      heroLine1: 'አንድ ሀገር።',
      heroLine2: 'አንድ ጨዋታ።',
      heroSub: 'የኢትዮጵያ ብሔራዊ ቡድኖችን ይከታተሉ፣ መጪ ውድድሮችን ያግኙ፣ ከጨዋታው ጋር ይቀራረቡ።',
      heroCtaPrimary: 'ቡድኖቻችንን ይመልከቱ',
      heroCtaSecondary: 'ጨዋታዎችን ይመልከቱ',
      gameCenterTitle: 'የጨዋታ ማዕከል',
      gameCenterLiveTag: 'ቀጥታ',
      filterAllGames: 'ሁሉም ጨዋታዎች',
      filterFinal: 'ተጠናቀቀ',
      filterUpcoming: 'መጪ',
      aroundGame: 'ከሜዳው ዙሪያ',
      latestNewsCaps: 'የቅርብ ጊዜ ዜናዎች',
      allNewsBtn: 'ሁሉም ዜናዎች',
      leagueTableEyebrow: 'የሊግ ሰንጠረዥ',
      headerTitle: 'የሊጉ የቀጥታ ደረጃዎች',
      headerSub: 'የኢትዮጵያ ቅርጫት ኳስ ፌዴሬሽን · የ2026 የውድድር ዘመን',
      liveRound: 'ዙር 14 በቀጥታ',
      viewBoxScore: 'ዝርዝር ውጤት ይመልከቱ',
      allMatches: 'ሁሉም ጨዋታዎች',
      topStory: 'ዋና ዜና',
      readStory: 'ሙሉ ዘገባ አንብብ',
      menPremier: 'የወንዶች ፕሪሚየር',
      womenPremier: 'የሴቶች ፕሪሚየር',
      share: 'አጋራ',
      copied: 'ሊንክ ተቀድቷል',
      bracketsStats: 'ጥሎ ማለፍ እና ስታቲስቲክስ →',
      leagueName: 'የኢትዮጵያ ፕሪሚየር ሊግ',
      round14: 'ዙር 14',
      season2026: 'የ2026 ዘመን',
      colRank: '#',
      colTeam: 'ቡድን',
      colGp: 'ጨ',
      colW: 'ድ',
      colL: 'ሽ',
      colDiff: '+/-',
      colForm: 'ውጤት',
      colPts: 'ነጥብ',
      formW: 'ድ',
      formL: 'ሽ',
      fibaRuleLabel: 'የፊባ ይፋዊ የነጥብ አሰጣጥ፡',
      fibaRuleText: 'አሸናፊ = 2 ነጥብ · ተሸናፊ = 1 ነጥብ · ያልቀረበ = 0 ነጥብ። የመጀመሪያዎቹ 4 ክለቦች ወደ ጥሎ ማለፍ ያልፋሉ።',
      latestNews: 'የቅርብ ጊዜ የፌዴሬሽኑ ዜናዎች',
      allNews: 'ሁሉም ዜናዎች →',
      exploreTitle: 'የኢትዮጵያ ቅርጫት ኳስን ያስሱ',
      quickLeagues: 'ሊጎች እና ጥሎ ማለፍ',
      quickTeams: 'ዋሊያ ብሔራዊ ቡድኖች',
      quick3x3: 'የ3x3 ጉዞ',
      quickCourts: 'የሶላር ሜዳዎች',
      quickRankings: 'የፊባ ደረጃዎች',
      quickAbout: 'ህጎች እና ማውጫ',
    },
    competitions: {
      title: 'ጨዋታዎች እና ሊጎች',
      sub: 'መርሃ-ግብሮችን፣ የቀጥታ ውጤቶችን፣ ደረጃዎችን እና የጥሎ ማለፍ ሰንጠረዦችን ለማየት ውድድር ይምረጡ።',
      teams: 'ቡድኖች',
      matchesTab: 'ጨዋታዎች',
      standingsTab: 'ደረጃዎች',
      bracketTab: 'ጥሎ ማለፍ',
      leadersTab: 'ምርጥ ተጫዋቾች',
      filterAll: 'ሁሉም',
      filterLive: 'ቀጥታ',
      filterScheduled: 'የታቀዱ',
      filterCompleted: 'የተጠናቀቁ',
      vs: 'ከ',
      colClub: 'ክለብ',
      colWl: 'ድ-ሽ',
      colPlayer: 'ተጫዋች',
      colPos: 'ቦታ',
      colPpg: 'ነጥብ',
      colRpg: 'ሪባውንድ',
      colApg: 'አሲስት',
    },
    nationalTeams: {
      title: 'የኢትዮጵያ ብሔራዊ ቡድኖች (ዋሊያዎቹ)',
      sub: 'የዋና፣ ከ18 ዓመት በታች እና የ3x3 ብሔራዊ ቡድኖች ዝርዝር እና አማካይ ውጤቶች።',
      africaMen: 'አፍሪካ ወንዶች',
      africaWomen: 'አፍሪካ ሴቶች',
      allSquads: 'ሁሉም ቡድኖች',
      seniorMen: 'ዋና ወንዶች',
      seniorWomen: 'ዋና ሴቶች',
      u18Boys: 'ከ18 ዓመት በታች',
      national3x3: '3x3 ብሔራዊ',
      hideBio: 'ታሪክ ደብቅ',
      playerBio: 'የተጫዋች ታሪክ',
      cm: 'ሴ.ሜ',
      age: 'ዕድሜ',
      scoutingTitle: 'የብሔራዊ ቡድን እና ዳያስፖራ ምልመላ',
      scoutingSub: 'ለኢትዮጵያ ዋና፣ ከ18 ዓመት በታች ወይም የክረምት የምልመላ ካምፕ መገለጫዎን ያስገቡ።',
      closeForm: 'ቅጹን ዝጋ',
      applyScouting: 'ለምልመላ ያመልክቱ',
      submitted: 'የምልመላ መገለጫዎ ለፌዴሬሽኑ የቴክኒክ ኮሚቴ ቀርቧል።',
      fullName: 'ሙሉ ስም',
      cityCountry: 'ከተማ / ሀገር',
      posHeight: 'ቦታ እና ቁመት (ሴ.ሜ)',
      clubHighlight: 'የአሁኑ ክለብ / የቪዲዮ ሊንክ',
      submitProfile: 'መገለጫ ላክ',
    },
    tour3x3: {
      title: 'የፊባ 3x3 የኢትዮጵያ ከተሞች ጉዞ',
      sub: 'የከተሞች መርሃ-ግብር፣ የተጫዋቾች ደረጃ እና ፈጣን የቡድን ምዝገባ።',
      stopsTab: 'የጉዞ ቦታዎች',
      rankingsTab: 'የተጫዋቾች ደረጃ',
      registerTab: 'ምዝገባ እና ህጎች',
      prize: 'ሽልማት',
      teams: 'ቡድኖች',
      winner: 'አሸናፊ',
      playerRankings: 'የ3x3 ተጫዋቾች ደረጃ',
      men: 'ወንዶች',
      women: 'ሴቶች',
      u21: 'ከ21 በታች',
      colCity: 'ከተማ',
      colEvents: 'ውድድሮች',
      colPoints: 'ነጥብ',
      registerTitle: 'የ3x3 ቡድንዎን ይመዝግቡ',
      registeredMsg: 'ተመዝግቧል፦',
      addedPool: 'ወደ ማጣሪያ ምድብ ተጨምሯል፦',
      teamPlaceholder: 'የቡድን ስም (ለምሳሌ፡ ቦሌ ሃይ ፍላየርስ)',
      menOpen: 'ወንዶች ክፍት',
      womenOpen: 'ሴቶች ክፍት',
      u21Youth: 'ከ21 በታች ወጣቶች',
      registerBtn: 'ቡድን መዝግብ',
      rulesTitle: 'የ3x3 ፈጣን ህጎች',
      rule1: 'ግማሽ ሜዳ፣ 1 ቀለበት፣ በቡድን 3 ተጫዋቾች + 1 ተጠባባቂ።',
      rule2: 'የ12 ሰከንድ መተኮሻ ሰዓት · ከመስመር ውስጥ 1 ነጥብ፣ ከውጭ 2 ነጥብ።',
      rule3: 'መጀመሪያ 21 ነጥብ የደረሰ ወይም በ10 ደቂቃ ከፍተኛ ነጥብ ያለው ያሸንፋል።',
    },
    rankings: {
      title: 'የፊባ እና የኢትዮጵያ ደረጃዎች',
      sub: 'የብሔራዊ ቡድኖች የዓለም ደረጃ ከሀገር ውስጥ ክለቦች እና ክልላዊ ፌዴሬሽኖች መረጃ ጋር።',
      africa: 'አፍሪካ',
      zone5: 'ዞን 5',
      clubPowerTab: 'የክለቦች የጥንካሬ ደረጃ',
      regionsTab: 'የክልሎች የእድገት መረጃ',
      winPct: 'የድል %',
      diff: 'ልዩነት',
      rating: 'ነጥብ',
      region: 'ክልል',
      clubs: 'ክለቦች',
      players: 'ተጫዋቾች',
      courts: 'ሜዳዎች',
    },
    news: {
      title: 'ዜና እና ሚዲያ',
      sub: 'የፌዴሬሽኑ ዜናዎች፣ አጫጭር ቪዲዮዎች እና የቀጥታ የሬዲዮ ስርጭት።',
      articlesTab: 'ዘገባዎች',
      mediaTab: 'ድምጽ እና ቪዲዮ',
      all: 'ሁሉም',
      read: 'አንብብ',
      playing: 'በመጫወት ላይ',
    },
    development: {
      title: 'ሜዳዎች እና ስልጠና',
      sub: 'በመላው ኢትዮጵያ የሚገኙ የሶላር ሜዳዎች እና የWABC/iRef የስልጠና መድረኮች።',
      courtsTab: 'የሶላር ሜዳዎች ካርታ',
      coachingTab: 'አሰልጣኞች እና ዳኞች',
      solarLed: 'ሶላር መብራት',
      surface: 'የሜዳው ዓይነት',
      youthServed: 'ተጠቃሚ ወጣቶች',
      perYear: '/ በዓመት',
      progress: 'አፈጻጸም',
      kitsPledged: 'የትምህርት ቤት የቅርጫት ኳስ ቁሳቁሶች ቃል ተገብቷል',
      pledgeKit: '+ 1 ቁሳቁስ ይርዱ',
      clinicsTitle: 'ቀጣይ የስልጠና መድረኮች',
      enrollTitle: 'ለስልጠና ይመዝገቡ',
      enrolledMsg: 'ምዝገባዎ ደርሷል! የክልል ፌዴሬሽንዎ በኤስኤምኤስ ያረጋግጥልዎታል።',
      fullName: 'ሙሉ ስም',
      phoneEmail: 'ስልክ (+251...) ወይም ኢሜይል',
      submitReg: 'ምዝገባ ላክ',
      clinicRole1: 'የWABC አሰልጣኝ ደረጃ 1',
      clinicRole2: 'የፊባ iRef ዳኛ',
      clinicRole3: 'የጠረጴዛ ባለሙያ',
      mapTitle: 'የኢትዮጵያ የሶላር እና የማህበረሰብ ሜዳዎች መረብ',
      mapHint: 'ከተማውን ይንኩ',
      completed: 'ተጠናቋል',
      underConstruction: 'በግንባታ ላይ',
      fundedNext: 'የተመደበ / ቀጣይ',
    },
    esports: {
      title: 'የeFIBA ኢትዮጵያ ውድድር',
      sub: 'ለeFIBA አፍሪካ ክልላዊ ፍጻሜ የሚያበቃው ብሔራዊ የNBA 2K ማጣሪያ።',
      standingsTitle: 'የፕሮ-አም ደረጃዎች',
      gamerTag: 'መለያ ስም',
      city: 'ከተማ',
      tryoutsTitle: 'በምልመላው ይሳተፉ',
      tryoutsSub: 'ምርጥ 5 ተጫዋቾች ኢትዮጵያን በeFIBA አፍሪካ ውድድር ይወክላሉ።',
      joinedMsg: 'በታህሳስ ወር የeFIBA ኢትዮጵያ ማጣሪያ ውስጥ ገብተዋል!',
      tagPlaceholder: 'የPSN / Xbox መለያ ስም',
      posPlaceholder: 'ቦታ (PG / Lock / Center)',
      registerBtn: 'ለማጣሪያ ይመዝገቡ',
    },
    about: {
      title: 'ስለ ፌዴሬሽኑ እና ይፋዊ ህጎች',
      sub: 'ከ1949 ዓ.ም ጀምሮ የፊባ አባል የሆነው ፌዴሬሽን ብሔራዊ ሊጎችን፣ ክልላዊ ማህበራትን እና የሜዳ ልማቶችን ያስተዳድራል።',
      statMember: 'የፊባ አባልነት',
      statMemberVal: 'ከ1949 ጀምሮ',
      statRegions: 'ክልሎች',
      statRegionsVal: '12 ማህበራት',
      statPlayers: 'ተጫዋቾች',
      statPlayersVal: '5,770+ ንቁ',
      statTarget: 'የ2030 ግብ',
      statTargetVal: '50 የሶላር ሜዳዎች',
      docsTab: 'ይፋዊ መመሪያዎች',
      regionsTab: 'የክልል ማውጫ',
      documentsTitle: 'ሰነዶች',
      download: 'አውርድ',
      regionalTitle: 'ክልላዊ ፌዴሬሽኖች',
      filterPlaceholder: 'ክልል ወይም ከተማ ይፈልጉ...',
    },
    modals: {
      attendance: 'ተመልካቾች',
      lowDataCompatible: 'ለዝቅተኛ ዳታ ምቹ',
      team: 'ቡድን',
      total: 'ድምር',
      boxScore: 'የጨዋታ ስታቲስቲክስ',
      playByPlay: 'የጨዋታ ሂደት',
      pendingBoxScore: 'ይፋዊ የተጫዋቾች ዝርዝር እና ስታቲስቲክስ ከጨዋታው 30 ደቂቃ በፊት ይከፈታል።',
      searchPlaceholder: 'ክለቦችን፣ ተጫዋቾችን፣ ዞን 5ን፣ 3x3ን፣ ህጎችን ይፈልጉ...',
      clubsTeams: 'ክለቦች እና ብሔራዊ ቡድኖች',
      playersLabel: 'ተጫዋቾች',
      compsDocs: 'ውድድሮች እና ሰነዶች',
      newsLabel: 'ዜና',
      ppg: 'ነጥብ',
      min: 'ደቂቃ',
      pts: 'ነጥብ',
      reb: 'ሪባውንድ',
      ast: 'አሲስት',
      stl: 'ነጠቃ',
      fg: 'ሜዳ ምት',
      threePt: '3ነጥብ',
      homeSide: 'ባለሜዳ',
      awaySide: 'ተጋጣሚ',
    },
  },
} as const;

const AM_CITIES: Record<string, string> = {
  'Addis Ababa': 'አዲስ አበባ',
  Hawassa: 'ሐዋሳ',
  'Bishoftu / Addis': 'ቢሾፍቱ / አዲስ',
  'Bahir Dar': 'ባህር ዳር',
  'Dire Dawa': 'ድሬዳዋ',
  Adama: 'አዳማ',
  Jimma: 'ጅማ',
  Mekelle: 'መቀሌ',
  Nairobi: 'ናይሮቢ',
  Kampala: 'ካምፓላ',
  'Arada, Addis Ababa': 'አራዳ፣ አዲስ አበባ',
  'Bole, Addis Ababa': 'ቦሌ፣ አዲስ አበባ',
  'Addis Ababa / Hawassa': 'አዲስ አበባ / ሐዋሳ',
  'Hawassa / Bahir Dar': 'ሐዋሳ / ባህር ዳር',
  'Addis Ababa / Adama': 'አዲስ አበባ / አዳማ',
  'Meskel Square': 'መስቀል አደባባይ',
  Oromia: 'ኦሮሚያ',
  Sidama: 'ሲዳማ',
  Amhara: 'አማራ',
  Tigray: 'ትግራይ',
  'Adama / Bishoftu / Jimma': 'አዳማ / ቢሾፍቱ / ጅማ',
  'Bahir Dar / Gondar': 'ባህር ዳር / ጎንደር',
};

const AM_CLUBS: Record<string, { name: string; shortName: string; venue: string }> = {
  aak: { name: 'አዲስ አበባ ከተማ', shortName: 'አአከ', venue: 'አራት ኪሎ ስፖርት ማዕከል' },
  'eth-elec': { name: 'ኢትዮ-ኤሌክትሪክ', shortName: 'ኢኤል', venue: 'አዲስ አበባ ስፖርት ኮሚሽን' },
  hawassa: { name: 'ሐዋሳ ሌክ ሌከርስ', shortName: 'ሐዋ', venue: 'ሐዋሳ ዩኒቨርሲቲ አዳራሽ' },
  defense: { name: 'መከላከያ', shortName: 'መከ', venue: 'ቢሾፍቱ መከላከያ ሜዳ' },
  bahirdar: { name: 'ባህር ዳር ጣና ዌቭስ', shortName: 'ባዳ', venue: 'ባህር ዳር ወጣቶች ማዕከል' },
  diredawa: { name: 'ድሬዳዋ ሬይልሆክስ', shortName: 'ድሬ', venue: 'ድሬዳዋ ከተማ ሜዳ' },
  adama: { name: 'አዳማ ሪፍት ቡልስ', shortName: 'አዳ', venue: 'አዳማ አበበ ቢቂላ ሜዳ' },
  jimma: { name: 'ጅማ ካፋ ኪንግስ', shortName: 'ጅማ', venue: 'ጅማ ዩኒቨርሲቲ ሜዳ' },
  'aak-w': { name: 'አዲስ ከተማ ንግሥቶች', shortName: 'አንግ', venue: 'አራት ኪሎ ስፖርት ማዕከል' },
  'juventus-w': { name: 'ጁቬንቱስ አዲስ ሴቶች', shortName: 'ጁቬ', venue: 'ጁቬንቱስ ስፖርት ክለብ' },
  'hawassa-w': { name: 'ሲዳማ ስታርሌትስ', shortName: 'ሲዳ', venue: 'ሐዋሳ ሃይቅ ዳር ሜዳ' },
  'mekelle-w': { name: 'መቀሌ ሃይላንደርስ', shortName: 'መቀ', venue: 'መቀሌ ስፖርት ማዕከል' },
  'eth-nat': { name: 'ኢትዮጵያ ዋሊያዎች', shortName: 'ኢትዮ', venue: 'አዲስ አበባ ብሔራዊ አዳራሽ' },
  'ken-nat': { name: 'ኬንያ ሞራንስ', shortName: 'ኬን', venue: 'ኛዮ ስፖርት አዳራሽ' },
  'uga-nat': { name: 'ኡጋንዳ ሲልቨርባክስ', shortName: 'ኡጋ', venue: 'ሉጎጎ አዳራሽ' },
};

const AM_STATUS: Record<string, string> = {
  Ongoing: 'በሂደት ላይ',
  Qualifiers: 'ማጣሪያ',
  Playoffs: 'ጥሎ ማለፍ',
  Registration: 'ምዝገባ ክፍት ነው',
  Completed: 'ተጠናቋል',
  'Registration Open': 'ምዝገባ ክፍት ነው',
  Upcoming: 'ቀጣይ',
  'Under Construction': 'በግንባታ ላይ',
  'Funded / Next': 'የተመደበ / ቀጣይ',
};

const AM_COMPS: Record<string, { venueHub: string; season: string; bracketRounds: { round: string; matchups: { teamA: string; scoreA: string; teamB: string; scoreB: string; winner?: 'A' | 'B' }[] }[] }> = {
  'eth-premier': {
    venueHub: 'አዲስ አበባ · ሐዋሳ · ባህር ዳር · ድሬዳዋ',
    season: 'የ2026 የውድድር ዘመን',
    bracketRounds: [
      {
        round: 'የ2026 ግማሽ ፍጻሜ ግምት',
        matchups: [
          { teamA: 'አዲስ አበባ ከተማ', scoreA: '2', teamB: 'መከላከያ', scoreB: '0', winner: 'A' },
          { teamA: 'ኢትዮ-ኤሌክትሪክ', scoreA: '2', teamB: 'ሐዋሳ ሌክ ሌከርስ', scoreB: '1', winner: 'A' },
        ],
      },
      {
        round: 'የሻምፒዮና ፍጻሜ (ከ3 ጨዋታ 2)',
        matchups: [
          { teamA: 'አዲስ አበባ ከተማ', scoreA: 'ይጠበቃል', teamB: 'ኢትዮ-ኤሌክትሪክ', scoreB: 'ይጠበቃል' },
        ],
      },
    ],
  },
  'eth-women': {
    venueHub: 'አራት ኪሎ · ጁቬንቱስ ክለብ · ሐዋሳ · መቀሌ',
    season: 'የ2026 የውድድር ዘመን',
    bracketRounds: [
      {
        round: 'የመጨረሻ 4 መሪ ቡድኖች',
        matchups: [
          { teamA: 'አዲስ ከተማ ንግሥቶች', scoreA: '11-1', teamB: 'መቀሌ ሃይላንደርስ', scoreB: '5-7', winner: 'A' },
          { teamA: 'ጁቬንቱስ አዲስ ሴቶች', scoreA: '9-3', teamB: 'ሲዳማ ስታርሌትስ', scoreB: '7-5', winner: 'A' },
        ],
      },
    ],
  },
  'zone5-qualifiers': {
    venueHub: 'አዲስ አበባ ብሔራዊ አዳራሽ / ኪጋሊ / ካምፓላ',
    season: 'የ2025–2026 መስኮት',
    bracketRounds: [
      {
        round: 'የምድብ ሀ ዋና ጨዋታዎች',
        matchups: [
          { teamA: 'ኢትዮጵያ ዋሊያዎች', scoreA: '81', teamB: 'ኬንያ ሞራንስ', scoreB: '76', winner: 'A' },
          { teamA: 'ኢትዮጵያ ዋሊያዎች', scoreA: 'ታህሳስ 12', teamB: 'ኡጋንዳ ሲልቨርባክስ', scoreB: '19:00' },
        ],
      },
    ],
  },
  'asbl-u18': {
    venueHub: 'አራት ኪሎ እና 11 ክፍለ ከተሞች',
    season: 'የ2026 የትምህርት ቤቶች ዋንጫ',
    bracketRounds: [
      {
        round: 'ከ18 ዓመት በታች ሩብ ፍጻሜ',
        matchups: [
          { teamA: 'አራዳ አካዳሚ U18', scoreA: '68', teamB: 'ቦሌ ከፍተኛ U18', scoreB: '61', winner: 'A' },
          { teamA: 'ሐዋሳ ወጣቶች', scoreA: '72', teamB: 'ባህር ዳር ጣና U18', scoreB: '64', winner: 'A' },
        ],
      },
    ],
  },
  'eth-3x3-tour': {
    venueHub: 'መስቀል አደባባይ · ሐዋሳ · ባህር ዳር · ድሬዳዋ · አዳማ',
    season: 'የ2026 የከተሞች ውድድር',
    bracketRounds: [
      {
        round: 'የአዲስ አበባ መስቀል አደባባይ ፍጻሜ',
        matchups: [
          { teamA: 'አዲስ ስትሪት 3x3', scoreA: '21', teamB: 'ሐዋሳ ሌክ 3x3', scoreB: '17', winner: 'A' },
        ],
      },
    ],
  },
};

const AM_GAMES: Record<
  string,
  {
    competitionName: string;
    quarterOrTime: string;
    date: string;
    venue: string;
    attendance: string;
    radioStream: string;
    playByPlay: string[];
  }
> = {
  'g-live-1': {
    competitionName: 'የኢትዮጵያ ፕሪሚየር ሊግ',
    quarterOrTime: '4ኛ ሩብ · 02:41',
    date: 'ዛሬ · 18:00',
    venue: 'አራት ኪሎ ስፖርት ማዕከል',
    attendance: '2,450 (ሙሉ)',
    radioStream: 'የኢትዮጵያ ቅርጫት ኳስ ሬዲዮ 97.1 (18 kbps)',
    playByPlay: [
      '02:41 4ኛ ሩብ — ኢዮብ በቀለ ከርቀት የ3 ነጥብ ኳስ አስቆጠረ (78–74)',
      '03:05 4ኛ ሩብ — ናትናኤል ግርማ ኳስ ነጥቆ በፈጣን ጥቃት አስቆጠረ',
      '03:38 4ኛ ሩብ — ኢትዮ-ኤሌክትሪክ ከ7–0 በኋላ የእረፍት ጊዜ ጠየቀ',
      '04:12 4ኛ ሩብ — ዮናታን ከበደ ሙከራውን በመዝጋት ሪባውንድ አነሳ',
    ],
  },
  'g-live-2': {
    competitionName: 'የሴቶች ብሔራዊ ሊግ',
    quarterOrTime: '3ኛ ሩብ · 04:18',
    date: 'ዛሬ · 16:30',
    venue: 'ጁቬንቱስ ስፖርት ክለብ',
    attendance: '1,180',
    radioStream: 'የሴቶች የሜዳ ሬዲዮ (16 kbps)',
    playByPlay: [
      '04:18 3ኛ ሩብ — ሐና ዓለማየሁ ከማዕዘን የ3 ነጥብ ኳስ አስቆጠረች',
      '04:55 3ኛ ሩብ — ቤተልሔም ታደሰ በጥፋት ውስጥ 2 ነጥብ እና ቅጣት አገኘች',
      '05:30 3ኛ ሩብ — ጁቬንቱስ በጠንካራ መከላከል የ24 ሰከንድ ሰዓት አስጨረሰ',
    ],
  },
  'g-final-1': {
    competitionName: 'የፊባ አፍሮባስኬት ዞን 5 ማጣሪያ',
    quarterOrTime: 'ተጠናቋል',
    date: 'ህዳር 28 · አዲስ አበባ',
    venue: 'አዲስ አበባ ብሔራዊ አዳራሽ',
    attendance: '6,800',
    radioStream: 'የተቀዳ የሬዲዮ ዘገባ አለ',
    playByPlay: [
      '00:19 4ኛ ሩብ — ሮቤል ኃይሌ ሁለት ወሳኝ የቅጣት ምቶችን በማስቆጠር ድሉን አረጋገጠ (81–76)',
      '01:08 4ኛ ሩብ — ኢትዮጵያ በደጋፊዎች ድጋፍ ወሳኝ ኳስ ነጠቀች',
    ],
  },
  'g-final-2': {
    competitionName: 'የኢትዮጵያ ፕሪሚየር ሊግ',
    quarterOrTime: 'ተጠናቋል',
    date: 'ትላንት · ሐዋሳ',
    venue: 'ሐዋሳ ዩኒቨርሲቲ አዳራሽ',
    attendance: '1,950',
    radioStream: 'የሲዳማ ስፖርት ስርጭት',
    playByPlay: ['00:42 4ኛ ሩብ — ሐዋሳ በብሩክ አየለ 22 ነጥብ በሜዳው አሸነፈ'],
  },
  'g-up-1': {
    competitionName: 'የፊባ አፍሮባስኬት ዞን 5 ማጣሪያ',
    quarterOrTime: 'ታህሳስ 12 · 19:00',
    date: 'ታህሳስ 12 · 19:00',
    venue: 'አዲስ አበባ ብሔራዊ አዳራሽ',
    attendance: 'ቲኬት፡ 100–400 ብር',
    radioStream: 'ቀጥታ ቪዲዮ + 16kbps ሬዲዮ',
    playByPlay: ['የጨዋታ ቅድመ እይታ፡ አሸናፊው በፊባ ዞን 5 ምድብ ሀ ቀዳሚ ይሆናል።'],
  },
  'g-up-2': {
    competitionName: 'የአዲስ ትምህርት ቤቶች እና U18 ዋንጫ',
    quarterOrTime: 'ታህሳስ 08 · 14:00',
    date: 'ታህሳስ 08 · 14:00',
    venue: 'አራት ኪሎ ስፖርት ማዕከል',
    attendance: 'ለወጣቶች ነጻ መግቢያ',
    radioStream: 'የወጣቶች ሬዲዮ',
    playByPlay: ['ምርጥ የሁለተኛ ደረጃ ትምህርት ቤት ተጫዋቾች የሚሳተፉበት የU18 ውድድር።'],
  },
};

const AM_SQUADS: Record<string, string> = {
  'Senior Men': 'ዋና ወንዶች',
  'Senior Women': 'ዋና ሴቶች',
  'U18 Boys': 'ከ18 ዓመት በታች',
  '3x3 National': '3x3 ብሔራዊ',
};

const AM_PLAYERS: Record<string, { clubLabel: string; bio: string }> = {
  p1: {
    clubLabel: 'አዲስ አበባ ከተማ / ዳያስፖራ',
    bio: 'በዞን 5 ማጣሪያ ኢትዮጵያ ኬንያን እንድታሸንፍ የመራ እና በርቀት 3 ነጥብ ምቶች የሚታወቅ ተጫዋች።',
  },
  p2: {
    clubLabel: 'አዲስ አበባ ከተማ',
    bio: 'ከትምህርት ቤቶች ሊግ (ASBL) ተነስቶ በፕሪሚየር ሊጉ በአሲስት እና በኳስ መንጠቅ ቀዳሚ የሆነ ተጫዋች።',
  },
  p3: {
    clubLabel: 'አዲስ አበባ ከተማ',
    bio: 'በሐዋሳ ከተማ የወጣቶች ስልጠና የተገኘ እና በቀለበት ስር መከላከል የሚታወቅ የቡድኑ ምሰሶ።',
  },
  p4: {
    clubLabel: 'አዲስ ከተማ ንግሥቶች',
    bio: 'የሴቶች ፕሪሚየር ሊግ የ2 ጊዜ ኮከብ ተጫዋች እና የኢትዮጵያ ሴቶች ብሔራዊ ቡድን አምበል።',
  },
  p5: {
    clubLabel: 'ጁቬንቱስ አዲስ ሴቶች',
    bio: 'ጠንካራ ተከላካይ እና የኢትዮጵያ 3x3 ሴቶች ብሔራዊ ቡድን ምክትል አምበል።',
  },
  p6: {
    clubLabel: 'ሐዋሳ ሌክ ሌከርስ',
    bio: 'የሲዳማ ቅርጫት ኳስ መነቃቃትን የመራ እና በፊባ 3x3 አፍሪካ ውድድር ከፍተኛ ነጥብ ያስመዘገበ ተጫዋች።',
  },
  p7: {
    clubLabel: 'ባህር ዳር ወጣቶች / አካዳሚ',
    bio: 'ወደ አፍሪካ የወጣቶች ካምፕ የተጋበዘ ከ18 ዓመት በታች ተስፋ የተጣለበት ተጫዋች።',
  },
};

const AM_NEWS_CATEGORIES: Record<string, string> = {
  'National Team': 'ብሔራዊ ቡድን',
  'Premier League': 'ፕሪሚየር ሊግ',
  '3x3': '3x3',
  'Youth & Schools': 'ወጣቶች እና ት/ቤቶች',
  Grassroots: 'ታዳጊዎች',
  Official: 'ይፋዊ መግለጫ',
};

const AM_NEWS: Record<string, { date: string; readTime: string; author: string; summary: string; body: string[] }> = {
  n1: {
    date: 'ታህሳስ 02, 2026',
    readTime: '4 ደቂቃ ንባብ',
    author: 'የፌዴሬሽኑ ዝግጅት ክፍል',
    summary: 'በሮቤል ኃይሌ 26 ነጥቦች እና በ6,800 ደጋፊዎች ድጋፍ ኢትዮጵያ በፊባ ዞን 5 ቀዳሚ ለመሆን ገሰገሰች።',
    body: [
      'በአዲስ አበባ ብሔራዊ አዳራሽ በተካሄደው አስደሳች ጨዋታ የኢትዮጵያ ብሔራዊ ቡድን ኬንያን 81–76 አሸንፏል።',
      'በከፍተኛ ስፍራ በተደረገው ጨዋታ ኢትዮጵያ በ3ኛው ሩብ በፈጣን መከላከል እና ጥቃት 14 ነጥቦችን አስቆጥራለች።',
      'አሰልጣኝ ኤልያስ ኃይሉ ከ5ቱ ቋሚ ተጫዋቾች መካከል 4ቱ ከአገር ውስጥ ሊግ መገኘታቸውን አድንቀዋል።',
      'ታህሳስ 12 ከኡጋንዳ ጋር ለሚደረገው ጨዋታ ዝቅተኛ ዳታ የሬዲዮ ስርጭት እና ነጻ የደጋፊዎች ስፍራ ተዘጋጅቷል።',
    ],
  },
  n2: {
    date: 'ህዳር 29, 2026',
    readTime: '3 ደቂቃ ንባብ',
    author: 'የሜዳ ልማት ቡድን',
    summary: 'በታዳጊ ከተሞች በምሽት መጫወት የሚያስችሉ 3 አዳዲስ በፀሐይ ኃይል የሚሰሩ የ3x3 ሜዳዎች ተመረቁ።',
    body: [
      'በክልል ከተሞች የመብራት እና የአዳራሽ እጥረትን ለመቅረፍ በፌዴሬሽኑ እና በአጋሮች ትብብር 3 አዳዲስ ሜዳዎች ተከፍተዋል።',
      'እያንዳንዱ ሜዳ ከፀሐይ በሚገኝ የኤልኢዲ መብራት ለ4 ሰዓታት የሚያገለግል ሲሆን ለወጣቶች ነጻ ስልጠና ይሰጣል።',
    ],
  },
  n3: {
    date: 'ህዳር 27, 2026',
    readTime: '3 ደቂቃ ንባብ',
    author: 'ዮሐንስ መኮንን',
    summary: 'ኢዮብ በቀለ እና ዮናታን ከበደ በጋራ 42 ነጥቦችን በማስቆጠር አዲስ አበባ ከተማ ሐዋሳን እንዲያሸንፍ አግዘዋል።',
    body: [
      'አዲስ አበባ ከተማ በአራት ኪሎ ስፖርት ማዕከል ባደረገው ጨዋታ በ4ኛው ሩብ ባሳየው ጠንካራ መከላከል መሪነቱን አጠናክሯል።',
      'የክልል ክለቦች ሐዋሳ እና ባህር ዳር በውድድሩ እያሳዩት ያለው ብቃት የሊጉን ፉክክር ከፍ አድርጎታል።',
    ],
  },
  n4: {
    date: 'ህዳር 24, 2026',
    readTime: '4 ደቂቃ ንባብ',
    author: 'ሰላም ታደሰ',
    summary: 'ከ1,600 በላይ ተመልካቾች እና 180 ተማሪ ሴቶች በጁቬንቱስ ክለብ የሴቶች ሊግ እና ስልጠና ላይ ተገኝተዋል።',
    body: [
      'በኢትዮጵያ የሴቶች ቅርጫት ኳስ ከፍተኛ መነቃቃት እያሳየ ነው። ከጨዋታው በፊት ለ180 ሴት ተማሪዎች መሠረታዊ ስልጠና ተሰጥቷል።',
      'ፌዴሬሽኑ ከሲዳማ፣ ትግራይ፣ ኦሮሚያ እና አዲስ አበባ የተውጣጡ 22 አዳዲስ ሴት ዳኞችን አስመርቋል።',
    ],
  },
  n5: {
    date: 'ህዳር 20, 2026',
    readTime: '2 ደቂቃ ንባብ',
    author: 'የ3x3 ኢትዮጵያ ዴስክ',
    summary: 'የወንዶች፣ የሴቶች እና ከ21 ዓመት በታች ቡድኖች ለይፋዊ የፊባ 3x3 ነጥብ በኦንላይን መመዝገብ ይችላሉ።',
    body: [
      '3x3 በ1 ቀለበት እና በ3 ተጫዋቾች ብቻ የሚከናወን በመሆኑ በየክፍለ ከተማው እና በዩኒቨርሲቲዎች በፍጥነት እያደገ ነው።',
      'የአዲስ አበባ እና የሐዋሳ አሸናፊዎች ወደ ፊባ 3x3 የአፍሪካ ዞን 5 ውድድር የጉዞ ድጋፍ ያገኛሉ።',
    ],
  },
  n6: {
    date: 'ህዳር 15, 2026',
    readTime: '5 ደቂቃ ንባብ',
    author: 'የፌዴሬሽኑ ጽ/ቤት',
    summary: 'የክልል ድጋፎችን፣ የትምህርት ቤት ውድድሮችን እና ዲጂታል የተጫዋቾች ምዝገባን የሚሸፍን አዲስ ስትራቴጂክ ዕቅድ።',
    body: [
      'ከ1949 ዓ.ም ጀምሮ የፊባ አባል የሆነችው ኢትዮጵያ የቅርጫት ኳስ መሠረተ ልማቷን በዲጂታል ምዝገባ እያዘመነች ነው።',
      'ዕቅዱ እስከ 2030 ድረስ 50 የተሻሻሉ ሜዳዎችን እና 500 የፊባ ሰርተፊኬት ያላቸው አሰልጣኞችን ማፍራትን ያለማል።',
    ],
  },
};

const AM_TOUR_STOPS: Record<string, { name: string; venue: string; date: string; prizeEtb: string; winner?: string }> = {
  s1: {
    name: 'የመስቀል አደባባይ ከተማ ጃም',
    venue: 'መስቀል አደባባይ ሜዳዎች',
    date: 'ህዳር 16, 2026',
    prizeEtb: '150,000 ብር + የዞን 5 ጉዞ',
    winner: 'አዲስ ስትሪት 3x3',
  },
  s2: {
    name: 'የሐዋሳ ሃይቅ ዳር 3x3 ክላሲክ',
    venue: 'ሐዋሳ ሃይቅ ዳር የሶላር ሜዳ',
    date: 'ታህሳስ 14, 2026',
    prizeEtb: '90,000 ብር',
  },
  s3: {
    name: 'የዓባይ ፏፏቴ ከ21 በታች እና ሴቶች ውድድር',
    venue: 'ባህር ዳር ወጣቶች ማዕከል',
    date: 'ታህሳስ 22, 2026',
    prizeEtb: '65,000 ብር + ስኮላርሺፕ',
  },
  s4: {
    name: 'የድሬዳዋ ሬይል ያርድ ክፍት ውድድር',
    venue: 'ድሬዳዋ ሲቪክ ፓርክ',
    date: 'ጥር 09, 2027',
    prizeEtb: '50,000 ብር',
  },
};

const AM_RANKING_CATS: Record<string, { category: string; delta: string }> = {
  'Senior Men (5x5)': { category: 'ዋና ወንዶች (5x5)', delta: '+7 ደረጃ (2026)' },
  'Senior Women (5x5)': { category: 'ዋና ሴቶች (5x5)', delta: '+5 ደረጃ (2026)' },
  'Ethiopia 3x3 Federation (Men)': { category: 'የኢትዮጵያ 3x3 (ወንዶች)', delta: '+18 ደረጃ (2026)' },
  'Ethiopia 3x3 Federation (Women)': { category: 'የኢትዮጵያ 3x3 (ሴቶች)', delta: '+14 ደረጃ (2026)' },
};

const AM_COURTS: Record<string, { name: string; surface: string; partner: string }> = {
  c1: { name: 'የአራት ኪሎ ቅርስ ሜዳ ማሻሻያ', surface: 'ፕሮ አክሪሊክ + የቤት ውስጥ መቀመጫ', partner: 'ፌዴሬሽኑ + አዲስ ስፖርት' },
  c2: { name: 'የሐዋሳ ሃይቅ ዳር ሶላር 3x3 ማዕከል', surface: 'ለአየር ሁኔታ ምቹ ፖሊመር ንጣፍ', partner: 'ጃይንትስ ኦፍ አፍሪካ + ሲዳማ' },
  c3: { name: 'የባህር ዳር ወጣቶች ጥንድ ሶላር ሜዳ', surface: 'አክሪሊክ + የሶላር ኤልኢዲ መብራት', partner: 'የፌዴሬሽኑ ባስኬትቦል ለበጎ' },
  c4: { name: 'የድሬዳዋ ምድር ባቡር ማህበረሰብ ሜዳ', surface: 'ጠንካራ ኮንክሪት + አክሪሊክ', partner: 'ዳያስፖራ ሁፕስ ኢትዮጵያ' },
  c5: { name: 'የመቀሌ ዩኒቨርሲቲ ማህበረሰብ ሜዳ', surface: 'ሁሉንም የአየር ሁኔታ የሚቋቋም ሜዳ', partner: 'ፌዴሬሽኑ + ትግራይ ወጣቶች' },
  c6: { name: 'የጅማ ካፋ የወጣቶች ሜዳ', surface: 'የፊባ 3x3 ግማሽ ሜዳ ኪት', partner: 'የአካባቢው ህብረት ስራ + ፌዴሬሽኑ' },
};

const AM_REGIONAL_FEDS: Record<string, { name: string }> = {
  'rf-aa': { name: 'የአዲስ አበባ ከተማ ቅርጫት ኳስ ፌዴሬሽን' },
  'rf-or': { name: 'የኦሮሚያ ክልል ቅርጫት ኳስ ፌዴሬሽን' },
  'rf-si': { name: 'የሲዳማ ቅርጫት ኳስ ማህበር' },
  'rf-am': { name: 'የአማራ ክልል ቅርጫት ኳስ ፌዴሬሽን' },
  'rf-dd': { name: 'የድሬዳዋ እና ሐረሪ ቅርጫት ኳስ ህብረት' },
  'rf-tg': { name: 'የትግራይ ክልል ቅርጫት ኳስ ፌዴሬሽን' },
};

const AM_DOCS: Record<string, { title: string; category: string; sizeLabel: string; summary: string; contentPreview: string }> = {
  'doc-1': {
    title: 'የ2026 የኢትዮጵያ ቅርጫት ኳስ ይፋዊ ህጎች ማጠቃለያ',
    category: 'ህጎች እና ዳኝነት',
    sizeLabel: '420 KB (ዝቅተኛ ዳታ)',
    summary: 'የ2026 የፊባ መጫወቻ ህጎች፣ የመተኮሻ ሰዓት አቆጣጠር እና የዳኞች የእጅ ምልክት መመሪያ።',
    contentPreview:
      'የኢትዮጵያ ቅርጫት ኳስ ፌዴሬሽን\nየ2026 ይፋዊ ህጎች ማጠቃለያ\n\n1. የሜዳ ስፋት፡ 28ሜ x 15ሜ (ፕሪሚየር) | 15ሜ x 11ሜ (3x3)\n2. የጨዋታ ጊዜ፡ 4 x 10 ደቂቃ ሩቦች፤ 24 ሰከንድ መተኮሻ ሰዓት\n3. ከ2,000ሜ በላይ ለሆኑ ከተሞች የውሃ እረፍት ፕሮቶኮል ተፈቅዷል።',
  },
  'doc-2': {
    title: 'የፌዴሬሽኑ መተዳደሪያ ደንብ እና አስተዳደር ቻርተር',
    category: 'አስተዳደር እና ደንብ',
    sizeLabel: '285 KB',
    summary: 'የኢትዮጵያ ቅርጫት ኳስ ፌዴሬሽን መተዳደሪያ ደንብ፣ የክልሎች የመምረጥ መብት እና የስነ-ምግባር ኮድ።',
    contentPreview:
      'የፌዴሬሽኑ መተዳደሪያ ደንብ\nምስረታ፡ 1949 | ፊባ ዞን 5\n\nአንቀጽ 4፡ ከፌዴሬሽኑ ድጋፍ 35% በቀጥታ ለክልል ወጣቶች ሜዳዎች ይውላል።\nአንቀጽ 12፡ ሁሉም 12 ክልሎች እና ከተማ አስተዳደሮች በጠቅላላ ጉባኤው የድምጽ መብት አላቸው።',
  },
  'doc-3': {
    title: 'የወጣቶች ደህንነት፣ የትምህርት ቤት ብቁነት እና ጸረ-ዶፒንግ መመሪያ',
    category: 'ወጣቶች እና ደህንነት',
    sizeLabel: '190 KB',
    summary: 'ለከ18 ዓመት በታች አሰልጣኞች አስገዳጅ የደህንነት ምርመራ እና የኢትዮጵያ ጸረ-ዶፒንግ ተገዢነት።',
    contentPreview:
      'የወጣቶች ደህንነት እና ጸረ-ዶፒንግ መመሪያ\n\n- በU16/U18 ውድድሮች የዕድሜ ማጭበርበር በፍጹም አይታገስም።\n- ለእያንዳንዱ አሰልጣኝ የደህንነት ስልጠና ሰርተፊኬት ግዴታ ነው።',
  },
  'doc-4': {
    title: 'የ2026–27 የክለቦች ፈቃድ እና የውጪ ሜዳ ግንባታ መመሪያ',
    category: 'የክለቦች ፈቃድ',
    sizeLabel: '310 KB',
    summary: 'በተመጣጣኝ ዋጋ የማህበረሰብ 3x3 ሜዳዎችን እና የሶላር መብራቶችን ለመገንባት የሚያግዝ መመሪያ።',
    contentPreview:
      'የክለቦች ፈቃድ እና የሜዳ ግንባታ ዝርዝር\n\n- የፕሪሚየር ሊግ ክለቦች ዋና ቡድን + የU18 ቡድን + ሰርተፊኬት ያለው አሰልጣኝ ሊኖራቸው ይገባል።\n- የሶላር 3x3 ሜዳ፡ 16ሜ x 14ሜ ንጣፍ፣ 4kW የሶላር ባትሪ እና 2 ኤልኢዲ መብራቶች።',
  },
};

const AM_MEDIA: Record<string, { title: string; category: string; duration: string; lowDataSize: string }> = {
  m1: {
    title: 'ሙሉ ዘገባ፡ ኢትዮጵያ 81–76 ኬንያ | የአፍሮባስኬት ዞን 5',
    category: 'የጨዋታ ማጠቃለያ',
    duration: '06:42',
    lowDataSize: '3.2 MB (240p) · ድምጽ 420 KB',
  },
  m2: {
    title: 'የሜዳው ሬዲዮ፡ የአራት ኪሎ ደርቢ ቀጥታ ስርጭት',
    category: 'የሜዳ ሬዲዮ',
    duration: 'ቀጥታ · 18 kbps',
    lowDataSize: '18 kbps ዝቅተኛ ዳታ',
  },
  m3: {
    title: 'በ2,400 ሜትር ከፍታ ላይ፡ የአዲስ አበባ ትምህርት ቤቶች አዲስ ትውልድ',
    category: 'ዘጋቢ ፊልም',
    duration: '09:15',
    lowDataSize: '4.5 MB (240p)',
  },
  m4: {
    title: 'የመስቀል አደባባይ 3x3 ምርጥ 10 ትዕይንቶች',
    category: 'የ3x3 ምርጥ ጨዋታዎች',
    duration: '03:54',
    lowDataSize: '2.1 MB (240p)',
  },
};

const AM_3X3_PLAYERS: Record<string, string> = {
  'Brook Ayele': 'ብሩክ አየለ',
  'Eyob Bekele': 'ኢዮብ በቀለ',
  'Abel Teshome': 'አቤል ተሾመ',
  'Chala Megersa': 'ጫላ መገርሳ',
  'Bethelhem Tadesse': 'ቤተልሔም ታደሰ',
  'Hanna Alemayehu': 'ሐና ዓለማየሁ',
  'Selamawit Kebede': 'ሰላማዊት ከበደ',
  'Amen Yohannes': 'አሜን ዮሐንስ',
  'Kaleb Solomon': 'ካሌብ ሰለሞን',
};

const AM_ESPORTS_NAMES: Record<string, string> = {
  'Biruk Daniel': 'ብሩክ ዳንኤል',
  'Yonas Abebe': 'ዮናስ አበበ',
  'Natan Elias': 'ናታን ኤልያስ',
  'Kaleb Tadesse': 'ካሌብ ታደሰ',
  'Fuad Ahmed': 'ፉአድ አህመድ',
};

const AM_PLAYER_NAMES: Record<string, string> = {
  'Robel Haile': 'ሮቤል ኃይሌ',
  'Eyob Bekele': 'ኢዮብ በቀለ',
  'Yonatan Kebede': 'ዮናታን ከበደ',
  'Dawit Fikadu': 'ዳዊት ፍቃዱ',
  'Biruk Tesfaye': 'ብሩክ ተስፋዬ',
  'Abel Teshome': 'አቤል ተሾመ',
  'Samuel Tsegaye': 'ሳሙኤል ፀጋዬ',
  'Natnael Girma': 'ናትናኤል ግርማ',
  'Mikiyas Lemma': 'ሚኪያስ ለማ',
  'Bethelhem Tadesse': 'ቤተልሔም ታደሰ',
  'Meron Hailu': 'ሜሮን ኃይሉ',
  'Hanna Alemayehu': 'ሐና ዓለማየሁ',
  'Lidya Solomon': 'ሊድያ ሰለሞን',
  'Kenya Guard #4': 'የኬንያ ጋርድ #4',
  'Kenya Forward #11': 'የኬንያ ፎርዋርድ #11',
  'Brook Ayele': 'ብሩክ አየለ',
  'Tewodros Assefa': 'ቴዎድሮስ አሰፋ',
  'Amen Yohannes': 'አሜን ዮሐንስ',
};

export function localizePlayerName(name: string, lang: LanguageMode): string {
  if (lang === 'en') return name;
  return AM_PLAYER_NAMES[name] ?? name;
}

export function localizeCity(city: string, lang: LanguageMode): string {
  if (lang === 'en') return city;
  return AM_CITIES[city] ?? city;
}

export function localizeStatus(status: string, lang: LanguageMode): string {
  if (lang === 'en') return status;
  return AM_STATUS[status] ?? status;
}

export function localizeClub(club: TeamClub, lang: LanguageMode): TeamClub {
  if (lang === 'en') return club;
  const tr = AM_CLUBS[club.id];
  return {
    ...club,
    name: tr?.name ?? club.name,
    shortName: tr?.shortName ?? club.shortName,
    city: localizeCity(club.city, lang),
    venue: tr?.venue ?? club.venue,
  };
}

export function localizeCompetition(comp: Competition, lang: LanguageMode): Competition {
  if (lang === 'en') return comp;
  const tr = AM_COMPS[comp.id];
  return {
    ...comp,
    name: comp.amharicName || comp.name,
    season: tr?.season ?? comp.season,
    venueHub: tr?.venueHub ?? comp.venueHub,
    status: localizeStatus(comp.status, lang) as Competition['status'],
    bracket: tr?.bracketRounds ?? comp.bracket,
  };
}

export function localizeGame(game: GameMatch, lang: LanguageMode): GameMatch {
  if (lang === 'en') return game;
  const tr = AM_GAMES[game.id];
  return {
    ...game,
    competitionName: tr?.competitionName ?? game.competitionName,
    quarterOrTime: tr?.quarterOrTime ?? game.quarterOrTime,
    date: tr?.date ?? game.date,
    venue: tr?.venue ?? game.venue,
    city: localizeCity(game.city, lang),
    attendance: tr?.attendance ?? game.attendance,
    radioStream: tr?.radioStream ?? game.radioStream,
    playByPlay: tr?.playByPlay ?? game.playByPlay,
    homeBox: game.homeBox.map((b) => ({ ...b, player: localizePlayerName(b.player, lang) })),
    awayBox: game.awayBox.map((b) => ({ ...b, player: localizePlayerName(b.player, lang) })),
  };
}

export function localizePlayer(player: PlayerProfile, lang: LanguageMode): PlayerProfile {
  if (lang === 'en') return player;
  const tr = AM_PLAYERS[player.id];
  return {
    ...player,
    name: player.amharicName || player.name,
    birthplace: localizeCity(player.birthplace, lang),
    squad: (AM_SQUADS[player.squad] ?? player.squad) as PlayerProfile['squad'],
    clubLabel: tr?.clubLabel ?? player.clubLabel,
    bio: tr?.bio ?? player.bio,
  };
}

export function localizeArticle(article: NewsArticle, lang: LanguageMode): NewsArticle {
  if (lang === 'en') return article;
  const tr = AM_NEWS[article.id];
  return {
    ...article,
    title: article.amharicTitle || article.title,
    category: (AM_NEWS_CATEGORIES[article.category] ?? article.category) as NewsArticle['category'],
    date: tr?.date ?? article.date,
    readTime: tr?.readTime ?? article.readTime,
    author: tr?.author ?? article.author,
    location: localizeCity(article.location, lang),
    summary: tr?.summary ?? article.summary,
    body: tr?.body ?? article.body,
  };
}

export function localizeTourStop(stop: Tour3x3Stop, lang: LanguageMode): Tour3x3Stop {
  if (lang === 'en') return stop;
  const tr = AM_TOUR_STOPS[stop.id];
  return {
    ...stop,
    name: tr?.name ?? stop.name,
    city: localizeCity(stop.city, lang),
    venue: tr?.venue ?? stop.venue,
    date: tr?.date ?? stop.date,
    prizeEtb: tr?.prizeEtb ?? stop.prizeEtb,
    status: localizeStatus(stop.status, lang) as Tour3x3Stop['status'],
    winner: tr?.winner ?? stop.winner,
  };
}

export function localize3x3Player(player: Tour3x3Player, lang: LanguageMode): Tour3x3Player {
  if (lang === 'en') return player;
  return {
    ...player,
    name: AM_3X3_PLAYERS[player.name] ?? player.name,
    city: localizeCity(player.city, lang),
  };
}

export function localizeRankingItem(
  item: { category: string; worldRank: string; africaRank: string; zone5Rank: string; points: string; delta: string; trend: number[] },
  lang: LanguageMode,
) {
  if (lang === 'en') return item;
  const tr = AM_RANKING_CATS[item.category];
  return {
    ...item,
    category: tr?.category ?? item.category,
    delta: tr?.delta ?? item.delta,
  };
}

export function localizeCourt(court: CourtProject, lang: LanguageMode): CourtProject {
  if (lang === 'en') return court;
  const tr = AM_COURTS[court.id];
  return {
    ...court,
    name: tr?.name ?? court.name,
    city: localizeCity(court.city, lang),
    region: localizeCity(court.region, lang),
    status: localizeStatus(court.status, lang) as CourtProject['status'],
    surface: tr?.surface ?? court.surface,
    partner: tr?.partner ?? court.partner,
  };
}

export function localizeRegionalFed(rf: RegionalFederation, lang: LanguageMode): RegionalFederation {
  if (lang === 'en') return rf;
  const tr = AM_REGIONAL_FEDS[rf.id];
  return {
    ...rf,
    name: tr?.name ?? rf.name,
    capital: localizeCity(rf.capital, lang),
  };
}

export function localizeDocument(doc: OfficialDocument, lang: LanguageMode): OfficialDocument {
  if (lang === 'en') return doc;
  const tr = AM_DOCS[doc.id];
  return {
    ...doc,
    title: tr?.title ?? doc.title,
    category: (tr?.category ?? doc.category) as OfficialDocument['category'],
    sizeLabel: tr?.sizeLabel ?? doc.sizeLabel,
    summary: tr?.summary ?? doc.summary,
    contentPreview: tr?.contentPreview ?? doc.contentPreview,
  };
}

export function localizeMedia(item: MediaHighlight, lang: LanguageMode): MediaHighlight {
  if (lang === 'en') return item;
  const tr = AM_MEDIA[item.id];
  return {
    ...item,
    title: tr?.title ?? item.title,
    category: (tr?.category ?? item.category) as MediaHighlight['category'],
    duration: tr?.duration ?? item.duration,
    venue: localizeCity(item.venue, lang),
    lowDataSize: tr?.lowDataSize ?? item.lowDataSize,
  };
}

export function localizeEsports(entry: EsportsEntry, lang: LanguageMode): EsportsEntry {
  if (lang === 'en') return entry;
  return {
    ...entry,
    playerName: AM_ESPORTS_NAMES[entry.playerName] ?? entry.playerName,
    city: localizeCity(entry.city, lang),
  };
}
