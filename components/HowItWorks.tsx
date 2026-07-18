const steps = [
  {
    n: "01",
    title: "Book a pickup",
    copy:
      "Drop in the order details, one at a time or by the batch. Waseel 360 matches the nearest available rider in seconds.",
  },
  {
    n: "02",
    title: "Track the route live",
    copy:
      "Watch every stop as it happens — pickup, transit, drop-off — on one map, with ETAs that update themselves.",
  },
  {
    n: "03",
    title: "Confirm and reconcile",
    copy:
      "Proof of delivery and cash-on-delivery totals land in your dashboard automatically. No spreadsheets, no chasing.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-white/5 bg-night">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-xl">
          <span className="font-mono text-xs tracking-widest text-saffron">
            THE ROUTE
          </span>
          <h2 className="mt-3 text-3xl font-bold text-cream sm:text-4xl">
            From booking to doorstep, in three stops.
          </h2>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <div key={step.n} className="step relative">
              <p
                className="step-number font-mono text-5xl font-bold text-white/10"
                style={{ WebkitTextStroke: "1px rgba(244,242,236,0.15)" }}
              >
                {step.n}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-cream">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {step.copy}
              </p>
              {i < steps.length - 1 && (
                <div className="mt-8 hidden h-px w-full bg-gradient-to-r from-teal/40 to-transparent md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
