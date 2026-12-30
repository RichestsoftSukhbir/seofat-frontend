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
    (site)/            All pages, inside header and footer: / (homepage), /style/, preview/ (list of page designs), [...path]/ (every other address: asks WordPress which design to use)
    api/               Sitemap, design list and refresh for WordPress
  site/                The design. Everything we build goes here.
    styles.css         Fonts, sizes, colors
    ui/                Small reusable parts: Headline, Button, Icon, ServicePicture (the moving drawing of each service). icon-names.ts lists the Hugeicons in use
    layout/            Around every page: header, smooth scrolling, the blur at the bottom of the screen (PageBlur.tsx), motion settings, footer/ (dark, with the giant logo whose letters rise with the scroll, CSS only)
    contact/           The contact form, its pop-up (every link to /contact-us/ opens it) and send-request.ts, which passes messages on to CONTACT_FORM_URL
    sections/          One folder per page section. hero/ is the homepage opening (scene/man.ts: the living photo and the eye, scene/storm.ts: the paper notes, cut out of the original picture into hero-notes.avif, ServiceCard.tsx: the cards you can throw), services/ is the sideways row of photo cards (photos open while scrolling), look-closer/ the banner after it, stats/ the numbers that float up at different speeds, cases/ projects by industry in a ring of bent cards around a 3D figure (useRing.ts turns the ring; scene/ draws it: cards.ts, figures.ts with the chips, heart and magnet, dust.ts for the change between them; CaseDetails.tsx has the texts and rolling numbers; names, texts, results and own pictures in content/cases.ts), studio/ the look into our room, journey/ the four steps from search to sale as stepped bars, where the open one grows and fills with a photo (StepBar.tsx), industries/ the photo cube that stays in place and can be spun by hand (Cube.tsx; sides.ts: which photo is on which side; roll.ts: the short version for phones) while glass cards and typed search bars scroll past it (IndustryCard.tsx), why/ the giant "Why choose SEOFAT?" with the office photo, page-one/ the blue banner where the first search result is printed out of a laptop, rules/ three cards that grow from thin to fat, team/ the team as ID badges on lanyards that swing, can be thrown and turned around (swing.ts has the physics), reviews/ pile of review cards (no pictures) that opens into a slider, faq/ questions beside a neon question mark, contact/ the form
    adult/             The adult pages, built like the casino pages. parts/Silk.tsx is the moving silk: one small shader, no 3D library
    leads/             The lead generation pages, built the same way. lead-generation-services is their main page: our own words, and it reuses Services, Journey and Industries of the homepage with other content
    clean/             The clean sections every category can use: hero (never held, no effects on the photo), picture calls to action, case studies, industries. types.ts lists them
    ui/cta/            The older call to action, only used by the casino blog and listing pages. objects.ts holds its 3D objects, solid-shader.ts draws them without a 3D library
    casino/            The casino pages. types.ts lists every section with what it is good for, sections/ has one file per section (ten-seats/ is the 3D opening of the main casino page; start/ has the openings of the blog and listing pages), parts/ the chips, cards, suits and the wheel, content/ one file per page, CasinoPage.tsx puts them together. FAQ and form come from the homepage
    content/           Text and links, kept apart from design. navigation.ts is the menu, home.ts the homepage
  templates/index.ts   Designs WordPress can pick
  lib/                 WordPress and SEO connection
  components/          Analytics
public/                Images and other files served as they are
scripts/avif.mjs       Turns a picture into AVIF. All pictures in the new design are AVIF
scripts/casino-red.mjs Gives photos the red light of the casino pages
scripts/adult-shadow.mjs  Cuts out the silhouette of the adult pages
scripts/adult-thing.mjs   Gives a photo of an object a white background, for the banner `thing`
scripts/made-photo.mjs    Turns generated pictures into AVIF for the adult and casino pages
scripts/night-cta.mjs  Turns a photo into a dark one-color picture for a call to action
scripts/cut-out.mjs    Cuts a figure out of a black background
scripts/made-photos.txt   Name, shape and prompt of every generated picture
scripts/adult-photos.md   Where the other photos of the adult pages come from
scripts/icons.mjs      Downloads the icons listed in icon-names.ts (run it after adding one)
```

Rules: styling is Tailwind only. Scroll animation uses GSAP; hover, menus and other interface movement use Motion. For speed: sections below the first screen use `useSectionMotion` instead of `useGSAP`, and Motion is only used as `m.div`, never `motion.div`. Measure speed on a production build (`npm run build`, `npm start`), not on `npm run dev`.

## Add a casino page

1. Copy a file in `src/site/casino/content/` and fill in the page's words, exactly as on the live page plus the changes in the content sheet (its tabs only list changes). Words between `*stars*` in a title are lime.
2. Choose sections from `src/site/casino/types.ts`, in an order that tells this page's story. So that pages don't feel the same: give each page its own opening and one big moment, and don't repeat those of a page it links to. If nothing fits, add a section.
3. Add one line to `src/templates/index.ts`. The key is stored by WordPress, so don't rename it later.
4. Check it at `/preview/<key>/`.
5. In WordPress, create the page, choose "Next.js: …" under Template, and fill in Yoast.

Adult pages work the same way in `src/site/adult/`: `types.ts` lists the sections, `content/` has one file per page, keys start with `adult/`. Every page starts with the clean `hero` with its own photo, color and flying thing, so no two feel the same. `Show.tsx` loads only the code of the sections a page has. Nothing explicit, and nobody who can be recognized. Only landing pages get a design here, not the blog and listing pages of the site. Every further category gets its own folder beside these two, with its own sections.

WordPress side: `wp-content/mu-plugins/seofat-headless.php` and the constants listed at its top, in `wp-config.php`.

On a server, visitors always reach WordPress. When a page uses a Next.js template, the plugin fetches it from Next.js (`SEOFAT_FRONTEND_INTERNAL_URL`) and shows it at the same address, so the web server needs no rules. Locally, that page redirects to port 3100.

Images of the new design are AVIF with a short two-word name that matches the section: `journey/get-seen.avif`, `stats/success-rate.avif`. Convert with `node scripts/avif.mjs`.
