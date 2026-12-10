"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

// Tombol WhatsApp melayang, hanya tampil di mobile.
// Disembunyikan saat bagian Contact terlihat (supaya tidak dobel).
export default function FloatingWhatsApp() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setHide(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!site.whatsapp) return null;

  const text = encodeURIComponent("Halo RAMZSTORE, saya mau tanya soal pembuatan bot / website.");

  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat via WhatsApp"
      tabIndex={hide ? -1 : 0}
      className={`fixed right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-black shadow-lg shadow-black/40 transition duration-300 md:hidden ${
        hide ? "pointer-events-none translate-y-4 opacity-0" : "translate-y-0 opacity-100"
      }`}
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.5 9.5c.3 2 2.5 4.2 5 5l1.3-1.3-1.8-1-.8.6c-.8-.4-1.600-1.200-2-2l.6-.8-1-1.800-1.300 1.300Z" fill="currentColor" stroke="none" />
      </svg>
      Chat WhatsApp
    </a>
  );
}
