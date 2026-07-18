import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-plum text-paper">
      {/* faint dot texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(245,243,250,0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left: copy */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold">
              Live across 42 cities
            </span>

            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
              Move it. Track it.{" "}
              <span className="text-coral">Waseel it.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/85 md:text-lg">
              Pickup, warehousing, last-mile delivery and live tracking, run on
              one connected network. Waseel 360 is the middle-mile you stop
              worrying about.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#cta"
                className="focus-ring rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-plum-900 transition-transform hover:-translate-y-0.5 hover:bg-coral-400"
              >
                Start shipping
              </a>
              <a
                href="#how-it-works"
                className="focus-ring rounded-full border border-paper/25 px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-paper/60"
              >
                See how it works
              </a>
            </div>
          </div>

          {/* Right: image */}
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-paper/10 shadow-2xl">
              <Image
                src="https://picsum.photos/id/1078/900/1100"
                alt="Warehouse worker scanning a parcel before dispatch"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-900/70 via-plum-900/0 to-plum-900/10" />
            </div>

            {/* floating stat card */}
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-paper px-5 py-4 text-ink shadow-xl sm:block">
              <p className="font-display text-2xl font-bold text-plum">98.6%</p>
              <p className="text-xs font-medium text-mist">On-time delivery</p>
            </div>
          </div>
        </div>

        {/* Signature element: animated route line, pickup -> hub -> delivered */}
        <div className="relative mt-20 hidden md:block" aria-hidden="true">
          <RouteLine />
        </div>
        <div className="relative mt-14 md:hidden" aria-hidden="true">
          <RouteLineMobile />
        </div>
      </div>
    </section>
  );
}

function RouteLine() {
  const stops = [
    { x: 40, label: "Pickup", time: "09:02" },
    { x: 420, label: "Hub sort", time: "11:40" },
    { x: 800, label: "Delivered", time: "14:15" },
  ];

  return (
    <svg viewBox="0 0 880 120" className="w-full">
      <line
        x1="40"
        y1="60"
        x2="800"
        y2="60"
        stroke="rgba(245,243,250,0.18)"
        strokeWidth="2"
      />
      <line
        x1="40"
        y1="60"
        x2="800"
        y2="60"
        stroke="#FFC93C"
        strokeWidth="2"
        strokeDasharray="2 10"
        className="animate-dash-flow"
      />
      {stops.map((s, i) => (
        <g key={s.label}>
          <circle
            cx={s.x}
            cy="60"
            r="7"
            fill={i === 1 ? "#FF6F4B" : "#FFC93C"}
            className="animate-pulse-node"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
          <circle cx={s.x} cy="60" r="3" fill="#241934" />
          <text
            x={s.x}
            y="92"
            textAnchor="middle"
            className="fill-paper font-sans text-[13px] font-medium"
          >
            {s.label}
          </text>
          <text
            x={s.x}
            y="20"
            textAnchor="middle"
            className="fill-mist font-sans text-[11px]"
          >
            {s.time}
          </text>
        </g>
      ))}
    </svg>
  );
}

function RouteLineMobile() {
  const stops = [
    { y: 20, label: "Pickup", time: "09:02" },
    { y: 100, label: "Hub sort", time: "11:40" },
    { y: 180, label: "Delivered", time: "14:15" },
  ];

  return (
    <svg viewBox="0 0 260 200" className="mx-auto w-40">
      <line x1="40" y1="20" x2="40" y2="180" stroke="rgba(245,243,250,0.18)" strokeWidth="2" />
      <line
        x1="40"
        y1="20"
        x2="40"
        y2="180"
        stroke="#FFC93C"
        strokeWidth="2"
        strokeDasharray="2 10"
        className="animate-dash-flow"
      />
      {stops.map((s, i) => (
        <g key={s.label}>
          <circle cx="40" cy={s.y} r="7" fill={i === 1 ? "#FF6F4B" : "#FFC93C"} className="animate-pulse-node" style={{ animationDelay: `${i * 0.5}s` }} />
          <circle cx="40" cy={s.y} r="3" fill="#241934" />
          <text x="60" y={s.y + 4} className="fill-paper font-sans text-[13px] font-medium">
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
