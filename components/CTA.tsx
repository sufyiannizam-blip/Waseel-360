export default function CTA() {
  return (
    <section id="cta" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="relative overflow-hidden rounded-3xl bg-plum px-8 py-16 text-center text-paper md:px-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,201,60,0.35) 1.5px, transparent 1.5px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative">
          <h2 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
            Ready to put your fulfillment on one network?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-paper/85 md:text-lg">
            Talk to our onboarding team and get your first pickup scheduled
            this week.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#"
              className="focus-ring rounded-full bg-coral px-8 py-3.5 text-sm font-semibold text-plum-900 transition-transform hover:-translate-y-0.5 hover:bg-coral-400"
            >
              Talk to sales
            </a>
            <a
              href="#"
              className="focus-ring rounded-full border border-paper/25 px-8 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-paper/60"
            >
              View pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
