export default function About() {
  return (
    <section id="about" className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <img
            src="https://placehold.co/560x420/EC4899/FFFFFF?text=About+Waseel+360"
            alt="About Waseel 360"
            className="rounded-3xl shadow-xl w-full"
          />
        </div>

        <div className="order-1 md:order-2">
          <span className="inline-block bg-accent/10 text-accent font-medium text-sm px-4 py-1.5 rounded-full mb-5">
            About Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-800">
            Built to Keep Things Simple
          </h2>
          <p className="mt-6 text-slate-600 text-lg leading-relaxed">
            Waseel 360 was created with one goal in mind: make it easier for
            people to connect, manage, and grow their work without dealing
            with complicated tools. We focus on clean design and simple
            workflows so you can spend less time figuring things out and more
            time getting things done.
          </p>
          <p className="mt-4 text-slate-600 text-lg leading-relaxed">
            Whether you're just getting started or looking for a better way
            to stay organized, Waseel 360 is designed to grow with you.
          </p>
        </div>
      </div>
    </section>
  );
}
