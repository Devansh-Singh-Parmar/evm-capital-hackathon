"use client";

import { useEffect, useState } from "react";
import { EVENT_START_ISO } from "@/lib/content";

type Parts = { d: number; h: number; m: number; s: number };

function diff(target: number): Parts {
  let ms = Math.max(0, target - Date.now());
  const d = Math.floor(ms / 86400000);
  ms -= d * 86400000;
  const h = Math.floor(ms / 3600000);
  ms -= h * 3600000;
  const m = Math.floor(ms / 60000);
  ms -= m * 60000;
  const s = Math.floor(ms / 1000);
  return { d, h, m, s };
}

/** Live countdown to EVENT_START_ISO. Shows "--" until mounted / if unset. */
export function Countdown() {
  const target = Date.parse(EVENT_START_ISO);
  const valid = !Number.isNaN(target);
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    if (!valid) return;
    setParts(diff(target));
    const id = setInterval(() => setParts(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target, valid]);

  const pad = (n?: number) => (n === undefined ? "--" : String(n).padStart(2, "0"));
  const cells: [string, number | undefined, boolean][] = [
    ["days", parts?.d, false],
    ["hrs", parts?.h, false],
    ["min", parts?.m, false],
    ["sec", parts?.s, true],
  ];

  return (
    <div
      role="timer"
      aria-label="countdown to the event"
      className="flex items-end gap-[clamp(12px,2.4vw,22px)] font-mono"
    >
      {cells.map(([label, val, accent], i) => (
        <div key={label} className="flex items-center gap-[clamp(12px,2.4vw,22px)]">
          {i > 0 && (
            <span className="text-[clamp(24px,4vw,36px)] leading-[1.1] text-[#3a3f4c]">
              :
            </span>
          )}
          <div className="flex flex-col gap-1.5">
            <span
              className={`text-[clamp(30px,5.2vw,46px)] font-medium leading-none tabular-nums ${
                accent ? "text-cobalt-200" : ""
              }`}
            >
              {pad(val)}
            </span>
            <span className="text-[10.5px] uppercase tracking-[0.18em] text-faint">
              {label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
