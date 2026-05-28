const LIVE_STATUSES = new Set(['live', 'in play', '1h', '2h']);
const HALF_TIME_STATUSES = new Set(['halftime', 'half-time', 'ht']);
const FINISHED_STATUSES = new Set(['finished', 'ft', 'full time', 'full-time']);

export function getMatchState(match, now = Date.now()) {
  const rawStatus = String(match?.status || 'Not Started').trim();
  const normalized = rawStatus.toLowerCase();

  if (LIVE_STATUSES.has(normalized)) return 'Live';
  if (HALF_TIME_STATUSES.has(normalized)) return 'Half-time';
  if (FINISHED_STATUSES.has(normalized)) return 'Finished';

  const kickoff = match?.kickoff_time ? new Date(match.kickoff_time).getTime() : null;
  if (Number.isFinite(kickoff)) {
    const minutesToKickoff = (kickoff - now) / 60000;
    if (minutesToKickoff >= 0 && minutesToKickoff <= 30) return 'Starting';
    if (minutesToKickoff > 30) return 'Up coming';
  }

  return rawStatus === 'Not Started' ? 'Not Started' : rawStatus;
}

export function matchSortValue(match, now = Date.now()) {
  const state = getMatchState(match, now);
  const statusPriority = {
    Live: 0,
    'Half-time': 1,
    Starting: 2,
    'Up coming': 3,
    'Not Started': 4,
    Finished: 5,
  };
  const kickoff = match?.kickoff_time ? new Date(match.kickoff_time).getTime() : Infinity;
  const kickoffSort =
    state === 'Finished' && Number.isFinite(kickoff) ? -kickoff : kickoff;

  return [statusPriority[state] ?? 6, kickoffSort];
}

export function sortMatchesByPlayOrder(matches) {
  const now = Date.now();
  return [...matches].sort((a, b) => {
    const [aPriority, aKickoff] = matchSortValue(a, now);
    const [bPriority, bKickoff] = matchSortValue(b, now);
    return aPriority - bPriority || aKickoff - bKickoff || a.id - b.id;
  });
}
