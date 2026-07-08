export function Logo({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7" stroke="#9fb0ff" strokeWidth="1.2" />
      <ellipse
        cx="8"
        cy="8"
        rx="3.1"
        ry="7"
        stroke="#9fb0ff"
        strokeWidth="1.2"
      />
      <line
        x1="1.2"
        y1="8"
        x2="14.8"
        y2="8"
        stroke="#9fb0ff"
        strokeWidth="1.2"
      />
    </svg>
  );
}
