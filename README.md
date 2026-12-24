# Wacky Junk Removal

Next.js, Tailwind CSS, Ant Design, Motion and anime.js, with components from
Magic UI (review wall) and Motion Primitives (headline word) in `src/components/ui`.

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
| Services (each one gets its own page) | `src/data/services.ts` |
| Photo captions and gallery filters | `src/data/photos.json` |
| Colors and fonts | `src/app/globals.css` |

## Put it online

Push to GitHub, import the repo in Vercel, then point wackyjunkremoval.com at it.
No environment variables are needed.
