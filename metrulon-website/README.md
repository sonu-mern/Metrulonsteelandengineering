# Metrulon Steel and Engineering: website

Next.js (App Router), plain JavaScript, Tailwind CSS v4, Framer Motion, Embla, react-hook-form and zod.
Pages are statically generated from the data files in `src/data/`.

## Run

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

## Environment variables (`.env.local`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Final domain, used for canonical URLs, sitemap, robots and JSON-LD. TODO: confirm domain with client. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP account used by `/api/enquiry` (Nodemailer). Enquiries are delivered to `sales@metrulonengineering.com`. Port 465 uses SSL. |

Without the `SMTP_*` values the form shows a message that email is not configured, and visitors can still use WhatsApp.

## Change contact details

Edit `src/data/company.js`. The top bar, navbar, footer, contact page, forms, WhatsApp buttons, JSON-LD and metadata all read from it. Social links go in `company.social` (empty ones are hidden).

## Edit products, categories and other content

- `src/data/products.js`: copy an entry, change the fields, and the product page, category listing, sitemap and metadata update on the next build. The field list is at the top of the file.
- `src/data/categories.js`: categories and their FAQs (the FAQs also produce FAQPage JSON-LD).
- `src/data/content.js`: material grid, process steps, benefits, tests, certifications, testimonials, gallery.
- `src/data/stats.js`, `industries.js`, `clients.js`: stats bar, industries, client marquee.

Items marked `TODO: confirm with client` are placeholders. Do not publish certificate names or numbers that the company does not hold.

## Replace images

- Product photos: save WebP files in `public/images/products/` and list the file name in the product's `images` array. `TODO-IMAGES.md` lists what is still a placeholder (refresh with `node scripts/make-todo-images.mjs`).
- Logo: replace `public/images/logo/metrulon-mark.svg` and `metrulon-mark-white.svg` (also copied in `src/assets/images/logo/`). Favicons: edit `public/favicon.svg` and run `node scripts/make-assets.mjs` to rebuild the PNG icons and the Open Graph image.
- Catalogue PDF: copy it to `public/catalog.pdf`. The Downloads page links to it automatically.

## Replace the hero video

1. Copy `hero.mp4` (muted loop, ideally under 8 MB) and a poster `hero-poster.jpg` into `public/videos/`.
2. In `src/data/media.js` set `heroVideo.enabled = true`. Do the same for `productsVideo` (the "Watch Our Products" modal) with `products.mp4`.

The video plays only on screens 768 px and wider and when the visitor has not asked to save data. Other visitors see the poster. While no video exists, the hero shows an image slider.

## Deploy (Vercel recommended)

1. Push the repo and import `metrulon-website/` as a project on Vercel (set the root directory to `metrulon-website`).
2. Add the environment variables above.
3. Point the domain at Vercel and update `NEXT_PUBLIC_SITE_URL`.

The rate limit in `/api/enquiry` is in memory and per server instance. For strict limits on Vercel, add a shared store such as Upstash Redis.
