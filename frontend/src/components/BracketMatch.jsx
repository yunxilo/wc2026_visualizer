import { Crown } from 'lucide-react';
import { cleanScoreValue, resolveMatchOutcome, scoreNumber } from '../lib/tournament';
import ScoreInput from './ScoreInput';
import TeamBadge from './TeamBadge';

export default function BracketMatch({
  match,
  matchKey,
  roundKey,
  score = {},
  seedPositions,
  onScoreChange,
  onPenaltyWinner,
  onSeedDragStart,
  onSeedDrop,
}) {
  const outcome = resolveMatchOutcome(match, score);
  const tied =
    scoreNumber(score.home) !== null &&
    scoreNumber(score.away) !== null &&
    scoreNumber(score.home) === scoreNumber(score.away);
  const isSeedRound = roundKey === 'r32';

  const update = (field, value) => {
    onScoreChange(matchKey, { ...score, [field]: cleanScoreValue(value) });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#d9d9d9] text-black shadow-xl shadow-black/25">
      {match.map((team, sideIndex) => {
        const side = sideIndex === 0 ? 'home' : 'away';
        const isWinner = outcome.winner && team && String(outcome.winner.id) === String(team.id);
        return (
          <div
            className={`grid grid-cols-[minmax(0,1fr)_50px] items-center gap-2 border-b border-black/10 px-3 py-2 last:border-b-0 ${
              isWinner ? 'bg-[#16ff84]/18 text-black' : 'text-black'
            } ${isSeedRound ? 'cursor-grab active:cursor-grabbing' : ''}`}
            draggable={isSeedRound && Boolean(team)}
            key={`${matchKey}-${side}`}
            onDragOver={(event) => isSeedRound && event.preventDefault()}
            onDragStart={(event) =>
              isSeedRound && onSeedDragStart(event, seedPositions[sideIndex])
            }
            onDrop={(event) => isSeedRound && onSeedDrop(event, seedPositions[sideIndex])}
          >
            <span className="flex items-center gap-2">
              {isWinner && <Crown className="shrink-0" size={15} />}
              <TeamBadge muted={!team && !isWinner} team={team} tone="light" />
            </span>
            <ScoreInput
              className="border-black/15 bg-white text-black focus:border-[#16ff84] focus:ring-[#16ff84]/20"
              label={`${team?.name || 'Team'} score`}
              value={score[side] ?? ''}
              onChange={(value) => update(side, value)}
            />
          </div>
        );
      })}

      {tied && (
        <div className="space-y-2 border-t border-black/10 bg-black/[0.04] p-3">
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 text-xs font-bold uppercase text-black/50">
            <span>Penalties</span>
            <input
              aria-label="Home penalties"
              className="h-8 w-11 rounded-lg border border-black/15 bg-white text-center text-xs font-bold text-black outline-none"
              inputMode="numeric"
              min="0"
              type="number"
              value={score.homePens ?? ''}
              onChange={(event) => update('homePens', event.target.value)}
            />
            <input
              aria-label="Away penalties"
              className="h-8 w-11 rounded-lg border border-black/15 bg-white text-center text-xs font-bold text-black outline-none"
              inputMode="numeric"
              min="0"
              type="number"
              value={score.awayPens ?? ''}
              onChange={(event) => update('awayPens', event.target.value)}
            />
          </div>

          {outcome.needsPenalty && (
            <div className="grid grid-cols-2 gap-2">
              {match.map((team) => (
                <button
                  className="rounded-lg border border-black/15 bg-black px-2 py-1 text-xs font-bold text-white transition hover:bg-zinc-800"
                  disabled={!team}
                  key={team?.id || 'tbd'}
                  type="button"
                  onClick={() => onPenaltyWinner(matchKey, team.id)}
                >
                  Advance {team?.code || 'TBD'}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
