# Cinema Gallery Template

A dark, cinema-grade photography gallery for **Vercel Hobby** — 100% free, no database, no paid services, no credit card required.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftspvvjzxuv%2Fcinema-gallery-template&env=NEXT_PUBLIC_SITE_NAME&envDescription=Your%20photographer%20or%20gallery%20name&project-name=my-cinema-gallery&repository-name=my-cinema-gallery)

## Quick Start

1. Click **Deploy with Vercel** above.
2. When Vercel asks for `NEXT_PUBLIC_SITE_NAME`, type your photographer or gallery name.
3. Deploy. The first build generates watermarked previews, PC (16:9) and mobile (9:16) wallpapers, and PWA icons automatically.

That is it. The live site is an installable gallery with six sample photographs, free wallpaper downloads, and a print inquiry button.

## How to add your own photos

1. Drop image files into the `photos/` folder. Name them with a short slug, for example `harbor-dusk.jpg`.
2. Open `src/config/photos.ts` and add an entry:

```ts
{
  slug: "harbor-dusk",          // must match the filename (without extension)
  title: "Harbor Dusk",
  description: "A short caption visitors will read on the detail page.",
  category: "landscape",        // landscape | street | architecture | minimal
  file: "harbor-dusk.jpg",
  // objectPosition: "center 40%", // optional crop focus for the hero and cards
  // buyUrl: "https://buy.stripe.com/...",  // optional paid print link
}
```

3. Commit and push. Vercel rebuilds and runs `scripts/prepare-photos.mjs`, which writes:

- `public/generated/<slug>/preview.jpg` — watermarked web preview
- `public/generated/<slug>/pc-wallpaper.jpg` — high-res 16:9 desktop wallpaper
- `public/generated/<slug>/mobile-wallpaper.jpg` — high-res 9:16 mobile wallpaper

`public/generated/` is gitignored. It is recreated on every build, so you never commit derivatives.

## How to customize

Edit **`src/config/site.ts`** (or set the matching Vercel Environment Variables):

| What | Where |
| --- | --- |
| Gallery name | `NEXT_PUBLIC_SITE_NAME` or `site.name` |
| Watermark on previews | `NEXT_PUBLIC_WATERMARK` or `site.watermark` |
| Contact email | `NEXT_PUBLIC_CONTACT_EMAIL` or `site.contactEmail` |
| Instagram | `NEXT_PUBLIC_INSTAGRAM` or `site.instagram` |
| Print CTA | `email` (default mailto), `whatsapp`, or `link` via `NEXT_PUBLIC_PRINT_CHANNEL` |
| Shop / payment link | `NEXT_PUBLIC_BUY_URL`, or a per-photo `buyUrl` in `photos.ts` |

Prints never need a database. The Print button either opens your Stripe Payment Link / Gumroad / PayPal.me URL, or a pre-filled email (or WhatsApp) inquiry with the photograph title and selected size.

All visitor-facing English strings live in **`src/config/copy.ts`**, so translating the UI is a single-file change.

## Local development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). `predev` generates icons and photo derivatives if they are missing, and skips files that are already up to date.

```bash
npm run build
npm start
```

`npm run prepare:photos` rebuilds previews and wallpapers on demand. `npm run icons` rebuilds PWA icons.

## What you get

- Obsidian canvas, warm ivory type, Source Serif 4 + Outfit
- Ambient photo glow, 3D card tilt, scroll progress, glass controls
- Lightbox with arrows, keyboard, and touch swipe
- Protected watermarked previews (right-click and drag disabled)
- Free 16:9 PC and 9:16 mobile wallpaper downloads
- Installable PWA (manifest, generated icons, `sw.js`, Apple meta tags)

Requires Node.js 18+. Deploy on **Vercel Hobby** — no credit card, no database, no object storage account.
