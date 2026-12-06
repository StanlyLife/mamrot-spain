# CarSpa Marbella — closure notice

The Marbella studio is permanently closed. This repository now serves a closure screen at https://www.carspamarbella.es/ and directs visitors to **CarSpa Troms** at https://carspatroms.no.

## Current behavior

- `src/app/page.tsx` and `src/components/ClosureScreen.tsx` render the closure screen and onward navigation.
- The eleven previous service, gallery and company URLs permanently redirect to `/` through `next.config.ts`, so old links show the closure notice first.
- Unknown paths retain an HTTP 404 status while showing the same closure screen through `src/app/not-found.tsx`.
- The closure layout has no service navigation, old contact form, WhatsApp link or floating social buttons. Vercel Analytics remains enabled; the previous Google Analytics scripts and unrelated CDN/font preconnects are removed.
- Page metadata describes the permanent closure, and the sitemap lists only the closure homepage.
- `src/lib/closure.ts` owns the destination and the 20-second automatic redirect. Visitors can pause/resume the countdown or follow either ordinary link; navigation also works without JavaScript.

The old service components, route source and media remain in Git history and the repository for reference. The configured redirects prevent those routes from advertising active Marbella services. This deployment is separate from the Norwegian repository and does not modify its website or domain settings.

## Development

Next.js **16.2.4**, React **19.2**, TypeScript and SCSS. Use Node.js 22 or later.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm start
```

### Local fonts

`next/font/local` loads the unmodified Latin variable WOFF2 files in `src/fonts/`. These were copied from the CarSpa Troms repository's successful local font packaging on 6 December 2026, keeping both projects' typography independent of Google Fonts requests during builds.

| Font | Weight range | SHA-256 |
| --- | --- | --- |
| Geist 1.800 | 100–900 | `9b6f5ff45b278c744b5f379a2c4ecbaf858a842b8eaf82ac8d21b699ca16c608` |
| Playfair Display 1.203 | 400–900 | `5d91eb5d522a03081946c44c8ca17c902230dfed5f0f9b5014262135d47b15b2` |

Both include Latin characters used in English, Spanish and Norwegian. SIL Open Font License texts are included beside the fonts. Their original sources are the official Google Fonts repositories for [Geist](https://github.com/google/fonts/tree/main/ofl/geist) and [Playfair Display](https://github.com/google/fonts/tree/main/ofl/playfairdisplay).

## Publishing and verification

The `main` branch of [StanlyLife/mamrot-spain](https://github.com/StanlyLife/mamrot-spain) deploys to the existing Vercel project `stanlylifes-projects/mamrot-spain`. Both `carspamarbella.es` and `www.carspamarbella.es` belong to this Spanish deployment.

Before publishing, run lint and build, inspect the closure page on desktop and mobile, exercise the visible onward-navigation controls, and verify that the eleven legacy URLs redirect to `/`. After deployment, check the Vercel status for the exact pushed commit and verify the public site. The Norwegian destination's DNS is managed separately.

The inherited service pages currently have 19 pre-existing ESLint errors. They are unchanged and unreachable through their former URLs. The closure files pass scoped lint:

```sh
npx eslint next.config.ts src/app/layout.tsx src/app/page.tsx src/app/not-found.tsx src/app/sitemap.ts src/components/ClosureScreen.tsx src/lib/closure.ts
```

The backdrop at `public/closure/closing-night.png` was created with built-in imagegen from the brief: a black automotive farewell page with champagne-gold light ribbons, sparkling particles, a subtle teal aurora on the right, and dark negative space for accessible HTML text. The shipped background contains no text or controls. Decorative motion respects `prefers-reduced-motion`.

## License

Private — Moderna Solutions AS, except the bundled fonts under their included SIL Open Font Licenses.
