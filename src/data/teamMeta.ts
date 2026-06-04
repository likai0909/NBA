export type TeamMeta = {
  code: string;
  name: string;
  city: string;
  nickname: string;
  primary: string;
  secondary: string;
  tertiary?: string;
  text: string;
  logo: string;
};

const nbaLogo = (teamId: number) => `https://cdn.nba.com/logos/nba/${teamId}/primary/L/logo.svg`;

export const TEAM_META: Record<string, TeamMeta> = {
  ATL: { code: 'ATL', name: 'Atlanta Hawks', city: 'Atlanta', nickname: 'Hawks', primary: '#E03A3E', secondary: '#C1D32F', text: '#FFFFFF', logo: nbaLogo(1610612737) },
  BOS: { code: 'BOS', name: 'Boston Celtics', city: 'Boston', nickname: 'Celtics', primary: '#007A33', secondary: '#BA9653', text: '#FFFFFF', logo: nbaLogo(1610612738) },
  BKN: { code: 'BKN', name: 'Brooklyn Nets', city: 'Brooklyn', nickname: 'Nets', primary: '#000000', secondary: '#777777', text: '#FFFFFF', logo: nbaLogo(1610612751) },
  CHA: { code: 'CHA', name: 'Charlotte Hornets', city: 'Charlotte', nickname: 'Hornets', primary: '#1D1160', secondary: '#00788C', text: '#FFFFFF', logo: nbaLogo(1610612766) },
  CHI: { code: 'CHI', name: 'Chicago Bulls', city: 'Chicago', nickname: 'Bulls', primary: '#CE1141', secondary: '#000000', text: '#FFFFFF', logo: nbaLogo(1610612741) },
  CLE: { code: 'CLE', name: 'Cleveland Cavaliers', city: 'Cleveland', nickname: 'Cavaliers', primary: '#860038', secondary: '#FDBB30', text: '#FFFFFF', logo: nbaLogo(1610612739) },
  DAL: { code: 'DAL', name: 'Dallas Mavericks', city: 'Dallas', nickname: 'Mavericks', primary: '#00538C', secondary: '#002B5E', tertiary: '#B8C4CA', text: '#FFFFFF', logo: nbaLogo(1610612742) },
  DEN: { code: 'DEN', name: 'Denver Nuggets', city: 'Denver', nickname: 'Nuggets', primary: '#0E2240', secondary: '#FEC524', tertiary: '#8B2131', text: '#FFFFFF', logo: nbaLogo(1610612743) },
  DET: { code: 'DET', name: 'Detroit Pistons', city: 'Detroit', nickname: 'Pistons', primary: '#C8102E', secondary: '#1D42BA', text: '#FFFFFF', logo: nbaLogo(1610612765) },
  GSW: { code: 'GSW', name: 'Golden State Warriors', city: 'Golden State', nickname: 'Warriors', primary: '#1D428A', secondary: '#FFC72C', text: '#FFFFFF', logo: nbaLogo(1610612744) },
  HOU: { code: 'HOU', name: 'Houston Rockets', city: 'Houston', nickname: 'Rockets', primary: '#CE1141', secondary: '#000000', text: '#FFFFFF', logo: nbaLogo(1610612745) },
  IND: { code: 'IND', name: 'Indiana Pacers', city: 'Indiana', nickname: 'Pacers', primary: '#002D62', secondary: '#FDBB30', text: '#FFFFFF', logo: nbaLogo(1610612754) },
  LAC: { code: 'LAC', name: 'LA Clippers', city: 'LA', nickname: 'Clippers', primary: '#C8102E', secondary: '#1D428A', text: '#FFFFFF', logo: nbaLogo(1610612746) },
  LAL: { code: 'LAL', name: 'Los Angeles Lakers', city: 'Los Angeles', nickname: 'Lakers', primary: '#552583', secondary: '#FDB927', text: '#FFFFFF', logo: nbaLogo(1610612747) },
  MEM: { code: 'MEM', name: 'Memphis Grizzlies', city: 'Memphis', nickname: 'Grizzlies', primary: '#5D76A9', secondary: '#12173F', tertiary: '#F5B112', text: '#FFFFFF', logo: nbaLogo(1610612763) },
  MIA: { code: 'MIA', name: 'Miami Heat', city: 'Miami', nickname: 'Heat', primary: '#98002E', secondary: '#F9A01B', text: '#FFFFFF', logo: nbaLogo(1610612748) },
  MIL: { code: 'MIL', name: 'Milwaukee Bucks', city: 'Milwaukee', nickname: 'Bucks', primary: '#00471B', secondary: '#EEE1C6', tertiary: '#0077C0', text: '#FFFFFF', logo: nbaLogo(1610612749) },
  MIN: { code: 'MIN', name: 'Minnesota Timberwolves', city: 'Minnesota', nickname: 'Timberwolves', primary: '#0C2340', secondary: '#236192', tertiary: '#78BE20', text: '#FFFFFF', logo: nbaLogo(1610612750) },
  NOP: { code: 'NOP', name: 'New Orleans Pelicans', city: 'New Orleans', nickname: 'Pelicans', primary: '#0C2340', secondary: '#C8102E', tertiary: '#85714D', text: '#FFFFFF', logo: nbaLogo(1610612740) },
  NYK: { code: 'NYK', name: 'New York Knicks', city: 'New York', nickname: 'Knicks', primary: '#006BB6', secondary: '#F58426', text: '#FFFFFF', logo: nbaLogo(1610612752) },
  OKC: { code: 'OKC', name: 'Oklahoma City Thunder / Seattle SuperSonics', city: 'Oklahoma City', nickname: 'Thunder', primary: '#007AC1', secondary: '#EF3B24', tertiary: '#FDBB30', text: '#FFFFFF', logo: nbaLogo(1610612760) },
  ORL: { code: 'ORL', name: 'Orlando Magic', city: 'Orlando', nickname: 'Magic', primary: '#0077C0', secondary: '#C4CED4', tertiary: '#000000', text: '#FFFFFF', logo: nbaLogo(1610612753) },
  PHI: { code: 'PHI', name: 'Philadelphia 76ers', city: 'Philadelphia', nickname: '76ers', primary: '#006BB6', secondary: '#ED174C', text: '#FFFFFF', logo: nbaLogo(1610612755) },
  PHX: { code: 'PHX', name: 'Phoenix Suns', city: 'Phoenix', nickname: 'Suns', primary: '#1D1160', secondary: '#E56020', text: '#FFFFFF', logo: nbaLogo(1610612756) },
  POR: { code: 'POR', name: 'Portland Trail Blazers', city: 'Portland', nickname: 'Trail Blazers', primary: '#E03A3E', secondary: '#000000', text: '#FFFFFF', logo: nbaLogo(1610612757) },
  SAC: { code: 'SAC', name: 'Sacramento Kings', city: 'Sacramento', nickname: 'Kings', primary: '#5A2D81', secondary: '#63727A', text: '#FFFFFF', logo: nbaLogo(1610612758) },
  SAS: { code: 'SAS', name: 'San Antonio Spurs', city: 'San Antonio', nickname: 'Spurs', primary: '#000000', secondary: '#C4CED4', text: '#FFFFFF', logo: nbaLogo(1610612759) },
  TOR: { code: 'TOR', name: 'Toronto Raptors', city: 'Toronto', nickname: 'Raptors', primary: '#CE1141', secondary: '#000000', tertiary: '#A1A1A4', text: '#FFFFFF', logo: nbaLogo(1610612761) },
  UTA: { code: 'UTA', name: 'Utah Jazz', city: 'Utah', nickname: 'Jazz', primary: '#002B5C', secondary: '#00471B', tertiary: '#F9A01B', text: '#FFFFFF', logo: nbaLogo(1610612762) },
  WAS: { code: 'WAS', name: 'Washington Wizards / Bullets', city: 'Washington', nickname: 'Wizards', primary: '#002B5C', secondary: '#E31837', tertiary: '#C4CED4', text: '#FFFFFF', logo: nbaLogo(1610612764) },
};

export const getTeamMeta = (teamCode?: string): TeamMeta => {
  if (teamCode && TEAM_META[teamCode]) return TEAM_META[teamCode];

  return {
    code: teamCode ?? 'NBA',
    name: teamCode ?? 'NBA Team',
    city: 'NBA',
    nickname: 'Team',
    primary: '#6D28D9',
    secondary: '#0891B2',
    text: '#FFFFFF',
    logo: '',
  };
};

export const getTeamCodes = () => Object.keys(TEAM_META);
