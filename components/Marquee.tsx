import { ticker, site } from "@/lib/content";
export function Marquee() {
  const items = ticker.map((t) => (t === "{{DATE}}" ? site.dateLabel : t));

  const Row = () => (
    <div className="flex shrink-0">
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`px-[26px] ${it === "apply" ? "text-cobalt-100" : ""}`}
          >
            {it}
          </span>
          <span className="text-cobalt" aria-hidden>
            •
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-white/[0.08] bg-cobalt/[0.03] py-4"
    >
      <div className="flex w-max animate-marquee font-mono text-sm tracking-[0.06em] text-muted">
        <Row />
        <Row />
      </div>
    </div>
  );
}
