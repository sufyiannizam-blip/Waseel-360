const partners = [
  "Chaman Mart",
  "Bazaar Express",
  "Noor Traders",
  "Saeed & Sons",
  "Karvaan Foods",
  "Rangeen Home",
  "Fauna Pharma",
  "Deewan Textiles",
];

export default function Network() {
  return (
    <section id="network" className="border-b border-white/5 bg-night py-16">
      <p className="mx-auto max-w-6xl px-6 text-center font-mono text-xs tracking-widest text-slate">
        TRUSTED BY BUSINESSES SHIPPING WITH WASEEL 360
      </p>
      <div className="relative mt-8 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-night to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-night to-transparent" />
        <div className="marquee-track gap-16 py-2">
          {[...partners, ...partners].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-xl font-bold text-cream/25"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
