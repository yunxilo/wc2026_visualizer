import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const leftNav = [
  { label: 'Track', view: 'real', x: 0, dotX: 18 },
  { label: 'Vote', view: 'vote', x: 67, dotX: 83 },
  { label: 'Predict', view: 'groups', x: 135, dotX: 160 },
];

const rightNav = [
  { label: 'AI', view: 'ai', x: 320, dotX: 328 },
  { label: 'Nations', view: 'nations', x: 365, dotX: 393 },
  { label: 'Bracket', view: 'bracket', x: 448, dotX: 478 },
];

const logoDotX = 252;

function WctLogo() {
  return (
    <svg
      aria-hidden="true"
      className="h-[29px] w-[71px]"
      fill="none"
      viewBox="216 19 71 30"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M244.4 26.56L238.16 46H222.92L216.6 26.56L225.28 26.52V28.52H223.4V44H229.96L226.8 26.56H234.16L231 44H237.6V28.52H235.76V26.52L244.4 26.56ZM262.856 28.56H255.416V44H266.976V46H254.976L247.616 35.92L255.216 26.56H267.056V33.92L262.856 28.56ZM284.552 25.48H286.152V29.52H284.552V28.56H281.072L276.792 42.96H282.832L275.272 47.88V28.56H271.872V29.52H270.272V25.48H271.872V26.56H275.272V19.36L281.032 26.56H284.552V25.48Z"
        fill="white"
      />
    </svg>
  );
}

function ActiveDot() {
  return (
    <span
      aria-hidden="true"
      className="block h-[8px] w-[8px] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.72)]"
    />
  );
}

function DesktopActiveDot({ activeView }) {
  const activeItem =
    activeView === 'home'
      ? { dotX: logoDotX }
      : [...leftNav, ...rightNav].find((item) => item.view === activeView);

  if (!activeItem) return null;

  return (
    <span
      aria-hidden="true"
      className="absolute top-[55px] block h-[8px] w-[8px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.66)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      style={{ transform: `translate3d(${activeItem.dotX - 4}px, 0, 0)` }}
    />
  );
}

function NavButton({ item, activeView, setActiveView, onDone, mobile = false }) {
  const active = activeView === item.view;

  if (mobile) {
    return (
      <button
        className="flex items-center justify-between px-2 py-2 text-left text-[14px] font-normal text-white"
        type="button"
        onClick={() => {
          setActiveView(item.view);
          onDone?.();
        }}
      >
        {item.label}
        {active && <ActiveDot />}
      </button>
    );
  }

  return (
    <button
      className="absolute top-[31px] text-left text-[14px] font-normal leading-none tracking-normal text-white/85 transition hover:text-white"
      style={{ left: `${item.x}px` }}
      type="button"
      onClick={() => {
        setActiveView(item.view);
        onDone?.();
      }}
    >
      {item.label}
    </button>
  );
}

export default function Navbar({ activeView, setActiveView }) {
  const [open, setOpen] = useState(false);
  const allNav = [...leftNav, ...rightNav];

  return (
    <header className="sticky top-0 z-50 -mx-4 h-[86px] bg-black sm:-mx-6 lg:-mx-8">
      <nav className="relative mx-auto hidden h-[58px] w-[507px] md:block">
        <DesktopActiveDot activeView={activeView} />

        {leftNav.map((item) => (
          <NavButton
            activeView={activeView}
            item={item}
            key={item.label}
            setActiveView={setActiveView}
          />
        ))}

        <button
          className="absolute left-[216px] top-[19px]"
          type="button"
          onClick={() => {
            setActiveView('home');
            setOpen(false);
          }}
        >
          <WctLogo />
        </button>

        {rightNav.map((item) => (
          <NavButton
            activeView={activeView}
            item={item}
            key={item.label}
            setActiveView={setActiveView}
          />
        ))}
      </nav>

      <nav className="relative flex h-[86px] items-center justify-center px-6 md:hidden">
        <button
          type="button"
          onClick={() => {
            setActiveView('home');
            setOpen(false);
          }}
        >
          <WctLogo />
        </button>
        <button
          className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-white"
          type="button"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="mx-4 grid gap-1 rounded-b-2xl bg-black pb-5 md:hidden">
          {allNav.map((item) => (
            <NavButton
              activeView={activeView}
              item={item}
              key={item.label}
              mobile
              setActiveView={setActiveView}
              onDone={() => setOpen(false)}
            />
          ))}
        </div>
      )}
    </header>
  );
}
