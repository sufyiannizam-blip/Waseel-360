export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Text content */}
        <div>
          <span className="inline-block bg-primary/10 text-primary font-medium text-sm px-4 py-1.5 rounded-full mb-5">
            All-in-one platform
          </span>

          <h1 className="font-heading text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
            Connect Everything with{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Waseel 360
            </span>
          </h1>

          <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-lg">
            One simple platform to manage, track, and grow your work —
            without the extra complexity. Built to help you move faster,
            together.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#features"
              className="bg-primary hover:bg-primary-dark text-white font-medium px-7 py-3 rounded-full shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5"
            >
              Get Started
            </a>
            <a
              href="#about"
              className="bg-white text-slate-700 font-medium px-7 py-3 rounded-full border border-slate-200 hover:border-primary hover:text-primary transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
          <img
            src="https://placehold.co/600x480/6366F1/FFFFFF?text=Waseel+360"
            alt="Waseel 360 platform preview"
            className="relative rounded-3xl shadow-2xl w-full"
          />
        </div>
      </div>
    </section>
  );
}
