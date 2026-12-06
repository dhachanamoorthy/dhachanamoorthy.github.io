"use client";

import { useEffect, useState } from "react";
import { portrait } from "@/content/portrait";

const WIDTH = Math.max(...portrait.map((r) => r.length));
const ROWS = portrait.map((r) => r.padEnd(WIDTH, " "));
const NOISE = "01#%@*+=:.<>/\\|{}[]$&";
const rnd = () => NOISE[Math.floor(Math.random() * NOISE.length)];
const SETTLED_BY = 2000; // ms until every cell has resolved

/**
 * ASCII portrait that "resolves" out of noise: every cell scrambles, then settles at a random
 * time sweeping from the centre outwards. Afterwards ~1% of cells occasionally re-scramble.
 * The final portrait is the initial state, so server-rendered HTML and reduced-motion users get
 * the static image. State is only set from timer/rAF callbacks.
 */
export default function AsciiPortrait({ className = "" }: { className?: string }) {
  const [lines, setLines] = useState<string[]>(ROWS);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cx = WIDTH / 2;
    const cy = ROWS.length / 2;
    const settleAt = ROWS.map((row) => new Array<number>(row.length).fill(0));
    ROWS.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const d = Math.hypot((x - cx) / cx, (y - cy) / cy) / 1.4;
        settleAt[y][x] = d * 1100 + Math.random() * 700;
      }
    });

    let stopped = false;
    let raf = 0;
    let start = 0;
    let last = 0;

    const frame = (t: number) => {
      if (stopped) return;
      if (!start) start = t;
      const el = t - start;
      if (t - last >= 40) {
        last = t;
        const idle = el > SETTLED_BY;
        setLines(
          ROWS.map((row, y) =>
            Array.from(row, (c, x) => {
              if (!idle && el < settleAt[y][x]) {
                return c === " " ? (Math.random() < 0.18 ? "." : " ") : rnd();
              }
              return idle && c !== " " && Math.random() < 0.01 ? rnd() : c;
            }).join(""),
          ),
        );
      }
      raf = requestAnimationFrame(frame);
    };

    const kickoff = setTimeout(() => {
      raf = requestAnimationFrame(frame);
    }, 0);

    return () => {
      stopped = true;
      clearTimeout(kickoff);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div role="img" aria-label="ASCII portrait of moorthy" className={`inline-block ${className}`}>
      <pre
        aria-hidden="true"
        className="m-0 whitespace-pre font-mono text-[6.5px] leading-[1.15] text-accent sm:text-[8px] md:text-[9px]"
      >
        {lines.join("\n")}
      </pre>
    </div>
  );
}
