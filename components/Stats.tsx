const stats = [
  { value: "42", label: "Cities covered" },
  { value: "12", label: "Regional hubs" },
  { value: "98.6%", label: "On-time delivery" },
  { value: "1.4M+", label: "Parcels moved monthly" },
];

export default function Stats() {
  return (
    <section className="border-y border-plum/10 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4 md:py-16">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="font-display text-4xl font-extrabold text-plum md:text-5xl">
              {s.value}
            </p>
            <p className="mt-1 text-sm font-medium text-mist">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
