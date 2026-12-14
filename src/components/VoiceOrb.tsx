interface VoiceOrbProps {
  mode: "idle" | "listening" | "transcribing" | "thinking" | "speaking";
  level: number;
}

export function VoiceOrb({ mode, level }: VoiceOrbProps) {
  const clampedLevel = Math.max(0, Math.min(1, level));
  const outerScale =
    mode === "speaking" || mode === "listening"
      ? 1 + clampedLevel * 0.22
      : mode === "thinking" || mode === "transcribing"
      ? 1.05
      : 1;
  const middleScale =
    mode === "speaking" || mode === "listening"
      ? 1 + clampedLevel * 0.14
      : 1;
  const innerScale =
    mode === "speaking" || mode === "listening"
      ? 1 + clampedLevel * 0.08
      : 1;

  return (
    <div
      className="relative w-20 h-20 flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 rounded-full border border-[#E5DEC9]/20 transition-transform duration-150 ease-out"
        style={{
          transform: `scale(${outerScale})`,
          opacity: mode === "idle" ? 0.35 : 0.75,
        }}
      />
      <div
        className="absolute inset-2.5 rounded-full border border-[#E5DEC9]/35 transition-transform duration-150 ease-out"
        style={{
          transform: `scale(${middleScale})`,
          opacity: mode === "idle" ? 0.5 : 0.9,
        }}
      />
      <div
        className="w-9 h-9 rounded-full bg-[#E5DEC9]/18 border border-[#E5DEC9]/60 flex items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transform: `scale(${innerScale})`,
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 text-[#E5DEC9]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path
            d="M4 12h2.5l2-5 3 10 2.5-7 1.8 4L18 12h2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
