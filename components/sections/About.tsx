"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { about } from "@/lib/content";
import { Reveal } from "../Reveal";

export function About() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.055 } },
  };
  const word: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.62, ease: [0.2, 0.7, 0.2, 1] },
    },
  };

  return (
    <section id="about" className="px-6 py-[clamp(88px,14vw,150px)]">
      <div className="mx-auto max-w-[1000px]">
        <Reveal className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-300">
          {about.kicker}
        </Reveal>

        <motion.h2
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-70px" }}
          className="mt-[26px] text-balance font-serif text-[clamp(32px,5.6vw,64px)] font-normal leading-[1.08] tracking-[-0.01em]"
        >
          {about.headline.map((w, i) => (
            <motion.span
              key={i}
              variants={word}
              className={`mr-[0.26em] inline-block ${
                w.accent ? "text-cobalt-300" : ""
              }`}
            >
              {w.t}
            </motion.span>
          ))}
        </motion.h2>

        <Reveal>
          <p className="mt-[34px] max-w-[560px] text-[clamp(16px,2vw,18px)] leading-[1.6] text-muted">
            {about.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
