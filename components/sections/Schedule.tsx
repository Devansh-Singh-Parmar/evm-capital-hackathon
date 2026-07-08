"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { scheduleSection, site } from "@/lib/content";
import { Reveal, RevealItem } from "../Reveal";

export function Schedule() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="schedule"
      className="border-t border-white/[0.06] px-6 py-[clamp(88px,14vw,150px)]"
    >
      <div className="mx-auto max-w-[820px]">
        <Reveal className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-300">
          {scheduleSection.kicker}
        </Reveal>
        <Reveal>
          <h2 className="mb-2 mt-5 text-[clamp(28px,4.6vw,52px)] font-light leading-[1.05] tracking-[-0.02em]">
            {scheduleSection.title}
          </h2>
        </Reveal>
        <Reveal>
          <div className="mb-[clamp(36px,6vw,52px)] font-mono text-xs text-faint">
            day one → day two • {site.dateLabel}
          </div>
        </Reveal>

        <div ref={ref} className="relative pl-[38px]">
          {/* animated draw line */}
          <motion.div
            aria-hidden
            style={{
              scaleY: reduce ? 1 : scaleY,
              transformOrigin: "top",
              background:
                "linear-gradient(#4263EB,#2f47b0 60%,rgba(47,71,176,0))",
            }}
            className="absolute bottom-1.5 left-1.5 top-1.5 w-0.5"
          />

          <Reveal stagger className="">
            {scheduleSection.items.map((s, i) => (
              <RevealItem key={i} y={20}>
                <div className="relative pb-[clamp(28px,4vw,38px)]">
                  <span
                    aria-hidden
                    className="absolute -left-[38px] top-[3px] h-3.5 w-3.5 rounded-full border-2 border-ink bg-cobalt shadow-[0_0_0_3px_rgba(66,99,235,0.25),0_0_16px_rgba(66,99,235,0.6)]"
                  />
                  <div className="font-mono text-[13px] tracking-[0.04em] text-cobalt-200">
                    {s.time}
                  </div>
                  <div className="mt-1.5 text-[clamp(17px,2.2vw,20px)] font-normal text-paper">
                    {s.label}
                  </div>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
