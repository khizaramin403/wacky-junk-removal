# Wacky Junk Removal

Next.js, Tailwind CSS, [Motion](https://motion.dev), [anime.js](https://animejs.com) and
[Swiper](https://swiperjs.com) (`src/components/slides.tsx`).
Components adapted from Magic UI (review marquee), React Bits (moving junk band)
and Aceternity UI (service card hover). Fonts are Tanker and Switzer from
Fontshare, served from `src/fonts`.

## Run it

```bash
npm install
npm run photos   # saves all 47 photos into public/photos
npm run dev      # http://localhost:3000
```

Run `npm run photos` before you cancel or replace the old Webador site, then
commit `public/photos`. Until then the site loads photos from the old site.

## Where to change things

| What | File |
| --- | --- |
| Phone, address, hours, Google rating and review count | `src/data/site.ts` |
| Reviews | `src/data/reviews.json` |
| Counts under "What people bring up" | `themes` in `src/data/reviews.ts` |
| Common questions | `src/data/faqs.ts` |
| Logo files | `public/brand` |
| Services (each one gets its own page) | `src/data/services.ts` |
| Photo captions and gallery filters | `src/data/photos.json` |
| Colors and fonts | `src/app/globals.css` |

## Put it online

Push to GitHub, import the repo in Vercel, then point wackyjunkremoval.com at it.
No environment variables are needed.
