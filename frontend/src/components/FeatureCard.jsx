export default function FeatureCard({ icon, title, children }) {
  return (
    <article className="rounded-3xl border border-[#263244]/80 bg-[#111827]/70 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#16ff84]/40 bg-[#16ff84]/10 text-white">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-[#F8FAFC]">{title}</h3>
      <p className="mt-2 text-sm font-medium leading-6 text-[#94A3B8]">{children}</p>
    </article>
  );
}
