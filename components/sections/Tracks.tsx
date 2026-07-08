"use client";

import { motion } from "framer-motion";
import { tracksSection } from "@/lib/content";
import { Reveal, RevealItem } from "../Reveal";

export function Tracks() {
  const { kicker, title, tracks, prizePool, prizeNote } = tracksSection;

  return (
    <section
      id="tracks"
      className="px-6 pb-[clamp(88px,14vw,150px)] pt-[clamp(20px,4vw,40px)]"
    >
      <div className="mx-auto max-w-[1120px]">
        <Reveal className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-300">
          {kicker}
        </Reveal>
        <Reveal>
          <h2 className="mb-[clamp(36px,6vw,56px)] mt-5 text-[clamp(28px,4.6vw,52px)] font-light leading-[1.05] tracking-[-0.02em]">
            {title}
          </h2>
        </Reveal>

        <Reveal
          stagger
          className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]"
        >
          {tracks.map((t) => (
            <RevealItem key={t.tag} y={28}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="cobalt-panel group relative h-full overflow-hidden rounded-[26px] border border-white/[0.09] px-6 pb-7 pt-[26px] transition-[box-shadow,border-color] duration-300 hover:border-cobalt-300/45 hover:shadow-[0_24px_60px_-22px_rgba(66,99,235,0.6)]"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-100">
                  {t.tag}
                </div>
                <h3 className="mt-14 text-[clamp(21px,2.4vw,26px)] font-normal tracking-[-0.01em] text-paper">
                  {t.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.5] text-[rgba(230,233,240,0.72)]">
                  {t.body}
                </p>
                <div className="mt-[22px] border-t border-white/[0.14] pt-4 font-mono text-xs text-[#dfe4ff]">
                  prize&nbsp;&nbsp;{t.prize}
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal>
          <div className="mt-[26px] flex flex-wrap items-center gap-x-[18px] gap-y-2.5 font-mono text-[13px] text-muted">
            <span className="text-[#c3c8d2]">total prize pool&nbsp;&nbsp;{prizePool}</span>
            <span className="text-hush">/</span>
            <span>{prizeNote}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
