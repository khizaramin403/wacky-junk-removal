![Wacky Junk Removal website on a laptop and a phone](docs/cover.jpg)

# Wacky Junk Removal

[![CI](https://github.com/khizaramin403/wacky-junk-removal/actions/workflows/ci.yml/badge.svg)](https://github.com/khizaramin403/wacky-junk-removal/actions/workflows/ci.yml)

A website for Wacky Junk Removal, a family-owned junk removal company in Temple,
Texas. It is built to get a visitor from "I have a pile of junk" to a call or a
text message in a few taps.

**[View the live site](https://wacky-junk-removal.vercel.app)**

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## What it does

- **Quote builder.** Tap what needs to go and the site writes the text message. It
  opens in the visitor's own texting app, so there is no form or backend.
- **"Will you take my…?" search.** Type an item and go to the service that covers it.
- **Shed teardown.** Four photos of one real job change as you scroll.
- **Gallery.** 46 job photos with filters, swipeable slides, a grid view and a
  full-screen viewer.
- **Trailer rental.** Pick a weekend and send the dates as a text.
- **Open now.** Shows whether the business is open, in Temple, Texas time.
- **Works on any screen.** Side drawer and swipeable rows on small screens, and
  animations respect the reduced motion setting.

## Screenshots

| Services | Quote builder |
| --- | --- |
| ![Services page with six service cards](docs/services.webp) | ![Quote builder with a text message preview](docs/quote.webp) |
| **Gallery** | **Reviews** |
| ![Photo gallery with filters and slides](docs/gallery.webp) | ![Reviews page with a 5.0 Google rating](docs/reviews.webp) |

![Home, services, gallery and contact pages on a phone](docs/mobile.webp)

## Run it locally

You need Node.js 20.9 or newer. There are no environment variables.

```bash
git clone https://github.com/khizaramin403/wacky-junk-removal.git
cd wacky-junk-removal
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types |
| `npm run photos` | Download the job photos into `public/photos` as WebP (already included) |

## Where to change things

| What | File |
| --- | --- |
| Phone, address, hours, Google rating and review count | `src/data/site.ts` |
| Services (each one gets its own page) | `src/data/services.ts` |
| Reviews | `src/data/reviews.json` |
| Counts under "What people bring up" | `themes` in `src/data/reviews.ts` |
| Common questions | `src/data/faqs.ts` |
| Photo captions and gallery filters | `src/data/photos.json` |
| Colors, type sizes and spacing | `src/app/globals.css` |
| Logo files | `public/brand` |

## Project structure

```text
src/
  app/          Pages, metadata, sitemap and robots
  components/   Sections and interactive parts
  data/         All business content
  fonts/        Tanker and Switzer
public/
  brand/        Logo files
  photos/       Job photos
docs/           Images used in this README
```

## Deploy

Import the repository in [Vercel](https://vercel.com/new) and deploy it with the
default settings.

## Credits

- Animation: [Motion](https://motion.dev) and [anime.js](https://animejs.com)
- Slides: [Swiper](https://swiperjs.com)
- Components adapted from [Magic UI](https://magicui.design),
  [React Bits](https://reactbits.dev) and [Aceternity UI](https://ui.aceternity.com)
- Fonts: Tanker and Switzer from [Fontshare](https://www.fontshare.com)

The Wacky Junk Removal name, logo, photos and reviews are not free to reuse.

Built by [Khizar Amin](https://github.com/khizaramin403).
