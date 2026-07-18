# Waseel 360

A clean, responsive landing page built with Next.js 15 (App Router) and Tailwind CSS.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
waseel-360/
├── app/
│   ├── layout.js       # Root layout, fonts, metadata
│   ├── page.js         # Home page (assembles all sections)
│   └── globals.css     # Global styles + Tailwind
├── components/
│   ├── Navbar.jsx       # Logo + nav links + mobile menu
│   ├── Hero.jsx          # Headline, subtext, CTA, image
│   ├── Features.jsx      # 4 feature cards
│   ├── About.jsx         # About section with image
│   └── Footer.jsx        # Links + contact + copyright
├── tailwind.config.js
├── postcss.config.mjs
├── jsconfig.json
└── package.json
```

## Fonts

- **Poppins** — headings (`font-heading`)
- **Roboto** — body text (`font-body`)

Both are loaded automatically via `next/font/google`, no manual `<link>` tags needed.

## Colors

A soft indigo → pink gradient theme, defined in `tailwind.config.js`:
- `primary` (indigo) — buttons, links, accents
- `accent` (pink) — highlights, gradient pairing

## Notes

- The hero and about images are placeholders (`placehold.co`). Swap the `src` in `Hero.jsx` and `About.jsx` for your own images whenever you're ready.
- All components are plain functional components — no external state libraries.
