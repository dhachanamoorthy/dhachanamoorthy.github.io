"use client";

// No React state: the label is switched by CSS from <html data-theme>, so server and client markup match.
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle light/dark theme"
      className="rounded border border-line px-2 py-1 text-xs text-muted hover:border-accent hover:text-accent"
    >
      <span className="theme-label-dark">[light]</span>
      <span className="theme-label-light">[dark]</span>
    </button>
  );
}
