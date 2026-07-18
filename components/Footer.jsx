export default function Footer() {
  return (
    <footer id="footer" className="bg-slate-800 text-slate-300">
      <div className="max-w-6xl mx-auto px-6 py-14 grid sm:grid-cols-2 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-heading text-xl font-bold text-white mb-3">
            Waseel <span className="text-primary-light">360</span>
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            One connected platform to help you manage and grow your work,
            simply.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#features" className="hover:text-primary-light transition-colors">
                Features
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-primary-light transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#footer" className="hover:text-primary-light transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white mb-4">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>hello@waseel360.com</li>
            <li>+92 300 0000000</li>
            <li>Karachi, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-700 py-6 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Waseel 360. All rights reserved.
      </div>
    </footer>
  );
}
