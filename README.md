# टेम्पो वाला

A cinematic, single-page Next.js site built around one locked visual asset: the attached tempo
photograph (`public/assets/tempo-hero.webp`). The vehicle image is never regenerated, recolored,
or replaced — every animation and gradient sits *around* it.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first build needs internet access (Google Fonts are fetched at
build time for Noto Sans Devanagari, Inter, and JetBrains Mono).

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx        Root layout, font loading, metadata
  page.tsx           Composes Hero + StorySection
  globals.css        Base styles, grain texture, range-input styling
components/
  Hero.tsx            Full-viewport cinematic hero (headline, vehicle, tagline, load sequence)
  AmbientBackground.tsx  Layered gradients, glow, vignette, grain — the atmosphere
  Navbar.tsx          Minimal top bar: live time, road-status counter, menu button
  LiveCounter.tsx     "● 517 सड़क पर" animated live indicator
  FloatingButton.tsx  Circular menu/info action button
  MusicPlayer.tsx     Glassmorphic floating player, HTML5 Audio API, full transport controls
  ScrollIndicator.tsx Bottom-right scroll cue
  StorySection.tsx    Minimal editorial section below the hero
public/assets/
  tempo-hero.webp     The attached tempo photo (optimized), used as-is in the hero
  tempo-hero.png      Original upload, kept as source of truth
  audio/              Drop track-1.mp3 / track-2.mp3 here for the music player
  album/              Optional album art (album-1.jpg / album-2.jpg)
```

## Design tokens

- **Colour** — midnight `#0A1628`, navy `#0F2044`, highway orange `#FF6B35`, burnt red `#C1272D`,
  bone `#F5F0E8`, amber `#D4923A`.
- **Type** — Noto Sans Devanagari (900/700) for the Hindi headline, Inter for UI text,
  JetBrains Mono for the live time and road-counter readouts (a nod to a dashboard/meter).
- **Signature element** — the mono-spaced "live" instrument readout (time + on-the-road count)
  paired with the slow-drifting hero image, echoing a vehicle's own dashboard.

## Notes

- The hero image is rendered with `next/image`, `priority` loading, and `object-contain` so the
  tempo's proportions are never distorted.
- All motion (drift, fade-up, pulse) respects `prefers-reduced-motion`.
- The music player is fully keyboard-accessible; swap in your own tracks under
  `public/assets/audio/`.
