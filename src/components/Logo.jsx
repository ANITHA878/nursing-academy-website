export default function Logo({ variant = 'light', size = 'md' }) {
  const isLight = variant === 'light';
  const badgeSize =
    size === 'sm' ? 'h-10 w-12' : size === 'lg' ? 'h-14 w-[4.25rem]' : 'h-11 w-[3.4rem]';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[1.35rem]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex ${badgeSize} shrink-0 items-center justify-center rounded-xl border border-gold/75 bg-white px-1.5 py-1 shadow-[0_6px_18px_-6px_rgba(216,180,90,0.45)]`}
      >
        <img
          src="/images/adr-monogram-dark.png"
          alt="ADR Academy logo"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-bold tracking-wide ${
            isLight ? 'text-white' : 'text-royal'
          }`}
        >
          ADR <span className={isLight ? 'text-gold-light' : 'text-gold-dark'}>Academy</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isLight ? 'text-gold-soft/95' : 'text-charcoal-soft'
          }`}
        >
          Learn • Prepare • Excel
        </span>
      </span>
    </span>
  );
}
