const services = [
  {
    title: "Pickup & first-mile",
    desc: "Scheduled or on-demand pickup from any location, scanned into the network in seconds.",
  },
  {
    title: "Warehousing",
    desc: "Climate-aware storage across 12 regional hubs, with same-day pick-and-pack.",
  },
  {
    title: "Last-mile delivery",
    desc: "Route-optimized riders and vans covering 42 cities, with live proof-of-delivery.",
  },
  {
    title: "Live tracking",
    desc: "One dashboard and API for every shipment status, from dispatch to doorstep.",
  },
];

export default function Services() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-wide text-coral-600">
          The network
        </span>
        <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
          Four pieces, one connected route
        </h2>
        <p className="mt-4 text-base leading-relaxed text-mist md:text-lg">
          Waseel 360 replaces four vendors with one system, so every parcel
          moves through pickup, storage, delivery and tracking without a
          handoff you can&apos;t see.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="group rounded-2xl border border-plum/10 bg-white p-7 transition-colors hover:border-coral/40"
          >
            <span className="font-display text-sm font-bold text-gold-600">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-ink">
              {s.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
