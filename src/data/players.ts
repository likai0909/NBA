import type { NBAPlayer } from '../types/player';

const avatar = (name: string, seed: number) => {
  const palette = ['#38bdf8', '#f97316', '#a855f7', '#22c55e', '#eab308', '#ef4444', '#14b8a6', '#6366f1'];
  const accent = palette[seed % palette.length];
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="#020617"/>
        <stop offset="60%" stop-color="#111827"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
      <radialGradient id="r" cx="50%" cy="24%" r="62%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="520" rx="34" fill="url(#g)"/>
    <rect width="400" height="520" rx="34" fill="url(#r)"/>
    <circle cx="200" cy="178" r="86" fill="#f8fafc" opacity="0.9"/>
    <path d="M90 438c18-94 62-142 110-142s92 48 110 142" fill="#f8fafc" opacity="0.9"/>
    <text x="200" y="195" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="72" font-weight="900" fill="#020617">${initials}</text>
    <text x="200" y="486" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff" opacity="0.92">DRAFT BATTLE</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};


const nbaHeadshot = (nbaId: number) => `https://cdn.nba.com/headshots/nba/latest/1040x760/${nbaId}.png`;


const currentPlayerNbaIds: Record<string, number> = {
  'Nikola Jokic': 203999,
  'Shai Gilgeous-Alexander': 1628983,
  'Luka Doncic': 1629029,
  'Giannis Antetokounmpo': 203507,
  'Jayson Tatum': 1628369,
  'Anthony Edwards': 1630162,
  'Joel Embiid': 203954,
  'Stephen Curry': 201939,
  'Kevin Durant': 201142,
  'LeBron James': 2544,
  'Victor Wembanyama': 1641705,
  'Jalen Brunson': 1628973,
  'Donovan Mitchell': 1628378,
  'Anthony Davis': 203076,
  'Tyrese Haliburton': 1630169,
  'Devin Booker': 1626164,
  'Jaylen Brown': 1627759,
  'Ja Morant': 1629630,
  'Kawhi Leonard': 202695,
  'Damian Lillard': 203081,
  'DeAaron Fox': 1628368,
  'Zion Williamson': 1629627,
  'Bam Adebayo': 1628389,
  'Paolo Banchero': 1631094,
  'Cade Cunningham': 1630595,
  'Tyrese Maxey': 1630178,
  'Karl-Anthony Towns': 1626157,
  'Jaren Jackson Jr.': 1628991,
  'Lauri Markkanen': 1628374,
  'Trae Young': 1629027,
  'Jimmy Butler': 202710,
  'Pascal Siakam': 1627783,
  'Domantas Sabonis': 1627734,
  'Chet Holmgren': 1631096,
  'Evan Mobley': 1630596,
  'Scottie Barnes': 1630567,
  'Brandon Ingram': 1627742,
  'Jamal Murray': 1627750,
  'Mikal Bridges': 1628969,
  'Darius Garland': 1629636,
  'Rudy Gobert': 203497,
  'Franz Wagner': 1630532,
  'Jalen Williams': 1631114,
  'Desmond Bane': 1630217,
  'Alperen Sengun': 1630578,
  'Amen Thompson': 1641708,
  'Tyler Herro': 1629639,
  'Jrue Holiday': 201950,
  'Kristaps Porzingis': 204001,
  'Dejounte Murray': 1627749,
  'Zach LaVine': 203897,
  'Julius Randle': 203944,
  'OG Anunoby': 1628384,
  'Jarrett Allen': 1628386,
  'Austin Reaves': 1630559,
  'Derrick White': 1628401,
  'Aaron Gordon': 203932,
  'Michael Porter Jr.': 1629008,
  'Myles Turner': 1626167,
  'Fred VanVleet': 1627832,
  'CJ McCollum': 203468,
  'Josh Hart': 1628404,
  'Brook Lopez': 201572,
  'Draymond Green': 203110,
  'Klay Thompson': 202691,
  'Bradley Beal': 203078,
  'Tobias Harris': 202699,
  'Jerami Grant': 203924,
  'Nikola Vucevic': 202696,
  'Anfernee Simons': 1629014,
  'Immanuel Quickley': 1630193,
  'RJ Barrett': 1629628,
  'Deandre Ayton': 1629028,
  'Jalen Green': 1630224,
  'Josh Giddey': 1630581,
  'Alex Caruso': 1627936,
  'Norman Powell': 1626181,
  'Malik Monk': 1628370,
  'Naz Reid': 1629675,
  'Keegan Murray': 1631099,
  'Jabari Smith Jr.': 1631095,
  'Cam Johnson': 1629661,
  'Herbert Jones': 1630529,
  'Daniel Gafford': 1629655,
  'Dereck Lively II': 1641726,
  'Walker Kessler': 1631117,
  'Jaden McDaniels': 1630183,
  'Shaedon Sharpe': 1631101,
  'Scoot Henderson': 1630703,
  'Ausar Thompson': 1641709,
  'Bennedict Mathurin': 1631097,
  'Andrew Nembhard': 1629614,
  'Brandin Podziemski': 1641764,
  'Jonathan Kuminga': 1630228,
  'Bilal Coulibaly': 1641731,
  'Jordan Poole': 1629673,
  'Kyle Kuzma': 1628398,
  'Payton Pritchard': 1630202,
  'Donte DiVincenzo': 1628978,
  'Isaiah Hartenstein': 1628392,
  'Mitchell Robinson': 1629011,
  'Ivica Zubac': 1627826,
  'Trey Murphy III': 1630530,
  'Cameron Thomas': 1630560,
  'Nic Claxton': 1629651,
  'Keyonte George': 1641718,
  'Collin Sexton': 1629012,
  'Deni Avdija': 1630166,
  'Miles Bridges': 1628970,
  'LaMelo Ball': 1630163,
  'Brandon Miller': 1641706,
  'Mark Williams': 1631109,
  'Zaccharie Risacher': 1642258,
  'Dyson Daniels': 1630700,
  'Reed Sheppard': 1642263,
  'Ron Holland': 1641842,
  'Stephon Castle': 1642264,
  'Harrison Barnes': 203084,
  'Chris Paul': 101108,
  'Mike Conley': 201144,
  'Lonzo Ball': 1628366,
  'Alex Sarr': 1642259,
  "Kel'el Ware": 1642277,
  'Jaime Jaquez Jr.': 1631170,
  'Christian Braun': 1631128,
  'Peyton Watson': 1631212,
  'Quentin Grimes': 1629656,
  'Kelly Oubre Jr.': 1626162,
  'Luke Kennard': 1628379,
  'Buddy Hield': 1627741,
  'Grayson Allen': 1628960,
  'Tyus Jones': 1626145,
  'Marcus Smart': 203935,
  'Grant Williams': 1629684,
  'Isaiah Stewart': 1630191,
  'Onyeka Okongwu': 1630168,
  'Jusuf Nurkic': 203994,
  'Clint Capela': 203991,
  'Bogdan Bogdanovic': 203992,
  'Caris LeVert': 1627747,
  'Kevin Huerter': 1628989,
  'Patrick Williams': 1630172,
  'Matas Buzelis': 1641824,
  'Rob Dillingham': 1642265,
  'Dalton Knecht': 1642261,
  'Keldon Johnson': 1629640,
  'Devin Vassell': 1630170,
  'Tre Jones': 1630200,
  'Cam Whitmore': 1641715
};

const currentPlayersRaw = [
  {
    "name": "Nikola Jokic",
    "team": "DEN",
    "position": "C",
    "overall": 98,
    "offense": 98,
    "defense": 98,
    "shooting": 99,
    "athleticism": 96
  },
  {
    "name": "Shai Gilgeous-Alexander",
    "team": "OKC",
    "position": "PG",
    "overall": 98,
    "offense": 98,
    "defense": 95,
    "shooting": 99,
    "athleticism": 95
  },
  {
    "name": "Luka Doncic",
    "team": "LAL",
    "position": "PG",
    "overall": 97,
    "offense": 99,
    "defense": 96,
    "shooting": 95,
    "athleticism": 95
  },
  {
    "name": "Giannis Antetokounmpo",
    "team": "MIL",
    "position": "PF",
    "overall": 97,
    "offense": 98,
    "defense": 99,
    "shooting": 93,
    "athleticism": 99
  },
  {
    "name": "Jayson Tatum",
    "team": "BOS",
    "position": "SF",
    "overall": 96,
    "offense": 94,
    "defense": 98,
    "shooting": 91,
    "athleticism": 95
  },
  {
    "name": "Anthony Edwards",
    "team": "MIN",
    "position": "SG",
    "overall": 95,
    "offense": 96,
    "defense": 91,
    "shooting": 99,
    "athleticism": 98
  },
  {
    "name": "Joel Embiid",
    "team": "PHI",
    "position": "C",
    "overall": 95,
    "offense": 93,
    "defense": 96,
    "shooting": 90,
    "athleticism": 95
  },
  {
    "name": "Stephen Curry",
    "team": "GSW",
    "position": "PG",
    "overall": 95,
    "offense": 97,
    "defense": 97,
    "shooting": 95,
    "athleticism": 93
  },
  {
    "name": "Kevin Durant",
    "team": "PHX",
    "position": "SF",
    "overall": 94,
    "offense": 96,
    "defense": 94,
    "shooting": 97,
    "athleticism": 94
  },
  {
    "name": "LeBron James",
    "team": "LAL",
    "position": "SF",
    "overall": 94,
    "offense": 92,
    "defense": 93,
    "shooting": 94,
    "athleticism": 93
  },
  {
    "name": "Victor Wembanyama",
    "team": "SAS",
    "position": "C",
    "overall": 94,
    "offense": 96,
    "defense": 93,
    "shooting": 98,
    "athleticism": 92
  },
  {
    "name": "Jalen Brunson",
    "team": "NYK",
    "position": "PG",
    "overall": 93,
    "offense": 97,
    "defense": 92,
    "shooting": 98,
    "athleticism": 96
  },
  {
    "name": "Donovan Mitchell",
    "team": "CLE",
    "position": "SG",
    "overall": 93,
    "offense": 95,
    "defense": 96,
    "shooting": 99,
    "athleticism": 97
  },
  {
    "name": "Anthony Davis",
    "team": "DAL",
    "position": "PF",
    "overall": 93,
    "offense": 93,
    "defense": 95,
    "shooting": 91,
    "athleticism": 94
  },
  {
    "name": "Tyrese Haliburton",
    "team": "IND",
    "position": "PG",
    "overall": 92,
    "offense": 97,
    "defense": 91,
    "shooting": 91,
    "athleticism": 93
  },
  {
    "name": "Devin Booker",
    "team": "PHX",
    "position": "SG",
    "overall": 92,
    "offense": 96,
    "defense": 95,
    "shooting": 95,
    "athleticism": 96
  },
  {
    "name": "Jaylen Brown",
    "team": "BOS",
    "position": "SG",
    "overall": 92,
    "offense": 94,
    "defense": 89,
    "shooting": 91,
    "athleticism": 95
  },
  {
    "name": "Ja Morant",
    "team": "MEM",
    "position": "PG",
    "overall": 91,
    "offense": 92,
    "defense": 92,
    "shooting": 91,
    "athleticism": 95
  },
  {
    "name": "Kawhi Leonard",
    "team": "LAC",
    "position": "SF",
    "overall": 91,
    "offense": 92,
    "defense": 87,
    "shooting": 87,
    "athleticism": 94
  },
  {
    "name": "Damian Lillard",
    "team": "MIL",
    "position": "PG",
    "overall": 91,
    "offense": 93,
    "defense": 92,
    "shooting": 98,
    "athleticism": 95
  },
  {
    "name": "DeAaron Fox",
    "team": "SAS",
    "position": "PG",
    "overall": 90,
    "offense": 94,
    "defense": 93,
    "shooting": 89,
    "athleticism": 88
  },
  {
    "name": "Zion Williamson",
    "team": "NOP",
    "position": "PF",
    "overall": 90,
    "offense": 90,
    "defense": 95,
    "shooting": 86,
    "athleticism": 89
  },
  {
    "name": "Bam Adebayo",
    "team": "MIA",
    "position": "C",
    "overall": 90,
    "offense": 93,
    "defense": 92,
    "shooting": 94,
    "athleticism": 95
  },
  {
    "name": "Paolo Banchero",
    "team": "ORL",
    "position": "PF",
    "overall": 90,
    "offense": 90,
    "defense": 94,
    "shooting": 90,
    "athleticism": 89
  },
  {
    "name": "Cade Cunningham",
    "team": "DET",
    "position": "PG",
    "overall": 90,
    "offense": 93,
    "defense": 91,
    "shooting": 90,
    "athleticism": 88
  },
  {
    "name": "Tyrese Maxey",
    "team": "PHI",
    "position": "PG",
    "overall": 89,
    "offense": 92,
    "defense": 85,
    "shooting": 90,
    "athleticism": 90
  },
  {
    "name": "Karl-Anthony Towns",
    "team": "NYK",
    "position": "C",
    "overall": 89,
    "offense": 88,
    "defense": 90,
    "shooting": 90,
    "athleticism": 93
  },
  {
    "name": "Jaren Jackson Jr.",
    "team": "MEM",
    "position": "PF",
    "overall": 89,
    "offense": 90,
    "defense": 88,
    "shooting": 86,
    "athleticism": 95
  },
  {
    "name": "Lauri Markkanen",
    "team": "UTA",
    "position": "PF",
    "overall": 88,
    "offense": 89,
    "defense": 90,
    "shooting": 85,
    "athleticism": 93
  },
  {
    "name": "Trae Young",
    "team": "ATL",
    "position": "PG",
    "overall": 88,
    "offense": 92,
    "defense": 88,
    "shooting": 92,
    "athleticism": 90
  },
  {
    "name": "Jimmy Butler",
    "team": "GSW",
    "position": "SF",
    "overall": 88,
    "offense": 91,
    "defense": 90,
    "shooting": 86,
    "athleticism": 88
  },
  {
    "name": "Pascal Siakam",
    "team": "IND",
    "position": "PF",
    "overall": 88,
    "offense": 86,
    "defense": 88,
    "shooting": 85,
    "athleticism": 90
  },
  {
    "name": "Domantas Sabonis",
    "team": "SAC",
    "position": "C",
    "overall": 88,
    "offense": 91,
    "defense": 89,
    "shooting": 83,
    "athleticism": 93
  },
  {
    "name": "Chet Holmgren",
    "team": "OKC",
    "position": "C",
    "overall": 88,
    "offense": 90,
    "defense": 88,
    "shooting": 87,
    "athleticism": 90
  },
  {
    "name": "Evan Mobley",
    "team": "CLE",
    "position": "PF",
    "overall": 88,
    "offense": 86,
    "defense": 88,
    "shooting": 89,
    "athleticism": 92
  },
  {
    "name": "Scottie Barnes",
    "team": "TOR",
    "position": "SF",
    "overall": 87,
    "offense": 89,
    "defense": 88,
    "shooting": 84,
    "athleticism": 85
  },
  {
    "name": "Brandon Ingram",
    "team": "TOR",
    "position": "SF",
    "overall": 87,
    "offense": 88,
    "defense": 89,
    "shooting": 88,
    "athleticism": 91
  },
  {
    "name": "Jamal Murray",
    "team": "DEN",
    "position": "PG",
    "overall": 87,
    "offense": 90,
    "defense": 84,
    "shooting": 92,
    "athleticism": 90
  },
  {
    "name": "Mikal Bridges",
    "team": "NYK",
    "position": "SF",
    "overall": 86,
    "offense": 84,
    "defense": 85,
    "shooting": 82,
    "athleticism": 87
  },
  {
    "name": "Darius Garland",
    "team": "CLE",
    "position": "PG",
    "overall": 86,
    "offense": 89,
    "defense": 84,
    "shooting": 85,
    "athleticism": 88
  },
  {
    "name": "Rudy Gobert",
    "team": "MIN",
    "position": "C",
    "overall": 86,
    "offense": 88,
    "defense": 84,
    "shooting": 82,
    "athleticism": 84
  },
  {
    "name": "Franz Wagner",
    "team": "ORL",
    "position": "SF",
    "overall": 86,
    "offense": 88,
    "defense": 84,
    "shooting": 89,
    "athleticism": 85
  },
  {
    "name": "Jalen Williams",
    "team": "OKC",
    "position": "SF",
    "overall": 86,
    "offense": 86,
    "defense": 82,
    "shooting": 82,
    "athleticism": 87
  },
  {
    "name": "Desmond Bane",
    "team": "MEM",
    "position": "SG",
    "overall": 86,
    "offense": 90,
    "defense": 88,
    "shooting": 86,
    "athleticism": 87
  },
  {
    "name": "Alperen Sengun",
    "team": "HOU",
    "position": "C",
    "overall": 86,
    "offense": 86,
    "defense": 89,
    "shooting": 88,
    "athleticism": 85
  },
  {
    "name": "Amen Thompson",
    "team": "HOU",
    "position": "SF",
    "overall": 85,
    "offense": 83,
    "defense": 88,
    "shooting": 87,
    "athleticism": 90
  },
  {
    "name": "Tyler Herro",
    "team": "MIA",
    "position": "SG",
    "overall": 85,
    "offense": 88,
    "defense": 85,
    "shooting": 84,
    "athleticism": 84
  },
  {
    "name": "Jrue Holiday",
    "team": "BOS",
    "position": "PG",
    "overall": 85,
    "offense": 85,
    "defense": 86,
    "shooting": 87,
    "athleticism": 89
  },
  {
    "name": "Kristaps Porzingis",
    "team": "ATL",
    "position": "C",
    "overall": 85,
    "offense": 88,
    "defense": 85,
    "shooting": 88,
    "athleticism": 83
  },
  {
    "name": "Dejounte Murray",
    "team": "NOP",
    "position": "PG",
    "overall": 85,
    "offense": 86,
    "defense": 86,
    "shooting": 85,
    "athleticism": 82
  },
  {
    "name": "Zach LaVine",
    "team": "SAC",
    "position": "SG",
    "overall": 85,
    "offense": 89,
    "defense": 85,
    "shooting": 84,
    "athleticism": 86
  },
  {
    "name": "Julius Randle",
    "team": "MIN",
    "position": "PF",
    "overall": 85,
    "offense": 87,
    "defense": 88,
    "shooting": 82,
    "athleticism": 89
  },
  {
    "name": "OG Anunoby",
    "team": "NYK",
    "position": "SF",
    "overall": 85,
    "offense": 84,
    "defense": 86,
    "shooting": 83,
    "athleticism": 86
  },
  {
    "name": "Jarrett Allen",
    "team": "CLE",
    "position": "C",
    "overall": 85,
    "offense": 84,
    "defense": 89,
    "shooting": 83,
    "athleticism": 86
  },
  {
    "name": "Austin Reaves",
    "team": "LAL",
    "position": "SG",
    "overall": 84,
    "offense": 88,
    "defense": 87,
    "shooting": 87,
    "athleticism": 81
  },
  {
    "name": "Derrick White",
    "team": "BOS",
    "position": "SG",
    "overall": 84,
    "offense": 84,
    "defense": 84,
    "shooting": 89,
    "athleticism": 85
  },
  {
    "name": "Aaron Gordon",
    "team": "DEN",
    "position": "PF",
    "overall": 84,
    "offense": 83,
    "defense": 87,
    "shooting": 86,
    "athleticism": 88
  },
  {
    "name": "Michael Porter Jr.",
    "team": "BKN",
    "position": "SF",
    "overall": 84,
    "offense": 84,
    "defense": 81,
    "shooting": 82,
    "athleticism": 83
  },
  {
    "name": "Myles Turner",
    "team": "MIL",
    "position": "C",
    "overall": 84,
    "offense": 83,
    "defense": 89,
    "shooting": 82,
    "athleticism": 87
  },
  {
    "name": "Fred VanVleet",
    "team": "HOU",
    "position": "PG",
    "overall": 84,
    "offense": 85,
    "defense": 87,
    "shooting": 91,
    "athleticism": 81
  },
  {
    "name": "CJ McCollum",
    "team": "WAS",
    "position": "SG",
    "overall": 84,
    "offense": 87,
    "defense": 85,
    "shooting": 83,
    "athleticism": 82
  },
  {
    "name": "Josh Hart",
    "team": "NYK",
    "position": "SG",
    "overall": 83,
    "offense": 86,
    "defense": 82,
    "shooting": 88,
    "athleticism": 82
  },
  {
    "name": "Brook Lopez",
    "team": "LAC",
    "position": "C",
    "overall": 83,
    "offense": 84,
    "defense": 86,
    "shooting": 79,
    "athleticism": 87
  },
  {
    "name": "Draymond Green",
    "team": "GSW",
    "position": "PF",
    "overall": 83,
    "offense": 84,
    "defense": 87,
    "shooting": 79,
    "athleticism": 84
  },
  {
    "name": "Klay Thompson",
    "team": "DAL",
    "position": "SG",
    "overall": 83,
    "offense": 84,
    "defense": 81,
    "shooting": 81,
    "athleticism": 82
  },
  {
    "name": "Bradley Beal",
    "team": "LAC",
    "position": "SG",
    "overall": 83,
    "offense": 87,
    "defense": 86,
    "shooting": 83,
    "athleticism": 87
  },
  {
    "name": "Tobias Harris",
    "team": "DET",
    "position": "PF",
    "overall": 83,
    "offense": 86,
    "defense": 86,
    "shooting": 80,
    "athleticism": 84
  },
  {
    "name": "Jerami Grant",
    "team": "POR",
    "position": "PF",
    "overall": 83,
    "offense": 81,
    "defense": 81,
    "shooting": 79,
    "athleticism": 84
  },
  {
    "name": "Nikola Vucevic",
    "team": "CHI",
    "position": "C",
    "overall": 83,
    "offense": 84,
    "defense": 84,
    "shooting": 81,
    "athleticism": 81
  },
  {
    "name": "Anfernee Simons",
    "team": "BOS",
    "position": "SG",
    "overall": 82,
    "offense": 84,
    "defense": 81,
    "shooting": 84,
    "athleticism": 82
  },
  {
    "name": "Immanuel Quickley",
    "team": "TOR",
    "position": "PG",
    "overall": 82,
    "offense": 86,
    "defense": 83,
    "shooting": 84,
    "athleticism": 85
  },
  {
    "name": "RJ Barrett",
    "team": "TOR",
    "position": "SF",
    "overall": 82,
    "offense": 81,
    "defense": 78,
    "shooting": 82,
    "athleticism": 87
  },
  {
    "name": "Deandre Ayton",
    "team": "LAL",
    "position": "C",
    "overall": 82,
    "offense": 85,
    "defense": 86,
    "shooting": 85,
    "athleticism": 82
  },
  {
    "name": "Jalen Green",
    "team": "PHX",
    "position": "SG",
    "overall": 82,
    "offense": 86,
    "defense": 80,
    "shooting": 88,
    "athleticism": 79
  },
  {
    "name": "Josh Giddey",
    "team": "CHI",
    "position": "PG",
    "overall": 82,
    "offense": 85,
    "defense": 80,
    "shooting": 89,
    "athleticism": 79
  },
  {
    "name": "Alex Caruso",
    "team": "OKC",
    "position": "SG",
    "overall": 82,
    "offense": 83,
    "defense": 80,
    "shooting": 82,
    "athleticism": 86
  },
  {
    "name": "Norman Powell",
    "team": "MIA",
    "position": "SG",
    "overall": 82,
    "offense": 86,
    "defense": 79,
    "shooting": 88,
    "athleticism": 79
  },
  {
    "name": "Malik Monk",
    "team": "SAC",
    "position": "SG",
    "overall": 82,
    "offense": 84,
    "defense": 85,
    "shooting": 81,
    "athleticism": 79
  },
  {
    "name": "Naz Reid",
    "team": "MIN",
    "position": "C",
    "overall": 82,
    "offense": 81,
    "defense": 83,
    "shooting": 81,
    "athleticism": 80
  },
  {
    "name": "Keegan Murray",
    "team": "SAC",
    "position": "PF",
    "overall": 82,
    "offense": 80,
    "defense": 87,
    "shooting": 85,
    "athleticism": 81
  },
  {
    "name": "Jabari Smith Jr.",
    "team": "HOU",
    "position": "PF",
    "overall": 81,
    "offense": 79,
    "defense": 86,
    "shooting": 81,
    "athleticism": 83
  },
  {
    "name": "Cam Johnson",
    "team": "DEN",
    "position": "SF",
    "overall": 81,
    "offense": 84,
    "defense": 81,
    "shooting": 83,
    "athleticism": 86
  },
  {
    "name": "Herbert Jones",
    "team": "NOP",
    "position": "SF",
    "overall": 81,
    "offense": 83,
    "defense": 80,
    "shooting": 84,
    "athleticism": 83
  },
  {
    "name": "Daniel Gafford",
    "team": "DAL",
    "position": "C",
    "overall": 81,
    "offense": 83,
    "defense": 82,
    "shooting": 83,
    "athleticism": 81
  },
  {
    "name": "Dereck Lively II",
    "team": "DAL",
    "position": "C",
    "overall": 81,
    "offense": 82,
    "defense": 80,
    "shooting": 82,
    "athleticism": 86
  },
  {
    "name": "Walker Kessler",
    "team": "UTA",
    "position": "C",
    "overall": 81,
    "offense": 81,
    "defense": 80,
    "shooting": 79,
    "athleticism": 85
  },
  {
    "name": "Jaden McDaniels",
    "team": "MIN",
    "position": "SF",
    "overall": 81,
    "offense": 79,
    "defense": 80,
    "shooting": 80,
    "athleticism": 80
  },
  {
    "name": "Shaedon Sharpe",
    "team": "POR",
    "position": "SG",
    "overall": 81,
    "offense": 82,
    "defense": 82,
    "shooting": 81,
    "athleticism": 82
  },
  {
    "name": "Scoot Henderson",
    "team": "POR",
    "position": "PG",
    "overall": 80,
    "offense": 81,
    "defense": 83,
    "shooting": 81,
    "athleticism": 78
  },
  {
    "name": "Ausar Thompson",
    "team": "DET",
    "position": "SF",
    "overall": 80,
    "offense": 81,
    "defense": 83,
    "shooting": 77,
    "athleticism": 81
  },
  {
    "name": "Bennedict Mathurin",
    "team": "IND",
    "position": "SG",
    "overall": 80,
    "offense": 81,
    "defense": 82,
    "shooting": 86,
    "athleticism": 83
  },
  {
    "name": "Andrew Nembhard",
    "team": "IND",
    "position": "PG",
    "overall": 80,
    "offense": 82,
    "defense": 82,
    "shooting": 81,
    "athleticism": 82
  },
  {
    "name": "Brandin Podziemski",
    "team": "GSW",
    "position": "SG",
    "overall": 80,
    "offense": 82,
    "defense": 77,
    "shooting": 83,
    "athleticism": 77
  },
  {
    "name": "Jonathan Kuminga",
    "team": "GSW",
    "position": "PF",
    "overall": 80,
    "offense": 80,
    "defense": 85,
    "shooting": 82,
    "athleticism": 79
  },
  {
    "name": "Bilal Coulibaly",
    "team": "WAS",
    "position": "SF",
    "overall": 80,
    "offense": 81,
    "defense": 81,
    "shooting": 83,
    "athleticism": 82
  },
  {
    "name": "Jordan Poole",
    "team": "WAS",
    "position": "SG",
    "overall": 80,
    "offense": 84,
    "defense": 77,
    "shooting": 79,
    "athleticism": 80
  },
  {
    "name": "Kyle Kuzma",
    "team": "MIL",
    "position": "PF",
    "overall": 80,
    "offense": 78,
    "defense": 79,
    "shooting": 79,
    "athleticism": 83
  },
  {
    "name": "Payton Pritchard",
    "team": "BOS",
    "position": "PG",
    "overall": 79,
    "offense": 79,
    "defense": 77,
    "shooting": 81,
    "athleticism": 78
  },
  {
    "name": "Donte DiVincenzo",
    "team": "MIN",
    "position": "SG",
    "overall": 79,
    "offense": 82,
    "defense": 79,
    "shooting": 83,
    "athleticism": 78
  },
  {
    "name": "Isaiah Hartenstein",
    "team": "OKC",
    "position": "C",
    "overall": 79,
    "offense": 81,
    "defense": 84,
    "shooting": 79,
    "athleticism": 78
  },
  {
    "name": "Mitchell Robinson",
    "team": "NYK",
    "position": "C",
    "overall": 79,
    "offense": 79,
    "defense": 77,
    "shooting": 76,
    "athleticism": 83
  },
  {
    "name": "Ivica Zubac",
    "team": "LAC",
    "position": "C",
    "overall": 79,
    "offense": 77,
    "defense": 81,
    "shooting": 74,
    "athleticism": 78
  },
  {
    "name": "Trey Murphy III",
    "team": "NOP",
    "position": "SF",
    "overall": 79,
    "offense": 79,
    "defense": 76,
    "shooting": 83,
    "athleticism": 80
  },
  {
    "name": "Cameron Thomas",
    "team": "BKN",
    "position": "SG",
    "overall": 79,
    "offense": 79,
    "defense": 79,
    "shooting": 78,
    "athleticism": 83
  },
  {
    "name": "Nic Claxton",
    "team": "BKN",
    "position": "C",
    "overall": 79,
    "offense": 77,
    "defense": 82,
    "shooting": 82,
    "athleticism": 83
  },
  {
    "name": "Keyonte George",
    "team": "UTA",
    "position": "PG",
    "overall": 78,
    "offense": 80,
    "defense": 76,
    "shooting": 76,
    "athleticism": 78
  },
  {
    "name": "Collin Sexton",
    "team": "UTA",
    "position": "SG",
    "overall": 78,
    "offense": 78,
    "defense": 76,
    "shooting": 80,
    "athleticism": 75
  },
  {
    "name": "Deni Avdija",
    "team": "POR",
    "position": "SF",
    "overall": 78,
    "offense": 77,
    "defense": 77,
    "shooting": 77,
    "athleticism": 80
  },
  {
    "name": "Miles Bridges",
    "team": "CHA",
    "position": "SF",
    "overall": 78,
    "offense": 80,
    "defense": 77,
    "shooting": 77,
    "athleticism": 83
  },
  {
    "name": "LaMelo Ball",
    "team": "CHA",
    "position": "PG",
    "overall": 86,
    "offense": 90,
    "defense": 84,
    "shooting": 88,
    "athleticism": 88
  },
  {
    "name": "Brandon Miller",
    "team": "CHA",
    "position": "SF",
    "overall": 80,
    "offense": 78,
    "defense": 80,
    "shooting": 75,
    "athleticism": 78
  },
  {
    "name": "Mark Williams",
    "team": "CHA",
    "position": "C",
    "overall": 78,
    "offense": 76,
    "defense": 79,
    "shooting": 81,
    "athleticism": 83
  },
  {
    "name": "Zaccharie Risacher",
    "team": "ATL",
    "position": "SF",
    "overall": 78,
    "offense": 77,
    "defense": 81,
    "shooting": 74,
    "athleticism": 82
  },
  {
    "name": "Dyson Daniels",
    "team": "ATL",
    "position": "SG",
    "overall": 78,
    "offense": 83,
    "defense": 81,
    "shooting": 84,
    "athleticism": 81
  },
  {
    "name": "Reed Sheppard",
    "team": "HOU",
    "position": "PG",
    "overall": 77,
    "offense": 81,
    "defense": 77,
    "shooting": 78,
    "athleticism": 77
  },
  {
    "name": "Ron Holland",
    "team": "DET",
    "position": "SF",
    "overall": 77,
    "offense": 77,
    "defense": 76,
    "shooting": 74,
    "athleticism": 81
  },
  {
    "name": "Stephon Castle",
    "team": "SAS",
    "position": "SG",
    "overall": 78,
    "offense": 80,
    "defense": 74,
    "shooting": 78,
    "athleticism": 75
  },
  {
    "name": "Harrison Barnes",
    "team": "SAS",
    "position": "SF",
    "overall": 78,
    "offense": 76,
    "defense": 78,
    "shooting": 79,
    "athleticism": 78
  },
  {
    "name": "Chris Paul",
    "team": "LAC",
    "position": "PG",
    "overall": 78,
    "offense": 78,
    "defense": 75,
    "shooting": 82,
    "athleticism": 79
  },
  {
    "name": "Mike Conley",
    "team": "MIN",
    "position": "PG",
    "overall": 78,
    "offense": 82,
    "defense": 77,
    "shooting": 80,
    "athleticism": 75
  },
  {
    "name": "Lonzo Ball",
    "team": "CLE",
    "position": "PG",
    "overall": 77,
    "offense": 80,
    "defense": 75,
    "shooting": 77,
    "athleticism": 78
  },
  {
    "name": "Alex Sarr",
    "team": "WAS",
    "position": "C",
    "overall": 77,
    "offense": 78,
    "defense": 75,
    "shooting": 76,
    "athleticism": 80
  },
  {
    "name": "Kel'el Ware",
    "team": "MIA",
    "position": "C",
    "overall": 77,
    "offense": 77,
    "defense": 80,
    "shooting": 75,
    "athleticism": 75
  },
  {
    "name": "Jaime Jaquez Jr.",
    "team": "MIA",
    "position": "SF",
    "overall": 78,
    "offense": 78,
    "defense": 77,
    "shooting": 78,
    "athleticism": 78
  },
  {
    "name": "Christian Braun",
    "team": "DEN",
    "position": "SG",
    "overall": 78,
    "offense": 78,
    "defense": 79,
    "shooting": 82,
    "athleticism": 76
  },
  {
    "name": "Peyton Watson",
    "team": "DEN",
    "position": "SF",
    "overall": 77,
    "offense": 78,
    "defense": 77,
    "shooting": 80,
    "athleticism": 78
  },
  {
    "name": "Quentin Grimes",
    "team": "PHI",
    "position": "SG",
    "overall": 78,
    "offense": 79,
    "defense": 74,
    "shooting": 77,
    "athleticism": 79
  },
  {
    "name": "Kelly Oubre Jr.",
    "team": "PHI",
    "position": "SF",
    "overall": 78,
    "offense": 76,
    "defense": 76,
    "shooting": 79,
    "athleticism": 76
  },
  {
    "name": "Luke Kennard",
    "team": "ATL",
    "position": "SG",
    "overall": 77,
    "offense": 80,
    "defense": 73,
    "shooting": 79,
    "athleticism": 78
  },
  {
    "name": "Buddy Hield",
    "team": "GSW",
    "position": "SG",
    "overall": 77,
    "offense": 82,
    "defense": 76,
    "shooting": 76,
    "athleticism": 76
  },
  {
    "name": "Grayson Allen",
    "team": "PHX",
    "position": "SG",
    "overall": 77,
    "offense": 82,
    "defense": 79,
    "shooting": 80,
    "athleticism": 81
  },
  {
    "name": "Tyus Jones",
    "team": "ORL",
    "position": "PG",
    "overall": 77,
    "offense": 78,
    "defense": 77,
    "shooting": 84,
    "athleticism": 76
  },
  {
    "name": "Marcus Smart",
    "team": "LAL",
    "position": "PG",
    "overall": 77,
    "offense": 77,
    "defense": 79,
    "shooting": 83,
    "athleticism": 76
  },
  {
    "name": "Grant Williams",
    "team": "CHA",
    "position": "PF",
    "overall": 77,
    "offense": 79,
    "defense": 75,
    "shooting": 81,
    "athleticism": 79
  },
  {
    "name": "Isaiah Stewart",
    "team": "DET",
    "position": "C",
    "overall": 77,
    "offense": 75,
    "defense": 75,
    "shooting": 72,
    "athleticism": 77
  },
  {
    "name": "Onyeka Okongwu",
    "team": "ATL",
    "position": "C",
    "overall": 78,
    "offense": 81,
    "defense": 81,
    "shooting": 74,
    "athleticism": 82
  },
  {
    "name": "Jusuf Nurkic",
    "team": "UTA",
    "position": "C",
    "overall": 78,
    "offense": 79,
    "defense": 76,
    "shooting": 73,
    "athleticism": 79
  },
  {
    "name": "Clint Capela",
    "team": "HOU",
    "position": "C",
    "overall": 78,
    "offense": 79,
    "defense": 80,
    "shooting": 73,
    "athleticism": 83
  },
  {
    "name": "Bogdan Bogdanovic",
    "team": "LAC",
    "position": "SG",
    "overall": 78,
    "offense": 78,
    "defense": 75,
    "shooting": 84,
    "athleticism": 76
  },
  {
    "name": "Caris LeVert",
    "team": "DET",
    "position": "SG",
    "overall": 77,
    "offense": 82,
    "defense": 80,
    "shooting": 79,
    "athleticism": 75
  },
  {
    "name": "Kevin Huerter",
    "team": "CHI",
    "position": "SG",
    "overall": 77,
    "offense": 79,
    "defense": 76,
    "shooting": 78,
    "athleticism": 77
  },
  {
    "name": "Patrick Williams",
    "team": "CHI",
    "position": "PF",
    "overall": 76,
    "offense": 79,
    "defense": 81,
    "shooting": 78,
    "athleticism": 81
  },
  {
    "name": "Matas Buzelis",
    "team": "CHI",
    "position": "SF",
    "overall": 76,
    "offense": 74,
    "defense": 79,
    "shooting": 75,
    "athleticism": 74
  },
  {
    "name": "Rob Dillingham",
    "team": "MIN",
    "position": "PG",
    "overall": 76,
    "offense": 80,
    "defense": 75,
    "shooting": 75,
    "athleticism": 75
  },
  {
    "name": "Dalton Knecht",
    "team": "LAL",
    "position": "SF",
    "overall": 76,
    "offense": 76,
    "defense": 76,
    "shooting": 75,
    "athleticism": 76
  },
  {
    "name": "Keldon Johnson",
    "team": "SAS",
    "position": "SF",
    "overall": 77,
    "offense": 75,
    "defense": 80,
    "shooting": 72,
    "athleticism": 82
  },
  {
    "name": "Devin Vassell",
    "team": "SAS",
    "position": "SG",
    "overall": 82,
    "offense": 84,
    "defense": 79,
    "shooting": 83,
    "athleticism": 86
  },
  {
    "name": "Tre Jones",
    "team": "CHI",
    "position": "PG",
    "overall": 76,
    "offense": 78,
    "defense": 76,
    "shooting": 81,
    "athleticism": 80
  },
  {
    "name": "Cam Whitmore",
    "team": "HOU",
    "position": "SF",
    "overall": 77,
    "offense": 78,
    "defense": 74,
    "shooting": 80,
    "athleticism": 78
  }
] satisfies ReadonlyArray<Omit<NBAPlayer, 'id' | 'image'>>;

export const nbaPlayers: NBAPlayer[] = currentPlayersRaw.map((player, index) => {
  const nbaId = currentPlayerNbaIds[player.name];

  return {
    ...player,
    id: index + 1,
    nbaId,
    image: nbaId ? nbaHeadshot(nbaId) : avatar(player.name, index),
  };
});
