import { Link2, BarChart3, ShieldCheck, Zap } from "lucide-react";

const features = [
  {
    icon: Link2,
    title: "Stay Connected",
    description:
      "Bring your team, tools, and tasks together in one connected workspace.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description:
      "See what's happening at a glance with simple, easy-to-read dashboards.",
  },
  {
    icon: ShieldCheck,
    title: "Stay Secure",
    description:
      "Your data is protected with reliable, modern security practices.",
  },
  {
    icon: Zap,
    title: "Move Faster",
    description:
      "Cut out extra steps and get things done with a smoother workflow.",
  },
];

export default function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-800">
          Everything You Need, In One Place
        </h2>
        <p className="mt-4 text-slate-600 text-lg">
          Waseel 360 keeps things simple so you can focus on what matters
          most.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border border-slate-100 hover:-translate-y-1 duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
