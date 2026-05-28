import TeamBadge from './TeamBadge';

export default function ThirdPlaceRanking({ thirds }) {
  return (
    <section className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black shadow-2xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
            Best Third Place
          </p>
          <h2 className="text-2xl font-bold text-black">Wildcard Ranking</h2>
        </div>
        <span className="rounded-full border border-[#16ff84]/60 bg-[#16ff84]/15 px-3 py-1 text-xs font-bold text-black">
          Top 8 qualify
        </span>
      </div>
      <div className="grid gap-2 xl:grid-cols-2 2xl:grid-cols-3">
        {thirds.map((row, index) => (
          <div
            className={`grid grid-cols-[30px_74px_minmax(0,1fr)_54px_52px] items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold ${
              index < 8
                ? 'border-[#16ff84]/50 bg-[#16ff84]/12 text-black'
                : 'border-black/10 bg-white text-black/50'
            }`}
            key={`${row.group}-${row.team.id}`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
              {index + 1}
            </span>
            <span className="text-xs font-bold text-black/45">Group {row.group}</span>
            <TeamBadge compact team={row.team} tone="light" />
            <span>{row.Pts} pts</span>
            <span>GD {row.GD}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
