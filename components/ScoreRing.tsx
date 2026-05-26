type Props = {
  score: number;
  label: string;
  delay?: number;
};

export function ScoreRing({ score, label, delay = 0 }: Props) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius; // 226.19...
  const finalOffset = circumference * (1 - score / 100);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-[90px] h-[90px]">
        <svg
          width="90"
          height="90"
          viewBox="0 0 90 90"
          style={{ overflow: "visible" }}
        >
          {/* Track */}
          <circle
            cx="45"
            cy="45"
            r={radius}
            fill="none"
            stroke="#1e1e2a"
            strokeWidth="5"
          />
          {/* Score arc */}
          <circle
            cx="45"
            cy="45"
            r={radius}
            fill="none"
            stroke="#22c55e"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{
              strokeDashoffset: finalOffset,
              transform: "rotate(-90deg)",
              transformOrigin: "45px 45px",
              animation: `ring-draw 1.4s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s both`,
            }}
          />
        </svg>

        {/* Score number centered */}
        <span
          className="absolute inset-0 flex items-center justify-center font-mono font-bold text-xl text-white"
          style={{ animation: `fade-in 0.4s ease-out ${delay + 0.6}s both` }}
        >
          {score}
        </span>
      </div>

      <span className="font-mono text-[10px] text-[#6b7080] text-center leading-snug max-w-[80px]">
        {label}
      </span>
    </div>
  );
}
