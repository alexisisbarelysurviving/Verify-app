export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg role="img" aria-label="Verify logo" width={size} height={Math.round(size * 1.14)} viewBox="0 0 120 140">
      <path d="M60 8 L108 26 V68 C108 98 86 120 60 132 C34 120 12 98 12 68 V26 Z" fill="none" stroke="#3DBE7E" strokeWidth="7" strokeLinejoin="round" />
      <path d="M38 70 L54 86 L84 52" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
