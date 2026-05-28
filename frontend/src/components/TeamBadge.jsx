import { useState } from 'react';
import { highQualityFlagUrl } from '../lib/flags';

export default function TeamBadge({
  team,
  compact = false,
  muted = false,
  tone = 'dark',
  codeOnly = false,
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const isLight = tone === 'light';

  if (!team) {
    return (
      <span className={`inline-flex min-w-0 items-center gap-2 ${isLight ? 'text-black/45' : 'text-slate-500'}`}>
        <span className={`h-5 w-7 rounded ${isLight ? 'bg-black/10' : 'bg-slate-800'}`} />
        TBD
      </span>
    );
  }

  return (
    <span
      className={`inline-flex min-w-0 items-center gap-2 ${
        muted ? (isLight ? 'text-black/45' : 'text-slate-400') : isLight ? 'text-black' : 'text-slate-50'
      }`}
      title={team.name}
    >
      {team.flag_url && !imageFailed ? (
        <img
          alt=""
          className={`h-5 w-7 shrink-0 rounded-sm object-cover ${isLight ? 'border border-black/10' : 'border border-white/10'}`}
          src={highQualityFlagUrl(team.flag_url)}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className={`flex h-5 w-7 shrink-0 items-center justify-center rounded-sm border text-[10px] font-bold ${isLight ? 'border-black/10 bg-black/10 text-black' : 'border-white/10 bg-slate-800 text-white'}`}>
          {team.code}
        </span>
      )}
      <span className="truncate font-bold">{compact ? team.code : team.name}</span>
      {!compact && !codeOnly && (
        <span className={`hidden rounded px-1.5 py-0.5 text-[10px] font-bold sm:inline ${isLight ? 'bg-black/10 text-black/60' : 'bg-white/10 text-slate-300'}`}>
          {team.code}
        </span>
      )}
    </span>
  );
}
