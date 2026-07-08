export function DitherArt({
  id,
  className = "",
}: {
  id: string;
  className?: string;
}) {
  return (
    <div aria-hidden className={`relative overflow-hidden ${className}`}>
      {/* 1 · cobalt glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(125% 95% at 50% -12%, #7f97ff 0%, #4263EB 16%, #2f47b0 38%, #16193a 68%, #0B0C10 100%)",
        }}
      />
      {/* 2 · halftone dots */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(11,12,16,0.92) 1.1px, transparent 1.4px)",
          backgroundSize: "6px 6px",
          WebkitMaskImage:
            "radial-gradient(125% 95% at 50% -12%, #000 4%, transparent 74%)",
          maskImage:
            "radial-gradient(125% 95% at 50% -12%, #000 4%, transparent 74%)",
          mixBlendMode: "multiply",
        }}
      />
      {/* 3 · grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16] mix-blend-overlay"
        preserveAspectRatio="none"
      >
        <filter id={id}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </div>
  );
}
