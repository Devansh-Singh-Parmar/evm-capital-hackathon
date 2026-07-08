import { sponsors } from "@/lib/content";
import { Reveal } from "../Reveal";

export function Sponsors() {
  const Row = ({ hidden = false }: { hidden?: boolean }) => (
    <div
      aria-hidden={hidden || undefined}
      className="flex items-center gap-[clamp(40px,6vw,80px)] pr-[clamp(40px,6vw,80px)]"
    >
      {sponsors.map((name, i) => (
        <span
          key={i}
          className="whitespace-nowrap text-[clamp(18px,2.4vw,26px)] font-medium tracking-[-0.01em] text-[#5a5f6c] grayscale"
        >
          {name}
        </span>
      ))}
    </div>
  );

  return (
    <section className="border-t border-white/[0.06] py-[clamp(56px,9vw,90px)]">
      <div className="mx-auto mb-[34px] max-w-[1120px] px-6">
        <Reveal className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-300">
          // backed by • partners tbd
        </Reveal>
      </div>
      <div className="marquee-mask relative overflow-hidden">
        <div className="flex w-max animate-marquee-slow items-center">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
