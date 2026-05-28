import { Trophy } from 'lucide-react';
import { buildBracket, resolveMatchOutcome } from '../lib/tournament';
import BracketMatch from './BracketMatch';
import TeamBadge from './TeamBadge';

export default function Bracket({ seedOrder, setSeedOrder, scores, setScores }) {
  const columns = buildBracket(seedOrder, scores);
  const finalMatch = columns.find((column) => column.key === 'final')?.matches[0] || [];
  const champion = resolveMatchOutcome(finalMatch, scores['final-0']).winner;

  const updateScore = (matchKey, nextScore) => {
    setScores((current) => ({ ...current, [matchKey]: nextScore }));
  };

  const setPenaltyWinner = (matchKey, teamId) => {
    setScores((current) => ({
      ...current,
      [matchKey]: {
        ...(current[matchKey] || {}),
        penaltyWinnerId: teamId,
      },
    }));
  };

  const handleSeedDragStart = (event, seedIndex) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('seed-index', String(seedIndex));
  };

  const handleSeedDrop = (event, targetSeedIndex) => {
    event.preventDefault();
    const sourceSeedIndex = Number(event.dataTransfer.getData('seed-index'));
    if (!Number.isFinite(sourceSeedIndex)) return;
    setSeedOrder((current) => {
      const next = [...current];
      [next[sourceSeedIndex], next[targetSeedIndex]] = [
        next[targetSeedIndex],
        next[sourceSeedIndex],
      ];
      return next;
    });
  };

  return (
    <section className="rounded-[2rem] border border-white/10 bg-black p-5 shadow-2xl shadow-black/40">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
            Knockout
          </p>
          <h2 className="text-3xl font-bold text-white">Round of 32 to Final</h2>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[#16ff84]/40 bg-[#16ff84]/10 px-4 py-3">
          <Trophy className="text-[#16ff84]" size={18} />
          <div>
            <p className="text-[10px] font-bold uppercase text-white/55">Champion</p>
            <TeamBadge team={champion} />
          </div>
        </div>
      </div>

      <div className="bracket-scrollbar overflow-x-auto pb-4">
        <div className="grid grid-cols-1 gap-5 md:min-w-[1560px] md:grid-cols-[repeat(6,minmax(220px,1fr))]">
          {columns.map((column, columnIndex) => (
            <div className="min-w-0" key={column.key}>
              <h3 className="mb-3 text-center text-lg font-bold text-white">
                {column.label}
              </h3>
              <div
                className={`grid gap-3 ${
                  columnIndex === 1
                    ? 'md:gap-10 md:pt-10'
                    : columnIndex === 2
                      ? 'md:gap-24 md:pt-24'
                      : columnIndex === 3
                        ? 'md:gap-48 md:pt-48'
                        : columnIndex >= 4
                          ? 'md:pt-80'
                          : ''
                }`}
              >
                {column.matches.map((match, matchIndex) => {
                  const matchKey = `${column.key}-${matchIndex}`;
                  const seedPositions =
                    column.key === 'r32'
                      ? [matchIndex, 31 - matchIndex]
                      : [null, null];
                  return (
                    <BracketMatch
                      key={matchKey}
                      match={match}
                      matchKey={matchKey}
                      roundKey={column.key}
                      score={scores[matchKey]}
                      seedPositions={seedPositions}
                      onPenaltyWinner={setPenaltyWinner}
                      onScoreChange={updateScore}
                      onSeedDragStart={handleSeedDragStart}
                      onSeedDrop={handleSeedDrop}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
