export default function CTAButton({
  children,
  icon,
  onClick,
  variant = 'primary',
  type = 'button',
}) {
  const styles =
    variant === 'primary'
      ? 'bg-[linear-gradient(100deg,#02E677_0%,#63FFDA_16%,#AB49BA_33%,#F06292_50%,#FF1844_68%,#FC4003_80%,#2F7484_91%,#C6FF02_100%)] text-black shadow-[0_4px_4px_rgba(0,0,0,0.25)]'
      : 'border border-white bg-transparent text-white';

  return (
    <button
      className={`inline-flex min-h-[59px] min-w-[280px] items-center justify-center gap-3 rounded-[8px] px-7 py-4 text-[15px] font-bold transition hover:opacity-90 sm:min-w-[386px] ${styles}`}
      type={type}
      onClick={onClick}
    >
      {children}
      {icon}
    </button>
  );
}
