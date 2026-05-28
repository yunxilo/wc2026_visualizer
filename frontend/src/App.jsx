import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Database,
  RotateCcw,
  Save,
  Shield,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  createPrediction,
  getFixtures,
  getGroups,
  getHealth,
  getLiveMatches,
} from './api';
import Bracket from './components/Bracket';
import AIPredictionsPage from './components/AIPredictionsPage';
import Countdown from './components/Countdown';
import ExportPredictionButton from './components/ExportPredictionButton';
import GroupCard from './components/GroupCard';
import HeroSection from './components/HeroSection';
import ImportPredictionButton from './components/ImportPredictionButton';
import LiveMatchCard from './components/LiveMatchCard';
import Navbar from './components/Navbar';
import NationsPage from './components/NationsPage';
import SmoothScroll from './components/SmoothScroll';
import TeamBadge from './components/TeamBadge';
import ThirdPlaceRanking from './components/ThirdPlaceRanking';
import VotePage from './components/VotePage';
import {
  GROUP_KEYS,
  buildBracket,
  buildQualified,
  computeGroupTable,
  createFallbackGroups,
  createSeedOrder,
  normalizeGroups,
  predictionSummary,
  predictionInsights,
  rankThirdPlace,
  reorderBefore,
  resolveMatchOutcome,
  generateSmartBracketPrediction,
  generateSmartGroupPrediction,
  teamStrength,
} from './lib/tournament';
import {
  getMatchState,
  sortMatchesByPlayOrder,
} from './lib/matches';

const LOCAL_STORAGE_KEY = 'wc2026_prediction';

function resetGroupScores(groups) {
  return Object.fromEntries(
    GROUP_KEYS.map((letter) => [
      letter,
      {
        ...groups[letter],
        scores: groups[letter].scores.map(() => ({ home: '', away: '' })),
        manualOrder: [],
      },
    ]),
  );
}

function compactPrediction(groups, bracketScores, seedOrder, summary) {
  return {
    savedAt: new Date().toISOString(),
    groups: Object.fromEntries(
      GROUP_KEYS.map((letter) => [
        letter,
        {
          scores: groups[letter].scores,
          manualOrder: groups[letter].manualOrder,
        },
      ]),
    ),
    bracket: {
      seedOrder: seedOrder.map((team) => team?.code || null),
      scores: bracketScores,
    },
    summary: {
      champion: summary.champion?.name || null,
      thirdPlace: summary.thirdPlace?.name || null,
      final: summary.final.map((team) => team?.name || null),
      semifinalists: summary.semifinalists.map((team) => team.name),
    },
  };
}

function buildFanVoteData(qualified, thirds, summary) {
  const safeTeams = qualified.map((row) => row.team).filter(Boolean);
  const topTeams = [...safeTeams]
    .sort((a, b) => teamStrength(b) - teamStrength(a) || a.name.localeCompare(b.name))
    .slice(0, 4);
  const thirdOptions = thirds.slice(6, 10).map((row) => row.team).filter(Boolean);
  const finalOptions = summary.final.filter(Boolean).length
    ? summary.final.filter(Boolean)
    : topTeams.slice(0, 2);

  const optionsFor = (teams, base = 34) =>
    teams.map((team, index) => ({
      team,
      percent: Math.max(8, base - index * 7 + (teamStrength(team) % 5)),
    }));

  return [
    {
      id: 'fan-champion',
      status: 'open',
      stage: 'Champion vote',
      title: 'Who should lift the trophy?',
      description: 'A public-style vote based on the current prediction field.',
      footer: 'Open vote. Your pick is stored only in this browser session.',
      options: optionsFor(topTeams, 36),
    },
    {
      id: 'fan-third-place-cut',
      status: 'open',
      stage: 'Third-place race',
      title: 'Who grabs the last Round of 32 places?',
      description: 'Vote on the teams sitting around the best third-place cut line.',
      footer: 'Fan vote stays separate from calculated standings.',
      options: optionsFor(thirdOptions, 32),
    },
    {
      id: 'fan-final',
      status: 'upcoming',
      stage: 'Final vote',
      title: 'Which finalist has the stronger path?',
      description: 'This opens once the predicted Final is filled.',
      footer: 'Upcoming vote.',
      options: optionsFor(finalOptions, 50),
    },
    {
      id: 'fan-opening',
      status: 'closed',
      stage: 'Opening match',
      title: 'Who starts the tournament strongest?',
      description: 'Closed sample vote for the first match window.',
      footer: 'Closed vote. Percentages are mock data.',
      options: optionsFor(safeTeams.slice(0, 2), 55),
    },
  ];
}

function buildAIPrediction(qualified, summary) {
  const teams = qualified.map((row) => row.team).filter(Boolean);
  const ranked = [...teams]
    .sort((a, b) => teamStrength(b) - teamStrength(a) || a.name.localeCompare(b.name))
    .slice(0, 8);

  return {
    champion: summary.champion || ranked[0] || null,
    chances: ranked.map((team, index) => ({
      team,
      chance: Math.max(6, 31 - index * 3 + (teamStrength(team) % 4)),
    })),
  };
}

function App() {
  const [page, setPage] = useState('home');
  const [sourceGroups, setSourceGroups] = useState(createFallbackGroups);
  const [groups, setGroups] = useState(createFallbackGroups);
  const [health, setHealth] = useState(null);
  const [liveData, setLiveData] = useState(null);
  const [fixtures, setFixtures] = useState([]);
  const [trackerError, setTrackerError] = useState('');
  const [trackerSearch, setTrackerSearch] = useState('');
  const [trackerGroupFilter, setTrackerGroupFilter] = useState('All');
  const [bracketScores, setBracketScores] = useState({});
  const [seedOrder, setSeedOrder] = useState([]);
  const [savedMessage, setSavedMessage] = useState('');
  const preserveSeedOrderRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    async function loadBootData() {
      try {
        const [healthPayload, groupsPayload] = await Promise.all([
          getHealth(),
          getGroups(),
        ]);
        if (cancelled) return;
        const normalized = normalizeGroups(groupsPayload);
        setHealth(healthPayload);
        setSourceGroups(normalized);
        setGroups(normalized);
      } catch {
        if (cancelled) return;
        const fallback = createFallbackGroups();
        setHealth({ ok: true, api_mode: 'frontend mock' });
        setSourceGroups(fallback);
        setGroups(fallback);
      }
    }
    loadBootData();
    return () => {
      cancelled = true;
    };
  }, []);

  const tables = useMemo(
    () =>
      Object.fromEntries(
        GROUP_KEYS.map((letter) => [letter, computeGroupTable(groups[letter])]),
      ),
    [groups],
  );
  const thirds = useMemo(() => rankThirdPlace(tables), [tables]);
  const qualified = useMemo(() => buildQualified(tables, thirds), [tables, thirds]);
  const qualifiedKey = useMemo(
    () => qualified.map((row) => row.team.id).join('|'),
    [qualified],
  );

  useEffect(() => {
    if (preserveSeedOrderRef.current) {
      preserveSeedOrderRef.current = false;
      return;
    }
    setSeedOrder(createSeedOrder(qualified));
  }, [qualifiedKey]);

  const bracketColumns = useMemo(
    () => buildBracket(seedOrder, bracketScores),
    [seedOrder, bracketScores],
  );
  const summary = useMemo(
    () => predictionSummary(bracketColumns, bracketScores),
    [bracketColumns, bracketScores],
  );
  const insights = useMemo(
    () => predictionInsights(tables, thirds, bracketColumns, bracketScores),
    [tables, thirds, bracketColumns, bracketScores],
  );
  const exportData = useMemo(
    () => compactPrediction(groups, bracketScores, seedOrder, summary),
    [groups, bracketScores, seedOrder, summary],
  );
  const userPrediction = exportData;
  const fanVote = useMemo(
    () => buildFanVoteData(qualified, thirds, summary),
    [qualified, thirds, summary],
  );
  const aiPrediction = useMemo(
    () => buildAIPrediction(qualified, summary),
    [qualified, summary],
  );

  const updateGroupScore = (letter, matchIndex, side, value) => {
    setGroups((current) => ({
      ...current,
      [letter]: {
        ...current[letter],
        scores: current[letter].scores.map((score, index) =>
          index === matchIndex ? { ...score, [side]: value } : score,
        ),
      },
    }));
  };

  const reorderGroup = (letter, sourceId, targetId) => {
    setGroups((current) => {
      const currentOrder = current[letter].manualOrder.length
        ? current[letter].manualOrder
        : tables[letter].map((row) => row.team.id);
      return {
        ...current,
        [letter]: {
          ...current[letter],
          manualOrder: reorderBefore(currentOrder, sourceId, targetId),
        },
      };
    });
  };

  const resetPrediction = () => {
    setGroups(resetGroupScores(sourceGroups));
    setBracketScores({});
    setSeedOrder(createSeedOrder(qualified));
    setSavedMessage('');
  };

  const applySmartPrediction = () => {
    const smartGroups = generateSmartGroupPrediction(groups);
    const smartTables = Object.fromEntries(
      GROUP_KEYS.map((letter) => [letter, computeGroupTable(smartGroups[letter])]),
    );
    const smartThirds = rankThirdPlace(smartTables);
    const smartQualified = buildQualified(smartTables, smartThirds);
    const smartSeeds = createSeedOrder(smartQualified);

    setGroups(smartGroups);
    setSeedOrder(smartSeeds);
    setBracketScores(generateSmartBracketPrediction(smartSeeds));
    setSavedMessage('Smart prediction applied');
  };

  const savePrediction = async () => {
    const payload = userPrediction;
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    setSavedMessage('Saved locally');
    try {
      await createPrediction({
        title: 'World Cup 2026 Prediction',
        data_json: payload,
      });
      setSavedMessage('Saved locally and to backend');
    } catch {
      setSavedMessage('Saved locally');
    }
  };

  const importPrediction = (payload) => {
    if (!payload?.groups || !payload?.bracket) {
      setSavedMessage('Import failed: invalid prediction JSON');
      return;
    }

    const teamsByCode = Object.fromEntries(
      Object.values(sourceGroups)
        .flatMap((group) => group.teams)
        .map((team) => [team.code, team]),
    );

    setGroups((current) =>
      Object.fromEntries(
        GROUP_KEYS.map((letter) => [
          letter,
          {
            ...current[letter],
            scores: Array.isArray(payload.groups?.[letter]?.scores)
              ? payload.groups[letter].scores
              : current[letter].scores,
            manualOrder: Array.isArray(payload.groups?.[letter]?.manualOrder)
              ? payload.groups[letter].manualOrder
              : [],
          },
        ]),
      ),
    );
    setBracketScores(payload.bracket.scores || {});
    if (Array.isArray(payload.bracket.seedOrder)) {
      preserveSeedOrderRef.current = true;
      setSeedOrder(payload.bracket.seedOrder.map((code) => teamsByCode[code] || null));
    }
    setSavedMessage('Imported prediction JSON');
  };

  const loadTracker = async () => {
    try {
      const [livePayload, fixturesPayload] = await Promise.all([
        getLiveMatches(),
        getFixtures(),
      ]);
      setLiveData(livePayload);
      setFixtures(fixturesPayload);
      setTrackerError('');
    } catch {
      setTrackerError('Backend tracker is unavailable. Prediction mode is still local.');
    }
  };

  useEffect(() => {
    if (page !== 'real') return undefined;
    loadTracker();
    const timer = window.setInterval(loadTracker, 45000);
    return () => window.clearInterval(timer);
  }, [page]);

  const liveMatches = liveData?.matches || [];
  const displayFixtures = fixtures.length ? fixtures : liveMatches;
  const trackerFilteredFixtures = useMemo(() => {
    const query = trackerSearch.trim().toLowerCase();
    return sortMatchesByPlayOrder(displayFixtures).filter((match) => {
      const state = getMatchState(match);
      const groupValue = match.group_letter ? `Group ${match.group_letter}` : 'Knockout';
      const matchesGroup =
        trackerGroupFilter === 'All' || trackerGroupFilter === groupValue;
      const searchText = [
        match.home_team?.name,
        match.home_team?.code,
        match.away_team?.name,
        match.away_team?.code,
        match.venue,
        match.round_name,
        groupValue,
        state,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return matchesGroup && (!query || searchText.includes(query));
    });
  }, [displayFixtures, trackerGroupFilter, trackerSearch]);
  const trackerCacheLabel =
    liveData?.cache_label || (health?.api_mode === 'provider' ? 'Live API Data' : 'Mock Data');
  const realMatchResult = useMemo(
    () => ({
      cacheLabel: trackerCacheLabel,
      matches: liveMatches,
      fixtures: trackerFilteredFixtures,
    }),
    [trackerCacheLabel, liveMatches, trackerFilteredFixtures],
  );
  const finalOutcome = resolveMatchOutcome(
    bracketColumns.find((column) => column.key === 'final')?.matches[0] || [],
    bracketScores['final-0'],
  );
  const isHome = page === 'home';

  return (
    <>
      <SmoothScroll />
      <main className="min-h-screen bg-black px-4 pb-5 text-slate-100 sm:px-6 lg:px-8">
      <div className={isHome ? 'w-full min-w-0' : 'mx-auto max-w-[1800px] min-w-0'}>
        <Navbar activeView={page} setActiveView={setPage} />

        {page === 'home' && (
          <HeroSection
            groups={groups}
            health={health}
            onOpenBracket={() => setPage('bracket')}
            onOpenPrediction={() => setPage('groups')}
            onOpenTracker={() => setPage('real')}
          />
        )}

        {page !== 'home' && (
          <section className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            <div className="rounded-2xl border border-black/10 bg-[#d9d9d9] p-4 text-black">
              <p className="text-xs font-bold uppercase text-black/45">Teams</p>
              <strong className="mt-2 block text-3xl font-bold">48</strong>
            </div>
            <div className="rounded-2xl border border-black/10 bg-[#d9d9d9] p-4 text-black">
              <p className="text-xs font-bold uppercase text-black/45">Matches</p>
              <strong className="mt-2 block text-3xl font-bold">104</strong>
            </div>
            <div className="rounded-2xl border border-black/10 bg-[#d9d9d9] p-4 text-black">
              <p className="text-xs font-bold uppercase text-black/45">Data mode</p>
              <strong className="mt-2 block text-2xl font-bold">
                {trackerCacheLabel}
              </strong>
            </div>
            <div className="rounded-2xl border border-[#16ff84]/40 bg-[#16ff84]/10 p-4">
              <p className="text-xs font-bold uppercase text-white/45">Champion</p>
              <div className="mt-2">
                <TeamBadge team={finalOutcome.winner} />
              </div>
            </div>
            <Countdown compact />
          </section>
        )}

        {page === 'groups' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
                  Prediction mode
                </p>
                <h1 className="mt-2 text-4xl font-bold text-white">
                  Predict the 48-Team Path
                </h1>
                <p className="mt-2 max-w-3xl text-sm font-medium leading-7 text-white/60">
                  Enter group scores, rank the best third-place teams, then send 32
                  teams into a single-elimination bracket.
                </p>
              </div>
              <button
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white hover:bg-white/10"
                type="button"
                onClick={resetPrediction}
              >
                <RotateCcw size={16} />
                Reset prediction
              </button>
              <button
                className="inline-flex items-center gap-2 rounded-xl border border-[#16ff84]/40 bg-[#16ff84]/10 px-4 py-3 text-sm font-bold text-white hover:bg-[#16ff84]/20"
                type="button"
                onClick={applySmartPrediction}
              >
                <Sparkles size={16} />
                Smart fill
              </button>
              <button
                className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-bold text-black hover:bg-zinc-100"
                type="button"
                onClick={savePrediction}
              >
                <Save size={16} />
                Save
              </button>
              <ExportPredictionButton data={userPrediction} />
              <ImportPredictionButton onImport={importPrediction} />
            </div>
            {savedMessage && (
              <p className="rounded-2xl border border-[#16ff84]/40 bg-[#16ff84]/10 px-4 py-3 text-sm font-bold text-white">
                {savedMessage}
              </p>
            )}
            <div className="grid gap-5 xl:grid-cols-2 2xl:grid-cols-3">
              {GROUP_KEYS.map((letter) => (
                <GroupCard
                  group={groups[letter]}
                  key={letter}
                  rows={tables[letter]}
                  onReorder={(sourceId, targetId) =>
                    reorderGroup(letter, sourceId, targetId)
                  }
                  onScoreChange={(matchIndex, side, value) =>
                    updateGroupScore(letter, matchIndex, side, value)
                  }
                />
              ))}
            </div>
            <ThirdPlaceRanking thirds={thirds} />
          </section>
        )}

        {page === 'vote' && <VotePage fanVote={fanVote} />}

        {page === 'thirds' && <ThirdPlaceRanking thirds={thirds} />}

        {page === 'ai' && (
          <AIPredictionsPage aiPrediction={aiPrediction} insights={insights} />
        )}

        {page === 'nations' && <NationsPage groups={groups} />}

        {page === 'bracket' && (
          <Bracket
            scores={bracketScores}
            seedOrder={seedOrder}
            setScores={setBracketScores}
            setSeedOrder={setSeedOrder}
          />
        )}

        {page === 'real' && (
          <section className="space-y-5">
            <div className="mx-auto max-w-[980px]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
                  Live tracker
                </p>
                <h1 className="mt-2 text-4xl font-bold text-white">
                  Real World Cup 2026 Matches
                </h1>
                <p className="mt-2 max-w-2xl text-sm font-medium leading-7 text-white/60">
                  Auto-refreshes every 45 seconds. If FOOTBALL_API_KEY is missing,
                  the backend serves local mock data from SQLite.
                </p>
                <span className="mt-3 inline-flex rounded-full border border-[#16ff84]/40 bg-[#16ff84]/10 px-3 py-1 text-xs font-bold text-white">
                  {realMatchResult.cacheLabel} · Auto refresh on
                </span>
              </div>
            </div>
            {trackerError && (
              <div className="mx-auto max-w-[980px] rounded-2xl border border-red-300/20 bg-red-500/10 p-4 text-sm font-bold text-red-100">
                {trackerError}
              </div>
            )}

            <div className="mx-auto grid max-w-[980px] gap-4 rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
              <input
                className="min-h-12 rounded-[14px] border border-white/10 bg-black px-4 text-sm font-bold text-white outline-none placeholder:text-white/35 focus:border-[#02E677]"
                placeholder="Search team, venue, group, or status"
                value={trackerSearch}
                onChange={(event) => setTrackerSearch(event.target.value)}
              />
              <div className="flex flex-wrap gap-2">
                {['All', ...GROUP_KEYS.map((letter) => `Group ${letter}`), 'Knockout'].map(
                  (filter) => (
                    <button
                      className={`rounded-full border px-3 py-2 text-xs font-bold transition ${
                        trackerGroupFilter === filter
                          ? 'border-[#02E677] bg-[#02E677] text-black'
                          : 'border-white/10 bg-black text-white/65 hover:text-white'
                      }`}
                      key={filter}
                      type="button"
                      onClick={() => setTrackerGroupFilter(filter)}
                    >
                      {filter}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className="mx-auto grid max-w-[980px] gap-5">
              {realMatchResult.fixtures.map((match) => (
                <LiveMatchCard key={match.id} match={match} />
              ))}
            </div>
            {!realMatchResult.fixtures.length && (
              <div className="mx-auto max-w-[980px] rounded-[18px] border border-white/10 bg-white/[0.04] p-8 text-center text-sm font-bold text-white/60">
                No matches found for this filter.
              </div>
            )}
          </section>
        )}

        {page === 'dashboard' && (
          <section className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black shadow-2xl shadow-black/30">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
                Prediction dashboard
              </p>
              <h2 className="mt-1 text-3xl font-bold">Save, Export, Reset</h2>
              <div className="mt-6 grid gap-3">
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#16ff84]/40 bg-[#16ff84]/15 px-4 py-3 text-sm font-bold text-black hover:bg-[#16ff84]/25"
                  type="button"
                  onClick={applySmartPrediction}
                >
                  <Sparkles size={16} />
                  Smart predict full tournament
                </button>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/15 bg-black px-4 py-3 text-sm font-bold text-white hover:bg-zinc-800"
                  type="button"
                  onClick={savePrediction}
                >
                  <Save size={16} />
                  Save prediction
                </button>
                <ExportPredictionButton data={userPrediction} />
                <ImportPredictionButton onImport={importPrediction} />
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-bold text-black hover:bg-zinc-100"
                  type="button"
                  onClick={resetPrediction}
                >
                  <RotateCcw size={16} />
                  Reset prediction
                </button>
                {savedMessage && (
                  <p className="rounded-xl border border-[#16ff84]/40 bg-[#16ff84]/15 px-3 py-2 text-sm font-bold text-black">
                    {savedMessage}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black">
                <div className="mb-4 flex items-center gap-3">
                  <Sparkles size={20} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
                      Smart prediction engine
                    </p>
                    <h3 className="font-bold text-black">Model Insights</h3>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {insights.map((item) => (
                    <div
                      className="rounded-2xl border border-black/10 bg-white p-4"
                      key={item.label}
                    >
                      <p className="text-[11px] font-bold uppercase text-black/45">
                        {item.label}
                      </p>
                      <strong className="mt-1 block text-lg font-bold text-black">
                        {item.value}
                      </strong>
                      <p className="mt-1 text-xs font-bold text-black/55">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] border border-[#16ff84]/40 bg-[#16ff84]/10 p-5">
                <div className="flex items-center gap-3">
                  <Trophy className="text-[#16ff84]" />
                  <div>
                    <p className="text-xs font-bold uppercase text-white/55">
                      Predicted champion
                    </p>
                    <div className="mt-1">
                      <TeamBadge team={summary.champion} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black">
                  <div className="mb-3 flex items-center gap-2">
                    <Shield className="text-black/45" size={18} />
                    <h3 className="font-bold text-black">Predicted Final</h3>
                  </div>
                  <div className="grid gap-2">
                    {summary.final.map((team, index) => (
                      <TeamBadge key={team?.id || index} team={team} tone="light" />
                    ))}
                  </div>
                </div>
                <div className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black">
                  <div className="mb-3 flex items-center gap-2">
                    <Activity className="text-black/45" size={18} />
                    <h3 className="font-bold text-black">Semifinalists</h3>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {summary.semifinalists.length
                      ? summary.semifinalists.map((team) => (
                          <TeamBadge key={team.id} team={team} tone="light" />
                        ))
                      : Array.from({ length: 4 }, (_, index) => (
                          <TeamBadge key={index} team={null} tone="light" />
                        ))}
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black">
                <div className="mb-3 flex items-center gap-2">
                  <Database className="text-black/45" size={18} />
                  <h3 className="font-bold text-black">Export Preview</h3>
                </div>
                <pre className="max-h-80 overflow-auto rounded-2xl bg-white p-4 text-xs text-black/70">
                  {JSON.stringify(userPrediction.summary, null, 2)}
                </pre>
              </div>
            </div>
          </section>
        )}
      </div>
      </main>
    </>
  );
}

export default App;
