const marks = {
  pcb: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="46" y="26" width="148" height="108" />
      <circle cx="76" cy="56" r="7" />
      <circle cx="164" cy="56" r="7" />
      <circle cx="76" cy="104" r="7" />
      <circle cx="164" cy="104" r="7" />
      <path d="M83 56h28M129 56h28M76 63v34M164 63v34" />
    </g>
  ),
  enclosure: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="50" y="32" width="140" height="96" />
      <path d="M50 56h140" />
      <circle cx="120" cy="44" r="3.5" />
      <path d="M78 80h84M78 96h52" />
    </g>
  ),
  dfm: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="68" y="36" width="104" height="72" />
      <path d="M68 128h104M68 122v12M172 122v12" />
      <path d="M86 54h18M86 54v18M150 72h18M150 72v18" />
    </g>
  ),
  prototype: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="36" y="28" width="168" height="104" />
      <rect x="74" y="50" width="86" height="54" />
      <path d="M148 74h38l16-20" />
      <circle cx="202" cy="50" r="3.5" />
    </g>
  ),
  "business-automation": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="36" y="58" width="44" height="44" rx="6" />
      <rect x="98" y="58" width="44" height="44" rx="6" />
      <rect x="160" y="58" width="44" height="44" rx="6" />
      <path d="M80 80h18M142 80h18" />
    </g>
  ),
  "erp-operations": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="44" y="30" width="152" height="100" rx="6" />
      <path d="M44 58h152M94 58v72M44 94h152" />
    </g>
  ),
  "crm-platforms": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="40" y="34" width="44" height="92" rx="4" />
      <rect x="98" y="34" width="44" height="92" rx="4" />
      <rect x="156" y="34" width="44" height="92" rx="4" />
    </g>
  ),
  "saas-products": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="48" y="30" width="144" height="28" rx="4" />
      <rect x="48" y="66" width="144" height="28" rx="4" />
      <rect x="48" y="102" width="144" height="28" rx="4" />
    </g>
  ),
  "ai-integration": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="120" cy="80" r="32" />
      <path d="M52 80h36M152 80h36M120 28v20M120 112v20" />
    </g>
  ),
  "iot-embedded": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="44" y="48" width="52" height="64" rx="4" />
      <rect x="144" y="48" width="52" height="64" rx="4" />
      <path d="M96 80h48" strokeDasharray="4 4" />
    </g>
  ),
} as const;

export function PlateMark({ kind }: { kind: keyof typeof marks | string }) {
  const shape = marks[kind as keyof typeof marks] ?? marks.pcb;
  return (
    <svg className="plate-mark" viewBox="0 0 240 160" aria-hidden="true">
      {shape}
    </svg>
  );
}
