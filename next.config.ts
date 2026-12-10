import type { NextConfig } from "next";

// Tanpa static export, supaya API route /api/contact jalan di Vercel.
const config: NextConfig = {
  images: { unoptimized: true },
};

export default config;
