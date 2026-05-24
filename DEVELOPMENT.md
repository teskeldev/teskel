# Teskel Website — Development

This is the Next.js website that fronts the **Teskel Enterprise Suite** (see [`README.md`](./README.md) for the full product spec).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 3 + custom design tokens
- lucide-react (icons), framer-motion (reserved)

## Pages

Marketing:
- `/` Landing (hero, platform modules, red-team showcase, gateway flow, guardrails, SDK/CLI, metrics, compliance, CTA)
- `/enterprise`, `/pricing`, `/customers`, `/security`, `/compliance`
- `/docs`, `/blog`, `/changelog`, `/community`, `/about`, `/careers`, `/contact`
- `/privacy`, `/terms`

Auth (UI only, non-functional):
- `/login`, `/signup`

## Local development

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # global layout, fonts, metadata
│   ├── page.tsx            # landing page
│   ├── globals.css
│   ├── icon.svg
│   └── <route>/page.tsx    # one folder per route
├── components/             # Navbar, Footer, BrowserFrame, ConsoleDemo, …
└── lib/                    # clsx + cn helper
```

## Design tokens

- Brand pink canvas: `pink-canvas` utility (radial gradient)
- Primary CTA: `--primary` (`#317CFF`), hover `#1f63d8`
- Ink scale: `ink-50` → `ink-900`
- Shadow: `shadow-soft`, `shadow-ring`

The marketing pages render entirely statically (`✓ Static`) — no runtime data required.
