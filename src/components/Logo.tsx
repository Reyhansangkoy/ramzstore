import { site } from "@/data/site";

// Logo files live in /public/brand/.
export default function Logo({ full = false }: { full?: boolean }) {
  if (full) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/brand/logo.png" alt={`${site.brand} Development Studio`} className="h-auto w-56" />;
  }
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/mark.png" alt="" className="h-8 w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/wordmark.png" alt={site.brand} className="h-3.5 w-auto" />
    </span>
  );
}
