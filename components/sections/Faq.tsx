"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { faqSection } from "@/lib/content";
import { Reveal } from "../Reveal";

export function Faq() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0); // first item open by default

  return (
    <section
      id="faq"
      className="border-t border-white/[0.06] px-6 py-[clamp(88px,14vw,150px)]"
    >
      <div className="mx-auto max-w-[820px]">
        <Reveal className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-300">
          {faqSection.kicker}
        </Reveal>
        <Reveal>
          <h2 className="mb-[clamp(28px,5vw,44px)] mt-5 text-[clamp(28px,4.6vw,52px)] font-light leading-[1.05] tracking-[-0.02em]">
            {faqSection.title}
          </h2>
        </Reveal>

        <div>
          {faqSection.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-t border-white/10">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-1 py-[22px] text-left text-[clamp(16px,2.2vw,20px)] font-normal text-paper"
                  >
                    <span>{f.q}</span>
                    <span
                      aria-hidden
                      className={`shrink-0 font-mono text-[22px] leading-none text-cobalt-300 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mb-6 pl-1 pr-10 text-[15.5px] leading-[1.6] text-muted">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}
