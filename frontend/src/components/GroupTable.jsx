import { GripVertical } from 'lucide-react';
import FlagShape from './FlagShape';

function TeamCell({ team, accentColor }) {
  return (
    <span className="flex min-w-0 items-center gap-3" title={team.name}>
      <FlagShape accentColor={accentColor} team={team} />
      <span className="min-w-0 truncate text-[17px] font-bold leading-none text-black">
        {team.name}
      </span>
    </span>
  );
}

export default function GroupTable({ rows, onReorder, accentColor = '#02E677' }) {
  const handleDragStart = (event, teamId) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('team-id', String(teamId));
    event.dataTransfer.setData('text/plain', String(teamId));
  };

  const handleDrop = (event, targetId) => {
    event.preventDefault();
    const sourceId =
      event.dataTransfer.getData('team-id') ||
      event.dataTransfer.getData('text/plain');
    onReorder(sourceId, targetId);
  };

  return (
    <div className="overflow-x-auto">
      <div className="grid min-w-[680px] grid-cols-[24px_34px_minmax(190px,1fr)_repeat(8,42px)] items-center gap-2 border-y border-black/10 px-6 py-4 text-[13px] font-bold uppercase tracking-normal text-[#777777]">
        <span />
        <span>#</span>
        <span>Team</span>
        <span>P</span>
        <span>W</span>
        <span>D</span>
        <span>L</span>
        <span>GF</span>
        <span>GA</span>
        <span>GD</span>
        <span>Pts</span>
      </div>

      {rows.map((row, index) => (
        <div
          className="grid min-h-[59px] min-w-[680px] cursor-grab grid-cols-[24px_34px_minmax(190px,1fr)_repeat(8,42px)] items-center gap-2 border-b border-black/10 px-6 py-3 text-[16px] font-bold text-black active:cursor-grabbing"
          style={{
            backgroundColor:
              index < 2
                ? `${accentColor}24`
                : index === 2
                  ? 'rgba(0,0,0,0.04)'
                  : 'transparent',
          }}
          draggable
          key={row.team.id}
          onDragOver={(event) => event.preventDefault()}
          onDragStart={(event) => handleDragStart(event, row.team.id)}
          onDrop={(event) => handleDrop(event, row.team.id)}
        >
          <GripVertical className="text-black/35" size={15} />
          <span className="font-bold text-[#777777]">{index + 1}</span>
          <TeamCell accentColor={accentColor} team={row.team} />
          <span>{row.P}</span>
          <span>{row.W}</span>
          <span>{row.D}</span>
          <span>{row.L}</span>
          <span>{row.GF}</span>
          <span>{row.GA}</span>
          <span className={row.GD > 0 ? 'text-emerald-700' : row.GD < 0 ? 'text-red-700' : ''}>
            {row.GD}
          </span>
          <span className="font-bold text-black">{row.Pts}</span>
        </div>
      ))}
    </div>
  );
}
