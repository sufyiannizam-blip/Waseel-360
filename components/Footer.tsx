const columns = [
  {
    title: "Network",
    links: ["Pickup", "Warehousing", "Last-mile", "Tracking API"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Merchants", "Contact"],
  },
  {
    title: "Resources",
    links: ["Coverage map", "Status", "Docs", "Support"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-plum/10 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-plum text-sm font-bold text-gold font-display">
                W
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                Waseel <span className="text-coral">360</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              One connected network for pickup, warehousing, last-mile
              delivery and live tracking.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm font-bold text-ink">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="focus-ring text-sm text-mist transition-colors hover:text-coral-600"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="route-divider mt-12" />

        <p className="mt-6 text-xs text-mist">
          © {new Date().getFullYear()} Waseel 360. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
