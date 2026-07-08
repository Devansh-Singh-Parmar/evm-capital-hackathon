"use client";

import { nav, APPLY_URL, site } from "@/lib/content";
import { ApplyButton } from "./ApplyButton";
import { Logo } from "./Logo";

export function Nav() {
  return (
    <nav
      aria-label="primary"
      className="fixed left-1/2 top-4 z-[100] w-[min(720px,calc(100vw-20px))] -translate-x-1/2"
    >
      <div className="flex items-center gap-[clamp(8px,3vw,20px)] rounded-full border border-white/[0.09] bg-[rgba(14,16,22,0.72)] py-[9px] pl-5 pr-[9px] shadow-[0_10px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md">
        <a
          href="#top"
          aria-label="evm home"
          className="flex items-center gap-[9px] text-[17px] font-medium tracking-[-0.01em] text-paper hover:text-paper"
        >
          <Logo />
          {site.brand}
        </a>

        <div className="flex-1" />

        {nav.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className="whitespace-nowrap text-[14.5px] text-[#9aa0ad] hover:text-paper"
          >
            {n.label}
          </a>
        ))}

        <ApplyButton
          href={APPLY_URL}
          size="sm"
          ariaLabel="apply to the hackathon"
        >
          {site.cta}
        </ApplyButton>
      </div>
    </nav>
  );
}
