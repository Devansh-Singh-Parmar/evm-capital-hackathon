"use client";

import { site, APPLY_URL } from "@/lib/content";
import { Reveal } from "../Reveal";
import { Countdown } from "../Countdown";
import { ApplyButton } from "../ApplyButton";
import { DitherArt } from "../effects/DitherArt";

export function Hero() {
  return (
    <section
      id="top"
      className="px-6 pb-[clamp(60px,9vw,96px)] pt-[clamp(120px,18vh,180px)]"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-wrap items-center gap-[clamp(40px,6vw,72px)]">
          {/* ── left column ── */}
          <div className="min-w-[320px] flex-1">
            <Reveal
              delay={0}
              className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-300"
            >
              {site.hero.kicker}
            </Reveal>

            <Reveal delay={0.09}>
              <h1 className="mt-[22px] text-balance text-[clamp(40px,7.2vw,84px)] font-light leading-[1.0] tracking-[-0.025em]">
                {site.hero.headline.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-[26px] max-w-[520px] text-[clamp(16px,2.1vw,19px)] leading-[1.55] text-muted">
                {site.hero.sub}
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-[30px] flex flex-wrap gap-x-[22px] gap-y-2 font-mono text-[13px] text-[#c3c8d2]">
                <span>{site.dateLabel}</span>
                <span className="text-hush">/</span>
                <span>{site.locationShort}</span>
              </div>
            </Reveal>

            <Reveal delay={0.32} className="mt-7">
              <Countdown />
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-[34px] flex flex-wrap items-center gap-x-6 gap-y-[18px]">
                <ApplyButton href={APPLY_URL} ariaLabel="apply to the hackathon">
                  {site.cta}
                </ApplyButton>
                <a
                  href="https://www.evm.capital/?utm_source=hackathon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[15px] text-[#9aa0ad] hover:text-paper"
                >
                  community{" "}
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* ── right column: browser frame ── */}
          <Reveal delay={0.22} y={30} className="min-w-[300px] flex-1">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f16] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(66,99,235,0.06)]">
              {/* chrome bar */}
              <div className="flex h-[42px] items-center gap-3 border-b border-white/[0.07] bg-[#0f1219] px-3.5">
                <div className="flex gap-[7px]">
                  <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]" />
                  <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]" />
                  <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]" />
                </div>
                <div className="flex-1 rounded-lg bg-white/5 px-3 py-[5px] text-center font-mono text-xs text-[#7a8090]">
                  {site.hero.frameUrl}
                </div>
              </div>
              {/* art */}
              <div className="relative aspect-[5/4]">
                <DitherArt id="hero-dither" className="absolute inset-0" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                  <span className="font-serif text-[clamp(48px,9vw,86px)] leading-[0.9] text-paper [text-shadow:0_4px_40px_rgba(11,12,16,0.6)]">
                    {site.hero.frameWord}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cobalt-100">
                    {site.hero.frameLabel}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
