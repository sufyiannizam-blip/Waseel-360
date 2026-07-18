const features = [
  {
    title: "Live route tracking",
    copy: "Every rider's location updates on the map in real time, down to the street.",
    icon: (
      <path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Z M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    ),
  },
  {
    title: "Nationwide rider network",
    copy: "12,400+ verified riders across 64 cities, ready to pick up within minutes.",
    icon: <path d="M4 12h16M4 6h16M4 18h10" />,
  },
  {
    title: "Instant dispatch matching",
    copy: "Orders are matched to the closest, best-rated rider automatically.",
    icon: <path d="M13 2 3 14h7l-1 8 11-14h-7l1-6Z" />,
  },
  {
    title: "COD reconciliation",
    copy: "Cash-on-delivery totals are logged and settled without manual entry.",
    icon: <path d="M3 7h18v10H3V7Zm3 3h.01M18 10h.01M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />,
  },
  {
    title: "API & webhooks",
    copy: "Plug Waseel 360 straight into your storefront or ERP with a few lines.",
    icon: <path d="m8 9-5 3 5 3m8-6 5 3-5 3M12 4v16" />,
  },
  {
    title: "Dashboard & analytics",
    copy: "Delivery performance, delays, and rider ratings, all in one view.",
    icon: <path d="M4 19V9m6 10V5m6 14v-7" />,
  },
];

export default function Features() {
  return (
    <section id="features" className="border-b border-white/5 bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-xs tracking-widest text-teal">
              WHAT'S INSIDE
            </span>
            <h2 className="mt-3 text-3xl font-bold text-cream sm:text-4xl">
              Everything a delivery desk needs, nothing it doesn't.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate">
            Built for teams shipping ten orders a day or ten thousand — the
            dashboard scales with the order volume, not the headcount.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="feature-card rounded-2xl border border-white/10 bg-panel p-6"
            >
              <div className="icon-wrap flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  {f.icon}
                </svg>
              </div>
              <h3 className="mt-5 text-base font-semibold text-cream">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {f.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
