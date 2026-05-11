# T & P · Wedding Invitation

A premium cinematic wedding invitation website built with **Next.js 14**, **React**, **TypeScript**, **Tailwind CSS** and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project structure

```
app/
  layout.tsx            ← root layout + Google fonts (Great Vibes, Cormorant, Poppins)
  page.tsx              ← composes intro + main page
  globals.css           ← Tailwind layers + custom luxury utilities
  components/
    EnvelopeIntro.tsx   ← layered z-index envelope, seal crack, paper flap open
    Hero.tsx            ← couple BG, initials, date, venue + Google Maps link
    Timeline.tsx        ← vertical glass-card timeline of the day
    RSVP.tsx            ← phone CTA + .ics calendar reminder download
    Particles.tsx       ← floating gold particles
    icons.tsx           ← line-art SVG icons
public/assets/
  envelope-top.png      ← top flap (z-index 3)
  envelope-bottom.png   ← bottom (z-index 2)
  seal.png              ← wax seal (z-index 4)
  couple.jpg            ← couple photo (z-index 1)   ← drop your own here
  paper-texture.svg     ← procedural paper texture
  grain.svg             ← subtle grain overlay
  couple-placeholder.svg← fallback if couple.jpg is missing
```

## Replace these with your own assets

| Path                          | What it is                              |
| ----------------------------- | --------------------------------------- |
| `public/assets/couple.jpg`    | The couple photo (portrait recommended) |
| `public/assets/paper-texture.jpg` *(optional)* | Replace the SVG with a real paper scan if desired |

The site **gracefully falls back** to a hand-crafted SVG placeholder when `couple.jpg` is missing, so it looks polished even before you add the photo.

## Envelope layering

The intro envelope is composed purely with HTML / CSS / Framer Motion (no GIFs):

| z-index | Layer                  |
| ------- | ---------------------- |
| `1`     | `couple.jpg`           |
| `2`     | `envelope-bottom.png`  |
| `3`     | `envelope-top.png`     |
| `4`     | `seal.png`             |

Animation sequence on seal tap:

1. Seal **vibrates** + gold shine (~600 ms)
2. **Cracks** into shards and fades out (~650 ms)
3. Top flap rotates up & toward viewer with `rotateX` + `perspective` + `transform-origin: top center`
4. ~250 ms later the bottom edge drops with a paper-like `rotateX`
5. The couple photo fades & scales in cinematically

## Colors & fonts

| Token        | Hex       |
| ------------ | --------- |
| champagne-100| `#f6f1e8` |
| champagne-200| `#efe7da` |
| gold         | `#d4b06a` |
| ink-500      | `#6d5b43` |
| ink-900      | `#3f3528` |

Fonts loaded via `next/font/google`:

- **Great Vibes** — script (initials, headings)
- **Cormorant Garamond** — serif body / dates
- **Poppins** — sans UI text

## RSVP `.ics` reminder

The "Dodaj podsetnik u kalendar" button generates a UTF-8 `.ics` file in the browser:

- Date: **01.08.2026.**
- Title: **Potvrditi dolazak i broj gostiju**
- Includes a `VALARM` so the calendar notifies on the day

## Build

```bash
npm run build && npm start
```
