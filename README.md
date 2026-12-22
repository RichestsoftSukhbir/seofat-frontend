# SEOFAT frontend

New SEOFAT pages in Next.js. Design and content live here; WordPress decides which pages exist, which design each one uses, and holds the Yoast SEO data.

## Start

Needs Node 20.9 or newer and the WordPress site running. Copy `.env.example` to `.env.local` and fill it in.

```
npm install
npm run dev        # http://localhost:3100
npm run typecheck
npm run build && npm start
```

`/preview/` lists every design without needing a WordPress page (`ENABLE_PREVIEW=true`, keep off in production).

## Where things are

```
src/
  app/                 Addresses only. Each folder is a URL.
    (site)/            New design: / (homepage) and /style/
    preview/           /preview/ shows the old designs
    [...path]/         Every other address: asks WordPress which design to use
    api/               Sitemap, design list and refresh for WordPress
  site/                NEW DESIGN. Everything we build now goes here.
    styles.css         Fonts, sizes, colors
    ui/                Small reusable parts: Headline, Button, Icon, ServicePicture (the moving drawing of each service). icon-names.ts lists the Hugeicons in use
    layout/            Around every page: header, smooth scrolling, the blur at the bottom of the screen (PageBlur.tsx), motion settings, footer/ (dark, with the giant logo whose letters rise with the scroll, CSS only)
    contact/           The contact form, its pop-up (every link to /contact-us/ opens it) and send-request.ts, which passes messages on to CONTACT_FORM_URL
    sections/          One folder per page section. hero/ is the homepage opening (scene/man.ts: the living photo and the eye, scene/storm.ts: the paper notes, cut out of the original picture into hero-notes.avif, ServiceCard.tsx: the cards you can throw), services/ is the sideways row of photo cards (photos open while scrolling), look-closer/ the banner after it, stats/ the numbers that float up at different speeds, journey/ the four steps from search to sale as stepped bars, where the open one grows and fills with a photo (StepBar.tsx), industries/ the photo cube that stays in place and can be spun by hand (Cube.tsx) while glass cards and typed search bars scroll past it (IndustryCard.tsx), why/ the giant "Why choose SEOFAT?" with the office photo, page-one/ the blue banner where the first search result is printed out of a laptop, rules/ three cards that grow from thin to fat, team/ the whole team in front of the headline, reviews/ pile of review cards that opens into a slider, faq/ questions beside a neon question mark, contact/ the form
    content/           Text and links, kept apart from design. navigation.ts is the menu, home.ts the homepage
  old-design/          First homepage, casino and marketing automation. Kept, not changed.
  templates/index.ts   Designs WordPress can pick
  lib/                 WordPress and SEO connection
  components/          Analytics
public/                Images and other files served as they are
scripts/avif.mjs       Turns a picture into AVIF. All pictures in the new design are AVIF
scripts/icons.mjs      Downloads the icons listed in icon-names.ts (run it after adding one)
scripts/stills/        Renders the old design's banner pictures from 3D
```

Rules: the new design never imports from `old-design`. Styling is Tailwind only. Scroll animation uses GSAP; hover, menus and other interface movement use Motion. For speed: sections below the first screen use `useSectionMotion` instead of `useGSAP`, and Motion is only used as `m.div`, never `motion.div`. Measure speed on a production build (`npm run build`, `npm start`), not on `npm run dev`.

## Old design: add a page to a category

1. Copy a file in `src/old-design/category/content/<category>/` and change its text. `src/old-design/category/types.ts` explains every section; use the ones the content needs, in any order.
2. Add one line to `src/templates/index.ts`. The key is stored by WordPress, so don't rename it later.
3. Check it at `/preview/<key>/`.
4. In WordPress, create the page, choose "Next.js: …" under Template, and fill in Yoast. Choose an old template again to switch back.

In headlines, words between `*stars*` are set fat.

WordPress side: `wp-content/mu-plugins/seofat-headless.php` and the constants listed at its top, in `wp-config.php`.

On a server, visitors always reach WordPress. When a page uses a Next.js template, the plugin fetches it from Next.js (`SEOFAT_FRONTEND_INTERNAL_URL`) and shows it at the same address, so the web server needs no rules. Locally, that page redirects to port 3100.

Images of the new design are AVIF with a short two-word name that matches the section: `journey/get-seen.avif`, `stats/success-rate.avif`. Convert with `node scripts/avif.mjs`.
