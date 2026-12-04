export type BranchId =
  | 'home'
  | 'competitions'
  | 'national-teams'
  | '3x3'
  | 'rankings'
  | 'news'
  | 'development'
  | 'esports'
  | 'about';

export type LanguageMode = 'en' | 'am';

export interface BoxScoreLine {
  player: string;
  pos: string;
  min: string;
  pts: number;
  reb: number;
  ast: number;
  stl: number;
  fg: string;
  threePt: string;
}

export interface GameMatch {
  id: string;
  competitionId: string;
  competitionName: string;
  category: 'Premier League' | 'National Team' | '3x3' | 'Women' | 'Youth U18';
  status: 'LIVE' | 'FINAL' | 'UPCOMING';
  quarterOrTime: string;
  date: string;
  venue: string;
  city: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  quarters: { q: string; home: number; away: number }[];
  attendance: string;
  radioStream: string;
  playByPlay: string[];
  homeBox: BoxScoreLine[];
  awayBox: BoxScoreLine[];
}

export interface TeamClub {
  id: string;
  name: string;
  shortName: string;
  city: string;
  region: string;
  division: 'Men Premier' | 'Women Premier' | 'Addis 1st Div' | 'National';
  primaryColor: string;
  secondaryColor: string;
  founded: number;
  venue: string;
  coach: string;
  gp: number;
  w: number;
  l: number;
  pts: number;
  pf: number;
  pa: number;
  streak: string;
}

export interface PlayerProfile {
  id: string;
  name: string;
  amharicName: string;
  teamId: string;
  number: number;
  position: 'PG' | 'SG' | 'SF' | 'PF' | 'C';
  heightCm: number;
  age: number;
  birthplace: string;
  squad: 'Senior Men' | 'Senior Women' | 'U18 Boys' | '3x3 National';
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  eff: number;
  clubLabel: string;
  bio: string;
}

export interface Competition {
  id: string;
  name: string;
  amharicName: string;
  tier: 'National League' | 'International' | 'City & Schools' | '3x3 Tour' | 'Youth';
  season: string;
  teamsCount: number;
  status: 'Ongoing' | 'Qualifiers' | 'Playoffs' | 'Registration';
  venueHub: string;
  qualificationNote: string;
  description: string;
  bracket: {
    round: string;
    matchups: { teamA: string; scoreA: string; teamB: string; scoreB: string; winner?: 'A' | 'B' }[];
  }[];
}

export interface NewsArticle {
  id: string;
  title: string;
  amharicTitle: string;
  category:
    | 'National Team'
    | 'Premier League'
    | '3x3'
    | 'Youth & Schools'
    | 'Grassroots'
    | 'Official';
  date: string;
  readTime: string;
  author: string;
  location: string;
  summary: string;
  body: string[];
  featured?: boolean;
  accentColor: string;
}

export interface Tour3x3Stop {
  id: string;
  name: string;
  city: string;
  venue: string;
  date: string;
  tier: 'Elite Quest' | 'Pro Circuit' | 'Youth & Women' | 'Grassroots';
  prizeEtb: string;
  teamsRegistered: number;
  status: 'Completed' | 'Registration Open' | 'Upcoming';
  winner?: string;
}

export interface Tour3x3Player {
  rank: number;
  name: string;
  city: string;
  category: 'Men' | 'Women' | 'U21';
  points: number;
  events: number;
}

export interface CourtProject {
  id: string;
  name: string;
  city: string;
  region: string;
  status: 'Completed' | 'Under Construction' | 'Funded / Next';
  solarLit: boolean;
  surface: string;
  youthServed: number;
  progressPct: number;
  partner: string;
  latPct: number;
  lngPct: number;
}

export interface RegionalFederation {
  id: string;
  name: string;
  capital: string;
  clubs: number;
  registeredPlayers: number;
  courts: number;
  referees: number;
  president: string;
  email: string;
}

export interface OfficialDocument {
  id: string;
  title: string;
  category: 'Rules & Officiating' | 'Governance & Statutes' | 'Youth & Safeguarding' | 'Club Licensing';
  version: string;
  updated: string;
  sizeLabel: string;
  summary: string;
  contentPreview: string;
}

export interface MediaHighlight {
  id: string;
  title: string;
  duration: string;
  category: 'Game Highlights' | 'Courtside Audio' | 'Documentary' | '3x3 Mix';
  views: string;
  venue: string;
  lowDataSize: string;
  accent: string;
}

export interface EsportsEntry {
  rank: number;
  gamerTag: string;
  playerName: string;
  city: string;
  club: string;
  wins: number;
  losses: number;
  ptsDiff: string;
}
