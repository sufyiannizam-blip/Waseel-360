export default function RoutePath() {
  return (
    <svg
      viewBox="0 0 1200 600"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5A0" />
          <stop offset="55%" stopColor="#F2A93B" />
          <stop offset="100%" stopColor="#0EA5A0" />
        </linearGradient>
      </defs>

      {/* the full-circle route: leaves the origin pin and loops back */}
      <path
        id="mainRoute"
        className="route-path"
        d="M 90 480 C 220 520, 260 360, 380 340 S 560 220, 660 250 S 820 420, 940 380 S 1080 200, 1110 120 C 1000 40, 780 60, 660 130 C 540 200, 460 100, 330 90 C 200 80, 120 200, 150 320 C 170 400, 90 440, 90 480 Z"
      />

      {/* origin + destination pins */}
      <circle cx="90" cy="480" r="6" fill="#F2A93B" />
      <circle cx="90" cy="480" r="12" fill="#F2A93B" opacity="0.25" className="animate-pulse-dot" />

      <circle cx="660" cy="250" r="5" fill="#F4F2EC" opacity="0.7" />

      {/* moving rider dot, traces the same path */}
      <circle r="5" fill="#0EA5A0" className="rider-dot">
        <animateMotion dur="18s" repeatCount="indefinite" rotate="auto">
          <mpath href="#mainRoute" />
        </animateMotion>
      </circle>
    </svg>
  );
}
