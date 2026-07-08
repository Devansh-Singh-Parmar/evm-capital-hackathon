"use client";

import { finalCta, APPLY_URL } from "@/lib/content";
import { Reveal } from "../Reveal";
import { ApplyButton } from "../ApplyButton";
import { DitherArt } from "../effects/DitherArt";

export function FinalCta() {
  return (
    <section className="px-6 pb-[clamp(80px,10vw,120px)]">
      <Reveal
        y={28}
        className="cobalt-panel relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px] border border-white/[0.09]"
      >
        {/* dithered band across the top */}
        <DitherArt
          id="band-dither"
          className="pointer-events-none absolute left-0 top-0 h-3/5 w-full opacity-50 mix-blend-screen"
        />
        <div className="relative px-7 py-[clamp(56px,9vw,100px)] text-center">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-100">
            {finalCta.kicker}
          </div>
          <h2 className="mx-auto mt-5 max-w-[15ch] text-[clamp(34px,6vw,68px)] font-light leading-[1.02] tracking-[-0.025em] text-paper">
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] text-base leading-[1.55] text-[rgba(230,233,240,0.78)]">
            {finalCta.body}
          </p>
          <div className="mt-[34px] flex flex-wrap items-center justify-center gap-x-[22px] gap-y-4">
            <ApplyButton
              href={APPLY_URL}
              variant="light"
              ariaLabel="apply to the hackathon"
            >
              {finalCta.primary}
            </ApplyButton>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[15px] text-[#dfe4ff]"
            >
              {finalCta.secondary}{" "}
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
