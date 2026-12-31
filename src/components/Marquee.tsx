import { tools, ui } from "@/lib/content";

function MarqueeItems() {
  return (
    <>
      {tools.map((tool) => (
        <span
          key={tool}
          className="display flex shrink-0 items-center gap-7 whitespace-nowrap px-4 text-[clamp(1.1rem,1.8vw,1.5rem)] tracking-[-0.03em] text-paper"
        >
          {tool}
          <span className="h-1 w-1 rounded-full bg-rasp" aria-hidden="true" />
        </span>
      ))}
    </>
  );
}

export function Marquee() {
  return (
    <section aria-label={ui.marqueeLabel} className="border-t border-line bg-ink py-5">
      <div className="marquee">
        <div className="marquee-track">
          <MarqueeItems />
        </div>
        <div className="marquee-track" aria-hidden="true">
          <MarqueeItems />
        </div>
      </div>
    </section>
  );
}
