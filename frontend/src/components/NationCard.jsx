import TeamBadge from './TeamBadge';

const fallback = '—';

export default function NationCard({ team, onOpenProfile }) {
  const appearances = team.worldCupAppearances ?? fallback;
  const bestFinish = team.bestFinish
    ? `${team.bestFinish}${team.bestFinishYear ? ` · ${team.bestFinishYear}` : ''}`
    : fallback;
  const firstAppearance = team.firstAppearance ?? fallback;
  const titles = team.worldCupTitles ?? 0;
  const goals = team.worldCupGoals ?? fallback;

  return (
    <article className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black shadow-[0_18px_60px_rgba(0,0,0,0.18)]">
      <div className="flex items-start justify-between gap-4">
        <TeamBadge team={team} tone="light" />
        <span className="rounded-full border border-[#16ff84]/60 bg-[#16ff84]/15 px-3 py-1 text-xs font-bold text-black">
          Group {team.group_letter}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-[11px] font-bold uppercase tracking-wide text-black/45">
          World Cup History
        </p>
        <dl className="mt-3 grid gap-2 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-black/55">Appearances</dt>
            <dd className="font-bold text-black">{appearances}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-black/55">Best Finish</dt>
            <dd className="text-right font-bold text-black">{bestFinish}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-black/55">First Appearance</dt>
            <dd className="font-bold text-black">{firstAppearance}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-black/55">Titles</dt>
            <dd className="font-bold text-black">{titles}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-black/55">World Cup Goals</dt>
            <dd className="font-bold text-black">{goals}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 rounded-2xl border border-black/10 bg-white p-3">
        <p className="text-[11px] font-bold uppercase tracking-wide text-black/45">
          2026 Status
        </p>
        <p className="mt-1 text-sm font-bold text-black">
          Group {team.group_letter} · Not Started
        </p>
      </div>

      <button
        className="mt-5 w-full rounded-2xl border border-black/15 bg-black px-4 py-3 text-sm font-bold text-white transition hover:bg-zinc-800"
        type="button"
        onClick={() => onOpenProfile?.(team)}
      >
        Open Profile
      </button>

      <p className="mt-4 text-center text-xs font-bold text-black/50">
        History · Fixtures · Road to Final
      </p>
    </article>
  );
}
