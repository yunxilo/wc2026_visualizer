import ScoreInput from './ScoreInput';
import FlagShape from './FlagShape';
import GroupTable from './GroupTable';
import { groupBorderColor } from '../lib/groupColors';

function FixtureTeam({ team, accentColor, align = 'left' }) {
  return (
    <span
      className={`flex min-w-0 items-center gap-3 ${
        align === 'right' ? 'justify-end text-right' : ''
      }`}
      title={team.name}
    >
      <FlagShape accentColor={accentColor} size="fixture" team={team} />
      <span className="truncate text-[20px] font-bold leading-none text-black sm:text-[22px]">
        {team.code}
      </span>
    </span>
  );
}

function ThirdPlaceCard({ team, accentColor }) {
  if (!team) return null;

  return (
    <div className="rounded-[20px] bg-white px-4 py-3 text-left">
      <p className="mb-2 text-[10px] font-bold uppercase text-[#777777]">
        Third place
      </p>
      <div className="flex items-center gap-3">
        <FlagShape accentColor={accentColor} size="mini" team={team} />
        <span className="text-[20px] font-bold leading-none text-black">
          {team.code}
        </span>
      </div>
    </div>
  );
}

export default function GroupCard({ group, rows, onScoreChange, onReorder }) {
  const thirdPlace = rows[2];
  const accentColor = groupBorderColor(group.letter);
  const played = group.scores.filter(
    (score) => score.home !== '' && score.away !== '',
  ).length;

  return (
    <article className="overflow-hidden bg-[#d9d9d9] text-black shadow-[0_22px_70px_rgba(0,0,0,0.22)] [border-radius:0_34px_0_34px]">
      <div className="relative overflow-hidden px-6 pb-5 pt-6">
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[28px] font-bold leading-none tracking-tight text-black">
              Group {group.letter}
            </h3>
            <p className="mt-3 text-[15px] font-bold uppercase tracking-normal text-[#777777]">
              {played}/6 matches played
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="rounded-full bg-white px-5 py-2 text-[13px] font-bold uppercase text-[#707070]">
              {played === 6 ? 'Complete' : 'Prediction'}
            </span>
            <ThirdPlaceCard accentColor={accentColor} team={thirdPlace?.team} />
          </div>
        </div>
      </div>

      <GroupTable accentColor={accentColor} rows={rows} onReorder={onReorder} />

      <div className="grid gap-[10px] bg-[#d9d9d9] px-[18px] pb-[18px] pt-[18px]">
        <div className="mb-1 flex items-center justify-between px-0 text-[14px] font-bold uppercase tracking-normal text-[#707070]">
          <span>Fixtures</span>
          <span>Score inputs</span>
        </div>
        {group.matches.map((match, index) => (
          <div
            className="grid min-h-[69px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-[20px] bg-white px-3 shadow-[0_1px_0_rgba(0,0,0,0.04)]"
            key={match.id}
          >
            <FixtureTeam accentColor={accentColor} team={match.homeTeam} />
            <div className="flex min-w-[126px] items-center justify-center gap-1 rounded-full border border-black/10 bg-[#f5f5f5] px-3 py-2">
              <ScoreInput
                className="h-9 w-10 border-0 bg-transparent p-0 text-[20px] text-black focus:border-transparent focus:ring-0"
                label={`${match.homeTeam.name} goals`}
                value={group.scores[index].home}
                onChange={(value) => onScoreChange(index, 'home', value)}
              />
              <span className="text-[20px] font-bold text-black/35">:</span>
              <ScoreInput
                className="h-9 w-10 border-0 bg-transparent p-0 text-[20px] text-black focus:border-transparent focus:ring-0"
                label={`${match.awayTeam.name} goals`}
                value={group.scores[index].away}
                onChange={(value) => onScoreChange(index, 'away', value)}
              />
            </div>
            <FixtureTeam
              accentColor={accentColor}
              align="right"
              team={match.awayTeam}
            />
          </div>
        ))}
      </div>
    </article>
  );
}
