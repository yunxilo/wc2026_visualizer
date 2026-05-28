import { useMemo, useState } from 'react';
import { BarChart3, CheckCircle2, Clock, Vote } from 'lucide-react';
import TeamBadge from './TeamBadge';

function VoteOption({ option, selected, onSelect }) {
  return (
    <button
      className={`rounded-2xl border p-4 text-left transition ${
        selected
          ? 'border-[#16ff84] bg-[#16ff84]/10'
          : 'border-black/10 bg-white hover:border-black/30'
      }`}
      type="button"
      onClick={onSelect}
    >
      <div className="flex items-center justify-between gap-3">
        <TeamBadge team={option.team} tone="light" />
        <span className="text-xl font-bold text-black">{option.percent}%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/10">
        <div
          className="h-full rounded-full bg-black"
          style={{ width: `${option.percent}%` }}
        />
      </div>
    </button>
  );
}

function VoteCard({ vote, selected, onSelect }) {
  const statusStyles = {
    open: 'border-[#16ff84]/50 bg-[#16ff84]/12 text-[#052e16]',
    upcoming: 'border-black/10 bg-zinc-100 text-zinc-700',
    closed: 'border-black/10 bg-black text-white',
  };

  return (
    <article className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
            {vote.stage}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-black">
            {vote.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-black/60">
            {vote.description}
          </p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-bold uppercase ${statusStyles[vote.status]}`}
        >
          {vote.status}
        </span>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {vote.options.map((option) => (
          <VoteOption
            key={`${vote.id}-${option.team?.id || option.label}`}
            option={option}
            selected={selected === option.team?.code}
            onSelect={() => vote.status === 'open' && onSelect(vote.id, option.team?.code)}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs font-bold text-black/55">
        {vote.status === 'open' ? <Vote size={14} /> : <Clock size={14} />}
        <span>{vote.footer}</span>
      </div>
    </article>
  );
}

export default function VotePage({ fanVote }) {
  const [selections, setSelections] = useState({});
  const groupedVotes = useMemo(
    () => ({
      open: fanVote.filter((vote) => vote.status === 'open'),
      upcoming: fanVote.filter((vote) => vote.status === 'upcoming'),
      closed: fanVote.filter((vote) => vote.status === 'closed'),
    }),
    [fanVote],
  );

  const handleSelect = (voteId, teamCode) => {
    if (!teamCode) return;
    setSelections((current) => ({ ...current, [voteId]: teamCode }));
  };

  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-black p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
          Fan Vote
        </p>
        <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-normal sm:text-6xl">
              Vote Stage by Stage
            </h1>
            <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-white/60">
              Pick the teams fans think will survive each step. These votes stay
              separate from real results, AI predictions, and your own saved bracket.
            </p>
          </div>
          <div className="grid gap-2 rounded-3xl border border-white/10 bg-white/5 p-4 text-sm font-bold text-white/70">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={16} /> Open votes: {groupedVotes.open.length}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} /> Upcoming: {groupedVotes.upcoming.length}
            </span>
            <span className="inline-flex items-center gap-2">
              <BarChart3 size={16} /> Closed: {groupedVotes.closed.length}
            </span>
          </div>
        </div>
      </div>

      {['open', 'upcoming', 'closed'].map((status) => (
        <div className="space-y-4" key={status}>
          <h2 className="text-xl font-bold capitalize text-white">{status} votes</h2>
          <div className="grid gap-4 xl:grid-cols-2">
            {groupedVotes[status].map((vote) => (
              <VoteCard
                key={vote.id}
                selected={selections[vote.id]}
                vote={vote}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
