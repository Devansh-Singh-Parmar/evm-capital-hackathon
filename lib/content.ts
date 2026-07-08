export const APPLY_URL = "https://luma.com/no8xhlna";

/**
 * Event start in ISO-8601 with IST offset (+05:30) — drives the live
 * countdown. This value comes from the design's default. Luma had not
 * published a firm date, so CONFIRM this before launch.
 */
export const EVENT_START_ISO = "2026-07-18T09:00:00+05:30";

export const site = {
  brand: "evm",
  eventName: "evm.capital hackathon",
  cityTag: "bangalore",
  // Human-readable date shown in hero, ticker, schedule.
  dateLabel: "18–19 july", // CONFIRM against Luma
  locationShort: "localhost hq • koramangala, bengaluru",
  hero: {
    kicker: "// evm.capital hackathon • bangalore",
    // Rendered across three lines in the hero.
    headline: ["twenty-four hours", "to build what", "comes next."],
    sub: "evm capital's overnight hackathon gathers india's sharpest builders, founders, and hackers at localhost hq. one room, one relentless sprint, real capital on the line.",
    frameLabel: "// 24h • onchain",
    frameWord: "build.",
    frameUrl: "evm.capital/hackathon",
  },
  cta: "apply",
};

/** Scrolling ticker strip segments (rendered between glyphs). */
export const ticker = [
  "build on evm",
  "{{DATE}}", // replaced with dateLabel at render
  "bengaluru",
  "24 hours",
  "localhost hq",
  "apply",
];

export const about = {
  kicker: "// the build phase",
  // Serif headline, revealed word-by-word. `accent: true` tints cobalt.
  headline: [
    { t: "we" },
    { t: "back" },
    { t: "the" },
    { t: "builders", accent: true },
    { t: "the" },
    { t: "rest" },
    { t: "of" },
    { t: "the" },
    { t: "world" },
    { t: "hasn't" },
    { t: "found", accent: true },
    { t: "yet.", accent: true },
  ],
  body: "this is a working session, not a spectator sport. spend 24 hours turning a rough idea into something real, alongside people who ship. the strongest teams walk out with capital and a direct line to the evm desk.",
};

export const tracksSection = {
  kicker: "// tracks & prizes",
  title: "pick a lane. build something worth backing.",
  // Per-track prize is a placeholder until announced.
  tracks: [
    {
      tag: "// track 01",
      title: "onchain infra",
      body: "protocols, tooling, and rails that make evm chains faster and safer to build on.",
      prize: "₹30,000",
    },
    {
      tag: "// track 02",
      title: "consumer & social",
      body: "apps real people want to use — wallets, payments, games, and social that feel effortless.",
      prize: "₹20,000",
    },
    {
      tag: "// track 03",
      title: "ai × onchain",
      body: "agents, automation, and intelligence that live natively onchain.",
      prize: "₹15,000",
    },
    {
      tag: "// track 04",
      title: "wildcard",
      body: "anything that makes us ask 'how did no one build this yet?'",
      prize: "₹10,000",
    },
  ],
  prizePool: "₹1,75,000",
  prizeNote:
    "plus a fast-track to evm capital's investment desk for standout teams.",
};

export const scheduleSection = {
  kicker: "// schedule",
  title: "one day, from doors to demos.",
  items: [
    { time: "09:00", label: "doors open · check-in" },
    { time: "10:30", label: "kickoff & team formation" },
    { time: "11:00", label: "hacking begins" },
    { time: "19:00", label: "dinner & mentor hours" },
    { time: "00:00", label: "midnight fuel" },
    { time: "08:00", label: "submissions close" },
    { time: "10:30", label: "demos, judging & awards" },
  ],
};

export const sponsors = [
  "easyEDA",
  "elevenlabs",
  "something something",
  "something something",
  "hexstack",
  "0xfoundry",
];

export const faqSection = {
  kicker: "// faq",
  title: "the essentials.",
  items: [
    {
      q: "who can apply?",
      a: "builders, founders, designers, and hackers of every level. students and pros alike. applications are reviewed since capacity is limited.",
    },
    {
      q: "how much does it cost?",
      a: "free to attend once you're approved. food, caffeine, and a place to build are on us for the full 24 hours.",
    },
    {
      q: "do i need a team?",
      a: "come solo or with a crew of up to 3. we'll help solo builders find teammates at kickoff.",
    },
    {
      q: "what should i bring?",
      a: "your laptop, charger, and a valid id. it's an overnight build, so pack whatever keeps you sharp.",
    },
    {
      q: "is it really 24 hours straight?",
      a: "yes. doors open in the morning, we hack through the night, and demo the next day. sleep is optional btw.",
    },
    {
      q: "how are winners chosen?",
      a: "a panel scores on ambition, execution, and craft. top teams pitch live before awards. {{JUDGING_CRITERIA}}.",
    },
  ],
};

export const finalCta = {
  kicker: "// applications reviewed • limited capacity",
  title: "ready to build for 24 hours?",
  body: "apply now and join india's sharpest builders, founders, and hackers at localhost hq.",
  primary: "apply",
  secondary: "view on luma",
};

export const footer = {
  blurb:
    "we back builders and projects with early capital and long-term conviction.",
  columns: [
    {
      title: "event",
      links: [
        { label: "tracks", href: "#tracks" },
        { label: "schedule", href: "#schedule" },
        { label: "faq", href: "#faq" },
        { label: "apply", href: APPLY_URL },
      ],
    },
    {
      title: "social",
      links: [
        { label: "x / twitter", href: "https://x.com/evm_capital" },
        { label: "linkedin", href: "https://linkedin.com/company/evmcapital" },
        { label: "evm.capital", href: "https://www.evm.capital" },
      ],
    },
  ],
  legal: "evm capital • localhost hq, bengaluru",
  tagline: "made for builders",
};

export const nav = [
  { label: "about", href: "#about" },
  { label: "schedule", href: "#schedule" },
];
