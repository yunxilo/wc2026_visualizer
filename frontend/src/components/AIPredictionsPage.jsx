import { Brain, Sparkles, Trophy } from 'lucide-react';
import TeamBadge from './TeamBadge';

function ChanceRow({ item, index }) {
  return (
    <div className="grid grid-cols-[32px_minmax(0,1fr)_64px] items-center gap-3 rounded-2xl border border-black/10 bg-white p-3 text-black">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
        {index + 1}
      </span>
      <TeamBadge team={item.team} tone="light" />
      <span className="text-right text-lg font-bold">{item.chance}%</span>
    </div>
  );
}

export default function AIPredictionsPage({ aiPrediction, insights }) {
  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-black p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
          AI
        </p>
        <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_420px] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-normal sm:text-6xl">
              AI World Cup 2026 Predictions
            </h1>
            <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-white/60">
              A lightweight mock model estimates qualification, match paths, and
              champion chances. It does not overwrite tracker data or your prediction.
            </p>
          </div>
          <div className="rounded-3xl border border-[#16ff84]/40 bg-[#16ff84]/10 p-5">
            <div className="flex items-center gap-3">
              <Trophy className="text-[#16ff84]" size={22} />
              <div>
                <p className="text-xs font-bold uppercase text-white/55">
                  AI champion pick
                </p>
                <div className="mt-2">
                  <TeamBadge team={aiPrediction.champion} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black">
          <div className="mb-5 flex items-center gap-3">
            <Brain size={22} />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
                Qualification chance
              </p>
              <h2 className="text-2xl font-bold">Top model teams</h2>
            </div>
          </div>
          <div className="grid gap-3">
            {aiPrediction.chances.map((item, index) => (
              <ChanceRow item={item} index={index} key={item.team.id} />
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black">
          <div className="mb-5 flex items-center gap-3">
            <Sparkles size={22} />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
                Model notes
              </p>
              <h2 className="text-2xl font-bold">Current bracket signals</h2>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {insights.map((item) => (
              <div
                className="rounded-2xl border border-black/10 bg-white p-4"
                key={item.label}
              >
                <p className="text-xs font-bold uppercase text-black/45">
                  {item.label}
                </p>
                <strong className="mt-2 block text-xl font-bold text-black">
                  {item.value}
                </strong>
                <p className="mt-2 text-sm font-medium leading-6 text-black/60">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 text-sm font-medium leading-7 text-white/60">
        Data layers stay separate: AI prediction is generated locally, fan votes are
        mock vote data, real match results come from the backend, and user prediction
        data only changes when you edit or import your own bracket.
      </div>
    </section>
  );
}
