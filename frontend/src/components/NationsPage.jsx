import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import NationCard from './NationCard';
import { GROUP_KEYS } from '../lib/tournament';

const HISTORY_BY_CODE = {
  ARG: { worldCupAppearances: 18, bestFinish: 'Champion', bestFinishYear: 2022, firstAppearance: 1930, worldCupTitles: 3, worldCupGoals: 152 },
  BRA: { worldCupAppearances: 22, bestFinish: 'Champion', bestFinishYear: 2002, firstAppearance: 1930, worldCupTitles: 5, worldCupGoals: 237 },
  FRA: { worldCupAppearances: 16, bestFinish: 'Champion', bestFinishYear: 2018, firstAppearance: 1930, worldCupTitles: 2, worldCupGoals: 136 },
  GER: { worldCupAppearances: 20, bestFinish: 'Champion', bestFinishYear: 2014, firstAppearance: 1934, worldCupTitles: 4, worldCupGoals: 232 },
  ITA: { worldCupAppearances: 18, bestFinish: 'Champion', bestFinishYear: 2006, firstAppearance: 1934, worldCupTitles: 4, worldCupGoals: 128 },
  ENG: { worldCupAppearances: 16, bestFinish: 'Champion', bestFinishYear: 1966, firstAppearance: 1950, worldCupTitles: 1, worldCupGoals: 104 },
  ESP: { worldCupAppearances: 16, bestFinish: 'Champion', bestFinishYear: 2010, firstAppearance: 1934, worldCupTitles: 1, worldCupGoals: 108 },
  URU: { worldCupAppearances: 14, bestFinish: 'Champion', bestFinishYear: 1950, firstAppearance: 1930, worldCupTitles: 2, worldCupGoals: 89 },
  NED: { worldCupAppearances: 11, bestFinish: 'Runner-up', bestFinishYear: 2010, firstAppearance: 1934, worldCupTitles: 0, worldCupGoals: 96 },
  CRO: { worldCupAppearances: 6, bestFinish: 'Runner-up', bestFinishYear: 2018, firstAppearance: 1998, worldCupTitles: 0, worldCupGoals: 49 },
  MAR: { worldCupAppearances: 6, bestFinish: 'Semifinal', bestFinishYear: 2022, firstAppearance: 1970, worldCupTitles: 0, worldCupGoals: 20 },
  MEX: { worldCupAppearances: 17, bestFinish: 'Quarterfinal', bestFinishYear: 1986, firstAppearance: 1930, worldCupTitles: 0, worldCupGoals: 60 },
  USA: { worldCupAppearances: 11, bestFinish: 'Semifinal', bestFinishYear: 1930, firstAppearance: 1930, worldCupTitles: 0, worldCupGoals: 40 },
  KOR: { worldCupAppearances: 11, bestFinish: 'Semifinal', bestFinishYear: 2002, firstAppearance: 1954, worldCupTitles: 0, worldCupGoals: 39 },
  JPN: { worldCupAppearances: 7, bestFinish: 'Round of 16', bestFinishYear: 2022, firstAppearance: 1998, worldCupTitles: 0, worldCupGoals: 25 },
  BEL: { worldCupAppearances: 14, bestFinish: 'Third place', bestFinishYear: 2018, firstAppearance: 1930, worldCupTitles: 0, worldCupGoals: 52 },
  POR: { worldCupAppearances: 8, bestFinish: 'Third place', bestFinishYear: 1966, firstAppearance: 1966, worldCupTitles: 0, worldCupGoals: 49 },
};

function flattenTeams(groups) {
  return Object.values(groups)
    .flatMap((group) => group.teams)
    .map((team) => ({
      ...team,
      ...(HISTORY_BY_CODE[team.code] || {}),
    }));
}

export default function NationsPage({ groups }) {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('All');
  const teams = useMemo(() => flattenTeams(groups), [groups]);

  const filteredTeams = teams.filter((team) => {
    const matchesQuery = `${team.name} ${team.code}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesGroup =
      groupFilter === 'All' || team.group_letter === groupFilter.replace('Group ', '');
    return matchesQuery && matchesGroup;
  });

  return (
    <section className="space-y-6">
      <div className="max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
          Nations
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-normal text-white sm:text-6xl">
          Track Every Nation at World Cup 2026
        </h1>
        <p className="mt-4 text-base font-medium leading-8 text-white/60">
          Explore World Cup history, 2026 group status, fixtures, predictions, and
          road to the final for every nation.
        </p>
      </div>

      <div className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-4 text-black">
        <label className="flex min-h-12 items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 text-black/45">
          <Search size={18} />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm font-bold text-black outline-none placeholder:text-black/35"
            placeholder="Search your nation"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-2">
          {['All', ...GROUP_KEYS.map((letter) => `Group ${letter}`)].map((item) => {
            const active = groupFilter === item;
            return (
              <button
                className={`rounded-full border px-3 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-[#16ff84]/70 bg-[#16ff84]/20 text-black'
                    : 'border-black/10 bg-white text-black/55 hover:text-black'
                }`}
                key={item}
                type="button"
                onClick={() => setGroupFilter(item)}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {filteredTeams.map((team) => (
          <NationCard key={team.id} team={team} />
        ))}
      </div>

      {!filteredTeams.length && (
        <div className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-8 text-center text-black">
          <p className="font-bold text-black">No nation found</p>
          <p className="mt-2 text-sm font-medium text-black/55">
            Try another search or clear the group filter.
          </p>
        </div>
      )}
    </section>
  );
}
