import type { Project } from "@/data/site";

// Abstract placeholders (not screenshots). Set `image` in src/data/site.ts to replace them.
const stroke = "#3a466e";
const soft = "#1a2238";
const accent = "#3d9bff";

export default function ProjectVisual({ type }: { type: Project["visual"] }) {
  return (
    <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
      {type === "platform" && (
        <g>
          <rect x="60" y="50" width="270" height="190" rx="14" fill={soft} stroke={stroke} />
          <path d="M60 84h270" stroke={stroke} />
          {[80, 96, 112].map((x) => <circle key={x} cx={x} cy="67" r="4" fill={stroke} />)}
          <rect x="130" y="112" width="130" height="14" rx="7" fill={stroke} />
          <rect x="110" y="142" width="170" height="24" rx="6" fill="none" stroke={stroke} />
          <rect x="110" y="174" width="170" height="24" rx="6" fill={accent} />
          <path d="M330 145h40" stroke={accent} strokeWidth="2" strokeDasharray="5 5" />
          <rect x="370" y="112" width="66" height="66" rx="18" fill={soft} stroke={accent} />
          <text x="403" y="153" textAnchor="middle" fontSize="26" fill={accent} fontFamily="monospace">/</text>
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={140 + i * 22} cy="218" r="6" fill={i === 0 ? accent : stroke} />)}
        </g>
      )}
      {type === "ledger" && (
        <g>
          <rect x="70" y="45" width="340" height="210" rx="14" fill={soft} stroke={stroke} />
          <text x="94" y="80" fontSize="15" fill={accent} fontFamily="monospace">/record</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${104 + i * 36})`}>
              <path d="M94 -10h292" stroke={stroke} />
              <circle cx="104" cy="9" r="7" fill={i === 0 ? accent : stroke} />
              <rect x="124" y="4" width={130 - i * 14} height="10" rx="5" fill={stroke} />
              <rect x="326" y="4" width="60" height="10" rx="5" fill={i === 0 ? accent : stroke} />
            </g>
          ))}
        </g>
      )}
      {type === "notify" && (
        <g>
          <rect x="80" y="30" width="130" height="240" rx="22" fill={soft} stroke={stroke} />
          <rect x="122" y="42" width="46" height="8" rx="4" fill={stroke} />
          <rect x="94" y="70" width="102" height="46" rx="10" fill="none" stroke={accent} />
          <rect x="106" y="83" width="60" height="7" rx="3" fill={accent} />
          <rect x="106" y="97" width="76" height="7" rx="3" fill={stroke} />
          <path d="M210 93h60" stroke={accent} strokeWidth="2" strokeDasharray="5 5" />
          <rect x="270" y="60" width="150" height="180" rx="14" fill={soft} stroke={stroke} />
          <rect x="290" y="80" width="80" height="10" rx="5" fill={stroke} />
          <rect x="290" y="106" width="110" height="80" rx="8" fill="none" stroke={stroke} />
          <path d="m325 147 14 14 28-30" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="290" y="204" width="110" height="18" rx="6" fill={accent} />
        </g>
      )}
    </svg>
  );
}
