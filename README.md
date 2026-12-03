# Corgents website

Marketing site and developer docs for Corgents. Static site built with [Astro](https://astro.build); no client framework, and only a few small scripts ship to the browser.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then writes dist/
npm run preview   # serve dist/
```

## Where things live

| Route | File | Purpose |
|---|---|---|
| `/` | `src/pages/index.astro` | Sells the services; introduces the product as the moat |
| `/services` | `src/pages/services.astro` | Each engagement in full: outcome, audience, deliverables |
| `/product` | `src/pages/product.astro` | The Corgents platform: architecture, features, models, security |
| `/docs/*` | `src/content/docs/*.md` | Developer docs, one Markdown file per page |
| `/contact` | `src/pages/contact.astro` | Project brief form (opens a pre-filled email) |

| To change | Edit |
|---|---|
| Services, durations, deliverables (home and /services) | `src/data/services.ts` |
| Email, dashboard and GitHub URLs, nav | `src/data/site.ts` |
| Colours, type, buttons, cards, effects | `src/styles/global.css` |
| Hero animation script | `src/components/AgentConsole.astro` |
| Docs sidebar order | `group` and `order` in each doc's frontmatter |

## Docs

The pages in `src/content/docs/` started as copies of `../sdk/docs/*.md` and the CLI README, with links rewritten to `/docs/...`. When the SDK docs change, update the matching page here too.

## Design rules

- The brand gradient (from the logo) is a signature, not a paint bucket: the mark, one hero word, the border beam and thin accent lines.
- Primary buttons are white on ink, not gradients.
- Icons are [Lucide](https://lucide.dev) (`@lucide/astro`). No emoji as icons.
- Fonts are self-hosted: Geist (UI), Geist Mono (code, labels) and Instrument Serif italic (emphasis only).
- Effects (spotlight, border beam, marquee, beam lines) are CSS, and respect `prefers-reduced-motion`.
- Only claim what the product does today. Check `../sdk/docs` before adding a capability.

## Contact form

There's no backend: the form validates, then opens the visitor's email app with the brief filled in. To collect briefs directly, point the form at Formspree, a serverless function or your CRM, or replace the CTA links with a Cal.com booking page.
