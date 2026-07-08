# EVM Capital Hackathon — Event Site

A single-page, cobalt-blue / dithered-glow event site for the **EVM Capital
Hackathon** (a 24-hour overnight hackathon at LocalHost HQ, Bengaluru). This is
a faithful rebuild of the "evm hackathon" Claude Design, ported to Next.js (App
Router) + TypeScript + Tailwind CSS + Framer Motion. Static, no backend.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

---

## ⚠️ Fill / confirm these before launch

Everything editable lives in one file: **[`lib/content.ts`](lib/content.ts)**.
Search it for `{{` to jump between the remaining placeholders.

| Placeholder | Where (in `lib/content.ts`) | What to put |
|---|---|---|
| `{{TRACK_PRIZE}}` (×4) | `tracksSection.tracks[]` | Per-track prize |
| `{{TOTAL_PRIZE}}` | `tracksSection.prizePool` | e.g. `$25,000` |
| `{{TEAM_SIZE}}` | `faqSection.items[]` ("do i need a team?") | Max team size, e.g. `4` |
| `{{JUDGING_CRITERIA}}` | `faqSection.items[]` ("how are winners chosen?") | Judging detail |

**Also confirm (these carry the design's default values, not confirmed facts):**

- `EVENT_START_ISO` = `2026-07-18T09:00:00+05:30` and `site.dateLabel` = `18–19 july`.
  The Luma page had not published a firm date — **verify** and update both
  (`EVENT_START_ISO` drives the live countdown).
- `scheduleSection.items[]` — the run-of-show times are sensible defaults for a
  24h overnight event; adjust to the real agenda.
- `sponsors[]` — `northwind`, `ledgerworks`, etc. are **placeholder names** from
  the design. Swap for real partners.
- Footer social URLs (`x.com/evm_capital`, `linkedin.com/company/evmcapital`,
  `www.evm.capital`) — confirm these are correct.
- `components/sections/Footer.tsx` → `YEAR` — static copyright year.

### ✅ Confirmed from Luma (source of truth)
- **Apply / CTA link:** <https://luma.com/no8xhlna> — set once in `APPLY_URL`,
  used by every "apply" button.
- 24-hour hackathon at **LocalHost HQ, Koramangala, Bengaluru**, applications
  reviewed (limited capacity), wallet token-ownership verification on apply.

---

## Note on the dither artwork

The original design used two raster assets (`hero-dither.png`,
`band-dither.png`). Both exceed the design MCP's 256 KiB per-file fetch cap, so
they couldn't be pulled intact. Instead, that cobalt "glow-from-the-top +
halftone dither" look is **recreated procedurally** in
[`components/effects/DitherArt.tsx`](components/effects/DitherArt.tsx) using a
CSS gradient + halftone dot pattern + SVG fractal-noise grain — scalable, tiny,
and crisp at any DPI. To use real PNGs instead, drop them in `/public` and swap
`<DitherArt />` for an `<img>` in `Hero.tsx` / `FinalCta.tsx`.

## Structure

```
app/
  layout.tsx        fonts (General Sans / Instrument Serif / IBM Plex Mono) + metadata
  page.tsx          section order
  globals.css       base, dotted-grid + cobalt-panel utilities, reduced-motion
lib/content.ts      ← ALL editable content + placeholders
components/
  effects/          Backdrop (dotted grid), CursorGlow, DitherArt
  sections/         Hero, About, Tracks, Schedule, Sponsors, Faq, FinalCta, Footer
  Nav, Marquee, Countdown, Reveal, ApplyButton, Logo
```

## Motion & accessibility
Floating pill nav, cobalt cursor glow, staggered scroll reveals, word-by-word
serif reveal (About), live countdown, glow-on-hover track cards, an animated
timeline line-draw, two marquees, and an accordion FAQ. All heavy motion is
disabled under `prefers-reduced-motion`; CTAs are keyboard-focusable with
visible focus rings, and the countdown/decorative layers are `aria-hidden`.
