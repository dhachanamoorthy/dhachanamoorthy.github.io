"use client";

import { useEffect, useState } from "react";

/** Types text out once. Renders the full text immediately for reduced-motion users and before hydration (SEO). */
export default function TypedText({ text, speed = 45 }: { text: string; speed?: number }) {
  const [count, setCount] = useState(text.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setCount(0);
      id = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(id);
      }, speed);
    }, 0);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [text, speed]);

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span aria-hidden="true" className="cursor" />
    </span>
  );
}
