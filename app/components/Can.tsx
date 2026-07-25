type CanProps = {
  flavor: string;
  tagline?: string;
  accent?: string;
  accentSoft?: string;
  className?: string;
  tilt?: number;
};

export default function Can({
  flavor,
  tagline = "ЧИСТАЯ ЭНЕРГИЯ · НАСТОЯЩИЕ НУТРИЕНТЫ",
  accent = "#c8f31d",
  accentSoft = "#e9ffa0",
  className = "",
  tilt = 0,
}: CanProps) {
  const gid = `can-${flavor.replace(/\s+/g, "-")}-${accent.replace("#", "")}`;

  return (
    <svg
      viewBox="0 0 220 520"
      className={className}
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}
      role="img"
      aria-label={`Банка STRYDA, вкус ${flavor}`}
    >
      <defs>
        <linearGradient id={`${gid}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#050505" />
          <stop offset="18%" stopColor="#1c1c1c" />
          <stop offset="45%" stopColor="#0a0a0a" />
          <stop offset="72%" stopColor="#232323" />
          <stop offset="100%" stopColor="#020202" />
        </linearGradient>
        <linearGradient id={`${gid}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a3a3a" />
          <stop offset="50%" stopColor="#8f8f8f" />
          <stop offset="100%" stopColor="#2a2a2a" />
        </linearGradient>
        <clipPath id={`${gid}-clip`}>
          <rect x="18" y="26" width="184" height="468" rx="30" />
        </clipPath>
      </defs>

      {/* body */}
      <rect x="18" y="26" width="184" height="468" rx="30" fill={`url(#${gid}-body)`} />

      <g clipPath={`url(#${gid}-clip)`}>
        {/* diagonal stripe band */}
        <g opacity="0.95">
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={-40 + i * 34}
              y="300"
              width="16"
              height="340"
              fill={accent}
              transform="rotate(-32 110 340)"
            />
          ))}
        </g>
        <rect x="18" y="300" width="184" height="10" fill="#050505" opacity="0.35" />

        {/* top rim shading */}
        <rect x="18" y="26" width="184" height="46" fill="#000" opacity="0.35" />
        {/* subtle vertical highlight */}
        <rect x="150" y="26" width="14" height="468" fill="#fff" opacity="0.05" />
      </g>

      {/* rim lines */}
      <rect x="14" y="18" width="192" height="20" rx="10" fill={`url(#${gid}-rim)`} />
      <rect x="14" y="482" width="192" height="20" rx="10" fill={`url(#${gid}-rim)`} />

      {/* brand */}
      <text
        x="110"
        y="140"
        textAnchor="middle"
        fontFamily="Oswald, sans-serif"
        fontWeight="700"
        fontSize="34"
        letterSpacing="2"
        fill="#ffffff"
      >
        STRYDA
      </text>

      {/* flavor pill */}
      <rect x="60" y="164" width="100" height="26" rx="4" fill={accent} />
      <text
        x="110"
        y="182"
        textAnchor="middle"
        fontFamily="Oswald, sans-serif"
        fontWeight="600"
        fontSize="14"
        letterSpacing="2"
        fill="#0a0a0a"
      >
        {flavor}
      </text>

      {/* tagline */}
      <text
        x="110"
        y="224"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        fontSize="9"
        letterSpacing="0.5"
        fill={accentSoft}
      >
        {tagline.split(" · ")[0]}
      </text>
      <text
        x="110"
        y="238"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontWeight="500"
        fontSize="9"
        letterSpacing="0.5"
        fill="#c9c9c9"
      >
        {tagline.split(" · ")[1] ?? ""}
      </text>

      {/* bottom volume text */}
      <text
        x="110"
        y="470"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        fontSize="10"
        letterSpacing="2"
        fill="#8a8a8a"
      >
        355 МЛ
      </text>
    </svg>
  );
}
