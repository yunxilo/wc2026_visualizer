export default function ModeToggle({ page, setPage }) {
  const items = [
    ['home', 'Home'],
    ['groups', 'Groups'],
    ['thirds', 'Third-Place Race'],
    ['bracket', 'Bracket'],
    ['real', 'Live Tracker'],
    ['dashboard', 'My Prediction'],
  ];

  return (
    <nav className="flex flex-wrap gap-2">
      {items.map(([key, label]) => (
        <button
          className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
            page === key
              ? 'border-[#16ff84]/70 bg-[#16ff84]/15 text-white'
              : 'border-white/10 bg-white/[0.03] text-white/55 hover:bg-white/10 hover:text-white'
          }`}
          key={key}
          type="button"
          onClick={() => setPage(key)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
