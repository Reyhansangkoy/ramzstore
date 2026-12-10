"use client";

import { useEffect } from "react";

export default function Reveal() {
  useEffect(() => {
    // Keeps the footer year current even if the site is not rebuilt.
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
