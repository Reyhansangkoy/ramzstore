"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" onClick={() => setOpen(false)}><Logo /></a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm text-mute md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-white">{n.label}</a>
          ))}
        </nav>
        <button type="button" className="btn btn-ghost !px-3 !py-2 !text-sm md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-ink md:hidden">
          <div className="wrap flex flex-col py-2">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-mute hover:text-white">{n.label}</a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
