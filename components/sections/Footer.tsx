import { footer, site } from "@/lib/content";
import { Logo } from "../Logo";

const YEAR = 2026; // static build stamp; bump if the event slips to a new year

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-6 py-[clamp(44px,7vw,72px)]">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-start justify-between gap-x-10 gap-y-7">
        <div className="max-w-[340px]">
          <div className="flex items-center gap-[9px] text-lg font-medium text-paper">
            <Logo size={17} />
            {site.brand}
          </div>
          <p className="mt-4 text-sm leading-[1.55] text-faint">{footer.blurb}</p>
        </div>

        <div className="flex flex-wrap gap-[clamp(32px,6vw,72px)]">
          {footer.columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-hush">
                {col.title}
              </span>
              {col.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-[14.5px] text-[#9aa0ad] hover:text-paper"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-[clamp(36px,6vw,56px)] flex max-w-[1120px] flex-wrap justify-between gap-x-5 gap-y-2.5 border-t border-white/[0.06] pt-[22px] font-mono text-xs text-hush">
        <span>© {YEAR} {footer.legal}</span>
        <span>{footer.tagline}</span>
      </div>
    </footer>
  );
}
