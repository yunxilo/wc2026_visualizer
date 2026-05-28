import FlagShape from './FlagShape';
import { groupBorderColor } from '../lib/groupColors';
import { getMatchState } from '../lib/matches';

function formatKickoff(value) {
  if (!value) return 'TBD';
  return new Date(value).toLocaleString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function formatCode(code) {
  if (!code) return 'TBD';
  return `${code.slice(0, 1).toUpperCase()}${code.slice(1).toLowerCase()}`;
}

function statusLabel(status) {
  return status || 'Not Started';
}

const STATUS_STYLES = {
  Finished: 'bg-[#0C1222] text-white',
  'Up coming': 'bg-[#FB6107] text-[#FBE9DA]',
  Starting: 'bg-[#43A776] text-[#FBE9DA]',
  Live: 'bg-[#FF1844] text-[#FBE9DA]',
  'Half-time': 'bg-[#F06292] text-[#FBE9DA]',
  'Not Started': 'bg-[#0C1222] text-white',
};

function MatchTeam({ team, accentColor, align = 'left' }) {
  const name = team?.name || 'TBD';
  const content = (
    <>
      <FlagShape accentColor={accentColor} size="live" team={team} />
      <span className="min-w-0 whitespace-normal text-[20px] font-normal leading-[1.05] text-black">
        {name}
      </span>
      <span className="rounded-[3px] bg-[#00512A] px-[6px] py-[5px] text-[12px] font-normal leading-none text-[#02E677]">
        {formatCode(team?.code)}
      </span>
    </>
  );

  return (
    <div
      className={`flex min-w-0 items-center gap-[12px] ${
        align === 'right' ? 'justify-end text-right' : ''
      }`}
      title={name}
    >
      {content}
    </div>
  );
}

function ScoreBox({ homeScore, awayScore }) {
  const home = homeScore ?? '-';
  const away = awayScore ?? '-';

  return (
    <div className="flex h-[34px] min-w-[54px] items-center justify-center gap-[12px] rounded-[12px] bg-black px-[13px] text-[20px] font-normal leading-none text-white">
      <span>{home}</span>
      <span>{away}</span>
    </div>
  );
}

export default function LiveMatchCard({ match }) {
  const kickoff = formatKickoff(match.kickoff_time);
  const borderColor = groupBorderColor(match.group_letter);
  const state = getMatchState(match);
  const groupLabel =
    match.group_letter
      ? `GROUP ${match.group_letter}`
      : (match.round_name || 'WORLD CUP 2026').toUpperCase();

  return (
    <article
      className="min-h-[187px] border-[4px] bg-white px-[29px] pb-[16px] pt-[18px] text-black shadow-[0_14px_32px_rgba(0,0,0,0.18)] [border-radius:0_18px_0_18px]"
      style={{ borderColor }}
    >
      <div className="flex items-center justify-between gap-5">
        <span
          className={`rounded-[3px] px-[8px] py-[9px] text-[20px] font-normal leading-none ${
            STATUS_STYLES[state] || STATUS_STYLES['Not Started']
          }`}
        >
          {statusLabel(state)}
        </span>
        <span className="text-[20px] font-normal leading-none text-black">
          {groupLabel}
        </span>
      </div>

      <div className="mt-[49px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-[52px] max-lg:gap-5 max-sm:grid-cols-1 max-sm:text-left">
        <MatchTeam accentColor={borderColor} team={match.home_team} />
        <div className="flex justify-center">
          <ScoreBox homeScore={match.home_score} awayScore={match.away_score} />
        </div>
        <MatchTeam
          accentColor={borderColor}
          align="right"
          team={match.away_team}
        />
      </div>

      <div className="mt-[42px] flex items-center justify-between gap-5 text-[15px] font-normal leading-none text-black max-sm:flex-col max-sm:items-start max-sm:gap-2">
        <span className="min-w-0 truncate">{match.venue || 'Venue TBD'}</span>
        <span className="shrink-0 text-right max-sm:text-left">{kickoff}</span>
      </div>
    </article>
  );
}
