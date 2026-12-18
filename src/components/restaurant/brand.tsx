export function Brand() {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3 rounded-full focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
      aria-label="Dragon House home"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-primary font-display text-2xl font-semibold text-primary-foreground shadow-soft transition-transform duration-300 group-hover:-rotate-3">
        龍
      </span>
      <span className="min-w-0 leading-none">
        <span className="block font-display text-[1.35rem] font-semibold tracking-tight text-foreground">
          Dragon House
        </span>
        <span className="mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.24em] text-muted-foreground">
          Chinese Kitchen
        </span>
      </span>
    </a>
  );
}
