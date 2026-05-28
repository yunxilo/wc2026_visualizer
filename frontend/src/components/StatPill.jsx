export default function StatPill({ children }) {
  return (
    <div className="h-[58px] w-[min(382px,calc(100vw-48px))] bg-[linear-gradient(100deg,#02E677_0%,#63FFDA_16%,#AB49BA_32%,#F06292_50%,#FF1844_69%,#FC4003_80%,#2F7484_91%,#C6FF02_100%)] p-[2px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] [border-radius:10px_0_10px_0]">
      <div className="flex h-full w-full items-center justify-center bg-white px-[14px] [border-radius:8px_0_8px_0]">
        <span className="truncate text-[18px] font-bold leading-none text-black sm:text-[20px]">
          {children}
        </span>
      </div>
    </div>
  );
}
