import { useEffect, useMemo, useState } from 'react';
import { CalendarClock } from 'lucide-react';

const WORLD_CUP_OPENING_UTC = Date.UTC(2026, 5, 11, 19, 0, 0);

function getTimeLeft() {
  const difference = WORLD_CUP_OPENING_UTC - Date.now();
  const totalSeconds = Math.max(0, Math.floor(difference / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, started: difference <= 0 };
}

export default function Countdown({ compact = false }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const localKickoff = useMemo(
    () =>
      new Intl.DateTimeFormat([], {
        dateStyle: 'full',
        timeStyle: 'short',
      }).format(new Date(WORLD_CUP_OPENING_UTC)),
    [],
  );

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    ['Days', timeLeft.days],
    ['Hours', timeLeft.hours],
    ['Minutes', timeLeft.minutes],
    ['Seconds', timeLeft.seconds],
  ];

  if (compact) {
    return (
      <div className="rounded-2xl border border-black/10 bg-[#d9d9d9] p-4 text-black">
        <p className="text-xs font-bold uppercase text-black/45">Kickoff countdown</p>
        <strong className="mt-2 block text-2xl font-bold">
          {timeLeft.started ? 'Tournament live' : `${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m`}
        </strong>
      </div>
    );
  }

  return (
    <section className="rounded-[2rem] border border-black/10 bg-[#d9d9d9] p-5 text-black shadow-2xl shadow-black/30">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#16ff84]/40 bg-[#16ff84]/10 text-black">
            <CalendarClock size={22} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase text-black/45">
              World Cup 2026 starts in
            </p>
            <h3 className="text-2xl font-bold text-black">
              Mexico City Opening Match
            </h3>
          </div>
        </div>
        <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-bold text-black/60">
          {localKickoff}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {units.map(([label, value]) => (
          <div
            className="rounded-2xl border border-black/10 bg-white p-4 text-center"
            key={label}
          >
            <strong className="block text-4xl font-bold tabular-nums text-black">
              {String(value).padStart(2, '0')}
            </strong>
            <span className="mt-1 block text-xs font-bold uppercase text-black/45">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
