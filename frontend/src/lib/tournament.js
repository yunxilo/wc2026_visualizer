export const GROUP_KEYS = 'ABCDEFGHIJKL'.split('');
export const GROUP_MATCH_PAIRS = [
  [0, 1],
  [2, 3],
  [0, 2],
  [1, 3],
  [0, 3],
  [1, 2],
];
export const ROUND_LABELS = [
  { key: 'r32', label: 'Round of 32' },
  { key: 'r16', label: 'Round of 16' },
  { key: 'qf', label: 'Quarterfinals' },
  { key: 'sf', label: 'Semifinals' },
  { key: 'bronze', label: 'Bronze Final' },
  { key: 'final', label: 'Final' },
];
export const SEED_PAIRINGS = Array.from({ length: 16 }, (_, index) => [
  index,
  31 - index,
]);
export const TEAM_STRENGTH = {
  FRA: 96,
  ESP: 95,
  ARG: 94,
  ENG: 93,
  POR: 92,
  BRA: 91,
  NED: 90,
  MAR: 89,
  BEL: 88,
  GER: 87,
  CRO: 86,
  COL: 85,
  SEN: 84,
  MEX: 83,
  USA: 82,
  URU: 81,
  JPN: 80,
  SUI: 79,
  IRN: 78,
  TUR: 77,
  ECU: 76,
  AUT: 75,
  KOR: 74,
  AUS: 73,
  ALG: 72,
  EGY: 71,
  CAN: 70,
  NOR: 69,
  PAN: 68,
  CIV: 67,
  SWE: 66,
  PAR: 65,
  CZE: 64,
  SCO: 63,
  TUN: 62,
  COD: 61,
  UZB: 60,
  QAT: 59,
  IRQ: 58,
  RSA: 57,
  KSA: 56,
  JOR: 55,
  BIH: 54,
  CPV: 53,
  GHA: 52,
  CUW: 51,
  HAI: 50,
  NZL: 49,
};

export const MOCK_TEAMS = [
  ['A', 'MEX', 'Mexico', 'https://flagcdn.com/w40/mx.png'],
  ['A', 'RSA', 'South Africa', 'https://flagcdn.com/w40/za.png'],
  ['A', 'KOR', 'South Korea', 'https://flagcdn.com/w40/kr.png'],
  ['A', 'CZE', 'Czechia', 'https://flagcdn.com/w40/cz.png'],
  ['B', 'CAN', 'Canada', 'https://flagcdn.com/w40/ca.png'],
  ['B', 'BIH', 'Bosnia and Herzegovina', 'https://flagcdn.com/w40/ba.png'],
  ['B', 'QAT', 'Qatar', 'https://flagcdn.com/w40/qa.png'],
  ['B', 'SUI', 'Switzerland', 'https://flagcdn.com/w40/ch.png'],
  ['C', 'BRA', 'Brazil', 'https://flagcdn.com/w40/br.png'],
  ['C', 'MAR', 'Morocco', 'https://flagcdn.com/w40/ma.png'],
  ['C', 'HAI', 'Haiti', 'https://flagcdn.com/w40/ht.png'],
  ['C', 'SCO', 'Scotland', 'https://flagcdn.com/w40/gb-sct.png'],
  ['D', 'USA', 'United States', 'https://flagcdn.com/w40/us.png'],
  ['D', 'PAR', 'Paraguay', 'https://flagcdn.com/w40/py.png'],
  ['D', 'AUS', 'Australia', 'https://flagcdn.com/w40/au.png'],
  ['D', 'TUR', 'Turkey', 'https://flagcdn.com/w40/tr.png'],
  ['E', 'GER', 'Germany', 'https://flagcdn.com/w40/de.png'],
  ['E', 'CUW', 'Curacao', 'https://flagcdn.com/w40/cw.png'],
  ['E', 'CIV', 'Ivory Coast', 'https://flagcdn.com/w40/ci.png'],
  ['E', 'ECU', 'Ecuador', 'https://flagcdn.com/w40/ec.png'],
  ['F', 'NED', 'Netherlands', 'https://flagcdn.com/w40/nl.png'],
  ['F', 'JPN', 'Japan', 'https://flagcdn.com/w40/jp.png'],
  ['F', 'TUN', 'Tunisia', 'https://flagcdn.com/w40/tn.png'],
  ['F', 'SWE', 'Sweden', 'https://flagcdn.com/w40/se.png'],
  ['G', 'BEL', 'Belgium', 'https://flagcdn.com/w40/be.png'],
  ['G', 'EGY', 'Egypt', 'https://flagcdn.com/w40/eg.png'],
  ['G', 'IRN', 'Iran', 'https://flagcdn.com/w40/ir.png'],
  ['G', 'NZL', 'New Zealand', 'https://flagcdn.com/w40/nz.png'],
  ['H', 'ESP', 'Spain', 'https://flagcdn.com/w40/es.png'],
  ['H', 'CPV', 'Cabo Verde', 'https://flagcdn.com/w40/cv.png'],
  ['H', 'KSA', 'Saudi Arabia', 'https://flagcdn.com/w40/sa.png'],
  ['H', 'URU', 'Uruguay', 'https://flagcdn.com/w40/uy.png'],
  ['I', 'FRA', 'France', 'https://flagcdn.com/w40/fr.png'],
  ['I', 'SEN', 'Senegal', 'https://flagcdn.com/w40/sn.png'],
  ['I', 'IRQ', 'Iraq', 'https://flagcdn.com/w40/iq.png'],
  ['I', 'NOR', 'Norway', 'https://flagcdn.com/w40/no.png'],
  ['J', 'ARG', 'Argentina', 'https://flagcdn.com/w40/ar.png'],
  ['J', 'ALG', 'Algeria', 'https://flagcdn.com/w40/dz.png'],
  ['J', 'AUT', 'Austria', 'https://flagcdn.com/w40/at.png'],
  ['J', 'JOR', 'Jordan', 'https://flagcdn.com/w40/jo.png'],
  ['K', 'POR', 'Portugal', 'https://flagcdn.com/w40/pt.png'],
  ['K', 'COD', 'Congo DR', 'https://flagcdn.com/w40/cd.png'],
  ['K', 'UZB', 'Uzbekistan', 'https://flagcdn.com/w40/uz.png'],
  ['K', 'COL', 'Colombia', 'https://flagcdn.com/w40/co.png'],
  ['L', 'ENG', 'England', 'https://flagcdn.com/w40/gb-eng.png'],
  ['L', 'CRO', 'Croatia', 'https://flagcdn.com/w40/hr.png'],
  ['L', 'GHA', 'Ghana', 'https://flagcdn.com/w40/gh.png'],
  ['L', 'PAN', 'Panama', 'https://flagcdn.com/w40/pa.png'],
];

export const MOCK_GROUP_FIXTURES = [
  ['A', 'MEX', 'RSA', '2026-06-11T19:00:00.000Z', 'Estadio Azteca (Mexico City)'],
  ['A', 'KOR', 'CZE', '2026-06-12T02:00:00.000Z', 'Estadio Akron (Guadalajara)'],
  ['A', 'CZE', 'RSA', '2026-06-18T16:00:00.000Z', 'Mercedes-Benz Stadium (Atlanta)'],
  ['A', 'MEX', 'KOR', '2026-06-19T01:00:00.000Z', 'Estadio Akron (Guadalajara)'],
  ['A', 'CZE', 'MEX', '2026-06-25T01:00:00.000Z', 'Estadio Azteca (Mexico City)'],
  ['A', 'RSA', 'KOR', '2026-06-25T01:00:00.000Z', 'Estadio BBVA (Monterrey)'],
  ['B', 'CAN', 'BIH', '2026-06-12T19:00:00.000Z', 'BMO Field (Toronto)'],
  ['B', 'QAT', 'SUI', '2026-06-13T19:00:00.000Z', "Levi's Stadium (San Francisco Bay Area)"],
  ['B', 'SUI', 'BIH', '2026-06-18T19:00:00.000Z', 'SoFi Stadium (Los Angeles)'],
  ['B', 'CAN', 'QAT', '2026-06-18T22:00:00.000Z', 'BC Place (Vancouver)'],
  ['B', 'SUI', 'CAN', '2026-06-24T19:00:00.000Z', 'BC Place (Vancouver)'],
  ['B', 'BIH', 'QAT', '2026-06-24T19:00:00.000Z', 'Lumen Field (Seattle)'],
  ['C', 'BRA', 'MAR', '2026-06-13T22:00:00.000Z', 'MetLife Stadium (New York/New Jersey)'],
  ['C', 'HAI', 'SCO', '2026-06-14T01:00:00.000Z', 'Gillette Stadium (Boston)'],
  ['C', 'SCO', 'MAR', '2026-06-19T22:00:00.000Z', 'Lincoln Financial Field (Philadelphia)'],
  ['C', 'BRA', 'HAI', '2026-06-20T01:00:00.000Z', 'Gillette Stadium (Boston)'],
  ['C', 'SCO', 'BRA', '2026-06-24T22:00:00.000Z', 'Hard Rock Stadium (Miami)'],
  ['C', 'MAR', 'HAI', '2026-06-24T22:00:00.000Z', 'Mercedes-Benz Stadium (Atlanta)'],
  ['D', 'USA', 'PAR', '2026-06-13T01:00:00.000Z', 'SoFi Stadium (Los Angeles)'],
  ['D', 'AUS', 'TUR', '2026-06-13T04:00:00.000Z', 'BC Place (Vancouver)'],
  ['D', 'TUR', 'PAR', '2026-06-20T04:00:00.000Z', "Levi's Stadium (San Francisco Bay Area)"],
  ['D', 'USA', 'AUS', '2026-06-19T19:00:00.000Z', 'Lumen Field (Seattle)'],
  ['D', 'TUR', 'USA', '2026-06-26T02:00:00.000Z', 'SoFi Stadium (Los Angeles)'],
  ['D', 'PAR', 'AUS', '2026-06-26T02:00:00.000Z', "Levi's Stadium (San Francisco Bay Area)"],
  ['E', 'GER', 'CUW', '2026-06-14T17:00:00.000Z', 'NRG Stadium (Houston)'],
  ['E', 'CIV', 'ECU', '2026-06-14T23:00:00.000Z', 'Lincoln Financial Field (Philadelphia)'],
  ['E', 'GER', 'CIV', '2026-06-20T20:00:00.000Z', 'BMO Field (Toronto)'],
  ['E', 'ECU', 'CUW', '2026-06-21T00:00:00.000Z', 'Arrowhead Stadium (Kansas City)'],
  ['E', 'ECU', 'GER', '2026-06-25T20:00:00.000Z', 'MetLife Stadium (New York/New Jersey)'],
  ['E', 'CUW', 'CIV', '2026-06-25T20:00:00.000Z', 'Lincoln Financial Field (Philadelphia)'],
  ['F', 'NED', 'JPN', '2026-06-14T20:00:00.000Z', 'AT&T Stadium (Dallas)'],
  ['F', 'SWE', 'TUN', '2026-06-15T02:00:00.000Z', 'Estadio BBVA (Monterrey)'],
  ['F', 'TUN', 'JPN', '2026-06-20T17:00:00.000Z', 'Estadio BBVA (Monterrey)'],
  ['F', 'NED', 'SWE', '2026-06-20T04:00:00.000Z', 'NRG Stadium (Houston)'],
  ['F', 'TUN', 'NED', '2026-06-25T23:00:00.000Z', 'AT&T Stadium (Dallas)'],
  ['F', 'JPN', 'SWE', '2026-06-25T23:00:00.000Z', 'Arrowhead Stadium (Kansas City)'],
  ['G', 'BEL', 'EGY', '2026-06-15T19:00:00.000Z', 'SoFi Stadium (Los Angeles)'],
  ['G', 'IRN', 'NZL', '2026-06-16T01:00:00.000Z', 'Lumen Field (Seattle)'],
  ['G', 'BEL', 'IRN', '2026-06-21T19:00:00.000Z', 'SoFi Stadium (Los Angeles)'],
  ['G', 'NZL', 'EGY', '2026-06-22T01:00:00.000Z', 'BC Place (Vancouver)'],
  ['G', 'NZL', 'BEL', '2026-06-27T00:00:00.000Z', 'Lumen Field (Seattle)'],
  ['G', 'EGY', 'IRN', '2026-06-27T00:00:00.000Z', 'BC Place (Vancouver)'],
  ['H', 'ESP', 'CPV', '2026-06-15T16:00:00.000Z', 'Mercedes-Benz Stadium (Atlanta)'],
  ['H', 'KSA', 'URU', '2026-06-15T22:00:00.000Z', 'Hard Rock Stadium (Miami)'],
  ['H', 'ESP', 'KSA', '2026-06-21T16:00:00.000Z', 'Mercedes-Benz Stadium (Atlanta)'],
  ['H', 'URU', 'CPV', '2026-06-21T22:00:00.000Z', 'Hard Rock Stadium (Miami)'],
  ['H', 'URU', 'ESP', '2026-06-27T00:00:00.000Z', 'NRG Stadium (Houston)'],
  ['H', 'CPV', 'KSA', '2026-06-27T00:00:00.000Z', 'Estadio Akron (Guadalajara)'],
  ['I', 'FRA', 'SEN', '2026-06-16T19:00:00.000Z', 'MetLife Stadium (New York/New Jersey)'],
  ['I', 'IRQ', 'NOR', '2026-06-16T22:00:00.000Z', 'Gillette Stadium (Boston)'],
  ['I', 'FRA', 'IRQ', '2026-06-22T21:00:00.000Z', 'Lincoln Financial Field (Philadelphia)'],
  ['I', 'NOR', 'SEN', '2026-06-23T00:00:00.000Z', 'MetLife Stadium (New York/New Jersey)'],
  ['I', 'NOR', 'FRA', '2026-06-26T19:00:00.000Z', 'Gillette Stadium (Boston)'],
  ['I', 'SEN', 'IRQ', '2026-06-26T19:00:00.000Z', 'BMO Field (Toronto)'],
  ['J', 'AUT', 'JOR', '2026-06-17T04:00:00.000Z', "Levi's Stadium (San Francisco Bay Area)"],
  ['J', 'ARG', 'ALG', '2026-06-17T01:00:00.000Z', 'Arrowhead Stadium (Kansas City)'],
  ['J', 'ARG', 'AUT', '2026-06-22T17:00:00.000Z', 'AT&T Stadium (Dallas)'],
  ['J', 'JOR', 'ALG', '2026-06-23T03:00:00.000Z', "Levi's Stadium (San Francisco Bay Area)"],
  ['J', 'JOR', 'ARG', '2026-06-28T02:00:00.000Z', 'Arrowhead Stadium (Kansas City)'],
  ['J', 'ALG', 'AUT', '2026-06-28T02:00:00.000Z', 'AT&T Stadium (Dallas)'],
  ['K', 'POR', 'COD', '2026-06-17T17:00:00.000Z', 'NRG Stadium (Houston)'],
  ['K', 'UZB', 'COL', '2026-06-18T02:00:00.000Z', 'Estadio Azteca (Mexico City)'],
  ['K', 'POR', 'UZB', '2026-06-23T17:00:00.000Z', 'NRG Stadium (Houston)'],
  ['K', 'COL', 'COD', '2026-06-24T02:00:00.000Z', 'Estadio Akron (Guadalajara)'],
  ['K', 'COL', 'POR', '2026-06-27T23:30:00.000Z', 'Hard Rock Stadium (Miami)'],
  ['K', 'COD', 'UZB', '2026-06-27T23:30:00.000Z', 'Mercedes-Benz Stadium (Atlanta)'],
  ['L', 'ENG', 'CRO', '2026-06-17T20:00:00.000Z', 'AT&T Stadium (Dallas)'],
  ['L', 'GHA', 'PAN', '2026-06-17T23:00:00.000Z', 'BMO Field (Toronto)'],
  ['L', 'ENG', 'GHA', '2026-06-23T20:00:00.000Z', 'Gillette Stadium (Boston)'],
  ['L', 'PAN', 'CRO', '2026-06-23T23:00:00.000Z', 'BMO Field (Toronto)'],
  ['L', 'PAN', 'ENG', '2026-06-27T21:00:00.000Z', 'MetLife Stadium (New York/New Jersey)'],
  ['L', 'CRO', 'GHA', '2026-06-27T21:00:00.000Z', 'Lincoln Financial Field (Philadelphia)'],
];

export function cleanScoreValue(value) {
  if (value === '') return '';
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return '';
  return Math.max(0, Math.trunc(parsed)).toString();
}

export function scoreNumber(value) {
  if (value === '' || value === null || value === undefined) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, Math.trunc(parsed)) : null;
}

export function teamStrength(team) {
  if (!team) return 0;
  return TEAM_STRENGTH[team.code] ?? 55;
}

function matchSeed(home, away, salt = 0) {
  const text = `${home?.code || 'TBD'}-${away?.code || 'TBD'}-${salt}`;
  return Array.from(text).reduce(
    (total, char, index) => total + char.charCodeAt(0) * (index + 3),
    0,
  );
}

export function projectScore(home, away, salt = 0, knockout = false) {
  const homeRating = teamStrength(home);
  const awayRating = teamStrength(away);
  const diff = homeRating - awayRating;
  const seed = matchSeed(home, away, salt);
  const homeBase = 1 + (seed % 2);
  const awayBase = 1 + ((seed >> 2) % 2);
  let homeGoals = Math.max(0, homeBase + Math.floor(Math.max(diff, 0) / 17));
  let awayGoals = Math.max(0, awayBase + Math.floor(Math.max(-diff, 0) / 17));

  if (Math.abs(diff) <= 5 && seed % 5 === 0) {
    homeGoals = 1;
    awayGoals = 1;
  }

  if (knockout && homeGoals === awayGoals) {
    if (diff >= 0) homeGoals += 1;
    else awayGoals += 1;
  }

  return {
    home: String(Math.min(homeGoals, 5)),
    away: String(Math.min(awayGoals, 5)),
  };
}

export function generateSmartGroupPrediction(groups) {
  return Object.fromEntries(
    GROUP_KEYS.map((letter) => {
      const group = groups[letter];
      return [
        letter,
        {
          ...group,
          scores: group.matches.map((match, index) =>
            projectScore(match.homeTeam, match.awayTeam, index, false),
          ),
          manualOrder: [],
        },
      ];
    }),
  );
}

export function createFallbackGroups() {
  const teams = MOCK_TEAMS.map(([group, code, name, flagUrl], index) => ({
    id: code,
    api_id: `mock-${code.toLowerCase()}`,
    name,
    code,
    flag_url: flagUrl,
    group_letter: group,
  }));
  const teamsByCode = Object.fromEntries(teams.map((team) => [team.code, team]));

  return Object.fromEntries(
    GROUP_KEYS.map((letter) => {
      const groupTeams = teams.filter((team) => team.group_letter === letter);
      const groupFixtures = MOCK_GROUP_FIXTURES.filter(([group]) => group === letter);
      return [
        letter,
        {
          letter,
          teams: groupTeams,
          matches: groupFixtures.map(([, homeCode, awayCode, kickoffTime, venue], index) => ({
            id: `${letter}-${index + 1}`,
            homeTeam: teamsByCode[homeCode],
            awayTeam: teamsByCode[awayCode],
            venue,
            kickoff_time: kickoffTime,
          })),
          scores: groupFixtures.map(() => ({ home: '', away: '' })),
          manualOrder: [],
        },
      ];
    }),
  );
}

export function normalizeGroups(payload) {
  if (!payload?.groups?.length) return createFallbackGroups();

  return Object.fromEntries(
    payload.groups.map((group) => [
      group.letter,
      {
        letter: group.letter,
        teams: group.teams,
        matches: group.matches.map((match) => ({
          id: match.id,
          api_id: match.api_id,
          homeTeam: match.home_team,
          awayTeam: match.away_team,
          venue: match.venue,
          kickoff_time: match.kickoff_time,
        })),
        scores: group.matches.map((match) => ({
          home: match.home_score ?? '',
          away: match.away_score ?? '',
        })),
        manualOrder: [],
      },
    ]),
  );
}

export function computeGroupTable(group) {
  const stats = Object.fromEntries(
    group.teams.map((team) => [
      String(team.id),
      {
        team,
        P: 0,
        W: 0,
        D: 0,
        L: 0,
        GF: 0,
        GA: 0,
        GD: 0,
        Pts: 0,
      },
    ]),
  );

  group.matches.forEach((match, index) => {
    const homeGoals = scoreNumber(group.scores[index]?.home);
    const awayGoals = scoreNumber(group.scores[index]?.away);
    if (homeGoals === null || awayGoals === null) return;

    const home = stats[String(match.homeTeam.id)];
    const away = stats[String(match.awayTeam.id)];
    home.P += 1;
    away.P += 1;
    home.GF += homeGoals;
    home.GA += awayGoals;
    away.GF += awayGoals;
    away.GA += homeGoals;

    if (homeGoals > awayGoals) {
      home.W += 1;
      away.L += 1;
      home.Pts += 3;
    } else if (homeGoals < awayGoals) {
      away.W += 1;
      home.L += 1;
      away.Pts += 3;
    } else {
      home.D += 1;
      away.D += 1;
      home.Pts += 1;
      away.Pts += 1;
    }
  });

  const rows = Object.values(stats)
    .map((row) => ({ ...row, GD: row.GF - row.GA }))
    .sort(
      (a, b) =>
        b.Pts - a.Pts ||
        b.GD - a.GD ||
        b.GF - a.GF ||
        a.team.name.localeCompare(b.team.name),
    );

  if (!group.manualOrder.length) return rows;
  const manualIndex = Object.fromEntries(
    group.manualOrder.map((id, index) => [String(id), index]),
  );
  return [...rows].sort(
    (a, b) =>
      (manualIndex[String(a.team.id)] ?? 99) -
      (manualIndex[String(b.team.id)] ?? 99),
  );
}

export function rankThirdPlace(tables) {
  return GROUP_KEYS.map((letter) => ({
    group: letter,
    rank: 3,
    ...tables[letter][2],
  })).sort(
    (a, b) =>
      b.Pts - a.Pts ||
      b.GD - a.GD ||
      b.GF - a.GF ||
      a.team.name.localeCompare(b.team.name),
  );
}

export function buildQualified(tables, thirds) {
  const qualified = [];
  GROUP_KEYS.forEach((letter) => {
    qualified.push({ group: letter, rank: 1, ...tables[letter][0] });
    qualified.push({ group: letter, rank: 2, ...tables[letter][1] });
  });
  return [...qualified, ...thirds.slice(0, 8)];
}

export function reorderBefore(list, sourceId, targetId) {
  if (!sourceId || !targetId || String(sourceId) === String(targetId)) return list;
  const next = list.filter((id) => String(id) !== String(sourceId));
  const targetIndex = next.findIndex((id) => String(id) === String(targetId));
  if (targetIndex < 0) return list;
  next.splice(targetIndex, 0, sourceId);
  return next;
}

export function createSeedOrder(qualified) {
  return Array.from({ length: 32 }, (_, index) => qualified[index]?.team || null);
}

export function swapSeeds(seedOrder, fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return seedOrder;
  const next = [...seedOrder];
  [next[fromIndex], next[toIndex]] = [next[toIndex], next[fromIndex]];
  return next;
}

export function resolveMatchOutcome(match, score = {}) {
  const [home, away] = match;
  const homeGoals = scoreNumber(score.home);
  const awayGoals = scoreNumber(score.away);
  if (!home || !away || homeGoals === null || awayGoals === null) {
    return { winner: null, loser: null, needsPenalty: false };
  }

  if (homeGoals > awayGoals) return { winner: home, loser: away, needsPenalty: false };
  if (awayGoals > homeGoals) return { winner: away, loser: home, needsPenalty: false };

  const homePens = scoreNumber(score.homePens);
  const awayPens = scoreNumber(score.awayPens);
  if (homePens !== null && awayPens !== null && homePens !== awayPens) {
    return homePens > awayPens
      ? { winner: home, loser: away, needsPenalty: false }
      : { winner: away, loser: home, needsPenalty: false };
  }

  if (score.penaltyWinnerId) {
    const winner = String(score.penaltyWinnerId) === String(home.id) ? home : away;
    const loser = String(winner.id) === String(home.id) ? away : home;
    return { winner, loser, needsPenalty: false };
  }

  return { winner: null, loser: null, needsPenalty: true };
}

function pairWinners(outcomes) {
  return Array.from({ length: outcomes.length / 2 }, (_, index) => [
    outcomes[index * 2]?.winner || null,
    outcomes[index * 2 + 1]?.winner || null,
  ]);
}

export function buildBracket(seedOrder, scores) {
  const r32 = SEED_PAIRINGS.map(([homeSeed, awaySeed]) => [
    seedOrder[homeSeed] || null,
    seedOrder[awaySeed] || null,
  ]);
  const r32Outcomes = r32.map((match, index) =>
    resolveMatchOutcome(match, scores[`r32-${index}`]),
  );
  const r16 = pairWinners(r32Outcomes);
  const r16Outcomes = r16.map((match, index) =>
    resolveMatchOutcome(match, scores[`r16-${index}`]),
  );
  const qf = pairWinners(r16Outcomes);
  const qfOutcomes = qf.map((match, index) =>
    resolveMatchOutcome(match, scores[`qf-${index}`]),
  );
  const sf = pairWinners(qfOutcomes);
  const sfOutcomes = sf.map((match, index) =>
    resolveMatchOutcome(match, scores[`sf-${index}`]),
  );
  const bronze = [[sfOutcomes[0]?.loser || null, sfOutcomes[1]?.loser || null]];
  const final = [[sfOutcomes[0]?.winner || null, sfOutcomes[1]?.winner || null]];

  return [
    { key: 'r32', label: 'Round of 32', matches: r32 },
    { key: 'r16', label: 'Round of 16', matches: r16 },
    { key: 'qf', label: 'Quarterfinals', matches: qf },
    { key: 'sf', label: 'Semifinals', matches: sf },
    { key: 'bronze', label: 'Bronze Final', matches: bronze },
    { key: 'final', label: 'Final', matches: final },
  ];
}

export function generateSmartBracketPrediction(seedOrder) {
  let scores = {};
  const roundKeys = ['r32', 'r16', 'qf', 'sf', 'bronze', 'final'];

  roundKeys.forEach((roundKey) => {
    const columns = buildBracket(seedOrder, scores);
    const column = columns.find((item) => item.key === roundKey);
    column.matches.forEach((match, index) => {
      if (!match[0] || !match[1]) return;
      scores = {
        ...scores,
        [`${roundKey}-${index}`]: projectScore(
          match[0],
          match[1],
          roundKeys.indexOf(roundKey) * 20 + index,
          true,
        ),
      };
    });
  });

  return scores;
}

export function predictionSummary(columns, scores) {
  const semifinals = columns.find((column) => column.key === 'sf')?.matches || [];
  const bronze = columns.find((column) => column.key === 'bronze')?.matches?.[0] || [];
  const final = columns.find((column) => column.key === 'final')?.matches?.[0] || [];
  const bronzeOutcome = resolveMatchOutcome(bronze, scores['bronze-0']);
  const finalOutcome = resolveMatchOutcome(final, scores['final-0']);
  return {
    champion: finalOutcome.winner,
    thirdPlace: bronzeOutcome.winner,
    bronze,
    final,
    semifinalists: semifinals.flat().filter(Boolean),
  };
}

export function predictionInsights(tables, thirds, columns, scores) {
  const completedGroupMatches = GROUP_KEYS.reduce((total, letter) => {
    const rows = tables[letter] || [];
    return total + Math.max(...rows.map((row) => row.P), 0);
  }, 0);
  const groupCompletion = Math.round((completedGroupMatches / (72 * 2)) * 100);
  const eighth = thirds[7];
  const ninth = thirds[8];
  const cutLine =
    eighth && ninth
      ? `${eighth.team.code} leads ${ninth.team.code} by ${
          eighth.Pts - ninth.Pts || `${eighth.GD - ninth.GD} GD`
        }`
      : 'Waiting for third-place data';
  const final = columns.find((column) => column.key === 'final')?.matches[0] || [];
  const champion = resolveMatchOutcome(final, scores['final-0']).winner;

  const upsetCount = columns.reduce(
    (total, column) =>
      total +
      column.matches.filter((match, index) => {
        const outcome = resolveMatchOutcome(match, scores[`${column.key}-${index}`]);
        if (!outcome.winner || !outcome.loser) return false;
        return teamStrength(outcome.loser) - teamStrength(outcome.winner) >= 8;
      }).length,
    0,
  );

  return [
    {
      label: 'Prediction filled',
      value: `${groupCompletion}%`,
      detail: 'Based on completed group score inputs',
    },
    {
      label: 'Third-place cut',
      value: cutLine,
      detail: 'Top 8 advance to the Round of 32',
    },
    {
      label: 'Model champion',
      value: champion?.name || 'No champion yet',
      detail: champion ? `${champion.code} has the current bracket path` : 'Complete the Final',
    },
    {
      label: 'Upset alerts',
      value: String(upsetCount),
      detail: 'Lower-rated winners in your bracket',
    },
  ];
}
