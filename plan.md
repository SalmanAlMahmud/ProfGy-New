# Who We Help — Video Carousel Update Plan

Scope: only `src/components/sections/WhoWeHelpGrid.tsx` and
`src/components/sections/WhoWeHelpGrid.module.css`. `WhoWeHelp.tsx`,
`src/content/personas.ts`, page order, and global CSS stay untouched.

## Keep working

- Cards continuously move right to left in a seamless loop.
- A video plays only while the mouse is over its card, then pauses and resets.
- Tap to play/pause on touch, Enter/Space on keyboard.
- Videos from `/public/videos/professions/`, video only, no images.
- Profession pill under each card, description overlay, existing heading.

## 1. Concave 3D curve (FIX 1)

- Repeat the five personas until there are at least 14 cards (5 x 3 = 15).
- Each card is absolutely positioned at the stage center.
- On mount and resize:
  - `W = max(stage.clientWidth, 700)`
  - `R = W * 0.6`
  - `stage.style.perspective = R + "px"`
  - `step = cardWidth + gap`
- Per frame, for card `i`:
  - `s = wrap(i * step + offset, 15 * step)` into `[-total/2, +total/2)`
  - `a = s / R`
  - hide the card when `abs(a) > 1.05`
  - `transform: translate(-50%,-50%) translate3d(R*sin(a), 0, R*(1-cos(a))) rotateY(-a rad)`
- Replace the CSS keyframe marquee with a `requestAnimationFrame` loop.
- Responsive stage height so enlarged side cards and pills are not clipped.

## 2. Alignment (FIX 2)

- Remove the vertical stagger.
- All cards share the same width, height, vertical center, and spacing.

## 3. User control (FIX 3)

- Mouse drag and touch swipe with momentum.
- Previous/next buttons glide exactly one card, styled to match the site.
- Left/right arrow keys when the carousel has focus.
- Auto movement pauses on hover, focus, drag, or while a video plays.
- Auto resumes about 2 seconds after interaction, never while the pointer is
  still over the carousel.
- A real drag suppresses the card tap/click.
- Stage uses `touch-action: pan-y` so vertical page scrolling still works.

## Performance and accessibility

- Per-frame updates via refs/DOM (`transform`, `visibility`, `opacity`), not
  React state.
- `IntersectionObserver` stops the loop and pauses videos when off screen.
- `prefers-reduced-motion`: no auto movement and no inertia; drag and
  prev/next still work (nav snaps).
- Repeated copies are `aria-hidden` and `tabIndex={-1}`.
- Stage is a labeled carousel region with a visible focus ring and a screen
  reader hint for the arrow keys.

## Verification

- `npx tsc --noEmit`
- `npm run build`
- Fix any errors introduced by these changes.

---

# Process — Desktop Layout Redesign Plan

Scope: only `src/components/sections/Process.tsx` and
`src/components/sections/ProcessTimeline.tsx`. `src/content/process.ts`,
other sections, global typography, and global CSS stay untouched. No new
dependencies.

## 1. Heading and page structure

- Remove the desktop sticky left column and the `0.8fr / 1.2fr` grid.
- Keep the dark section background, ambient purple glow, container width,
  padding, fonts, and all existing text.
- Below `lg`: keep the existing left-aligned heading/subtitle above the
  timeline.
- At `lg` and up: center the heading and subtitle across the full container
  width, then render the timeline below.

## 2. Desktop timeline (lg and up)

- Keep the existing mobile timeline inside `lg:hidden`.
- Add a `hidden lg:block` desktop timeline with one continuous vertical rail
  at the exact horizontal center.
- The purple fill line and glowing spark travel over that rail.
- Each step is a `1fr | line with circle | 1fr` grid row:
  - Odd steps (1, 3, 5, 7): content card left, image right.
  - Even steps (2, 4, 6): image left, content card right.
  - Circle is centered on the rail and vertically centered with its row.
  - Card and image share equal width and equal row height.
  - Card shows the step number top-left, then title and description.
  - Image uses a 4:3 rounded frame.
- Generous vertical spacing between rows.

## 3. Animation

- Keep the current ScrollTrigger progress behavior: line fill, spark, active
  step, and purple circles when reached.
- Use one progress trigger on the shared wrapper so mobile and desktop refs
  stay in sync.
- Recalculate ScrollTrigger positions for the new layout, with
  `invalidateOnRefresh` and a refresh after setup.
- Desktop card/image reveal via `gsap.matchMedia("(min-width: 1024px)")`:
  each item fades in and slides gently from its own outer side.
- Reduced motion skips reveal animations and shows the full line.

## 4. Images and placeholders

- Render `next/image` from `/images/process/01.jpg` through `07.jpg`.
- Use `fill`, `object-cover`, `aspect-[4/3]`, rounded frame, and descriptive
  alt text per step.
- `public/images/process/` currently has no files, so a dark placeholder with
  the step number sits behind each image.
- Images fade in on load; `onError` keeps the placeholder visible. No images
  are generated or downloaded.

## 5. Verification

- Run `npx tsc --noEmit` and `npm run build` sequentially.
- Fix any errors introduced by these changes.

---

# Pricing Section + Region Logic Plan

Scope: add a new Pricing section (static shell + client cards), add typed
pricing content, add middleware.ts for geo/cookie region resolution, and wire
the section into page.tsx. No existing Hero/Header/Services/Process/Work/
WhyProfgy/FinalCta section files modified. No new dependencies.

## Files to create/change

- Create src/content/pricing.ts (typed BD/intl packages + campaign terms)
- Create src/lib/region.ts (region type/constants/helpers)
- Create src/middleware.ts (query override, cookie, geo header detection)
- Create src/components/sections/Pricing.tsx (section shell)
- Create src/components/sections/PricingCards.tsx (client cards/skeleton/switch)
- Edit src/app/page.tsx (insert <Pricing /> between Work and WhyProfgy)

## Content

- Use the exact package names, prices, feature wording, notes, and campaign
  terms provided by the user.
- International: $, "Remote Personal Branding", 3 monthly packages.
- Bangladesh: ?, "Full-Service Personal Branding", 3 monthly packages.
- Campaign terms shown to both regions; international footage note shown only
  under international cards.

## Region resolution

Order (first match wins):
1. pg_region cookie (d | intl) - manual override or middleware-set.
2. Middleware reads country header (x-vercel-ip-country / cf-ipcountry);
   sets pg_region=bd for BD, else intl.
3. Client fallback only when no cookie exists: Asia/Dhaka timezone => d.
4. Default intl.

Rules:
- ?region=bd|intl sets cookie, overrides detection, then middleware redirects
  to the same URL without the egion query param.
- Only the resolved region's package cards render in the DOM.
- No cookies() / headers() in the page. Homepage stays static.
- No hydration mismatch / flash: initial client render shows a fixed-height
  skeleton until region is resolved, then swaps.
- Discreet switch link under cards sets cookie and swaps in place (keyboard
  accessible).

## UI

- id="pricing", centered SplitHeading, short subtitle.
- 3 desktop columns; Growth middle card is taller/raised with "Most Popular"
  badge and subtle purple glow.
- Mobile stacks cards with Growth first (CSS order), others follow.
- Card: pill label, large price + /month, one-line tagline, divider, real
  ul/li checklist with small purple check icons (ria-hidden), CTA button
  pinned to bottom (mt-auto / flex column).
- Campaign terms quiet strip under cards; footage note only for international.
- CTA opens existing lead modal via useModal().open(...) with source carrying
  region+package (pricing:intl:growth style) without changing modal behavior.
- Dark/glass/purple ProfGy styling, Reveal animations, visible focus rings,
  reduced-motion respected.

## Verification

- 
px tsc --noEmit
- 
pm run build
- Fix any errors introduced by these changes.

---

# Pricing Section + Region Logic Plan

Scope: add a new Pricing section (static shell + client cards), add typed
pricing content, add middleware.ts for geo/cookie region resolution, and wire
the section into page.tsx. No existing Hero/Header/Services/Process/Work/
WhyProfgy/FinalCta section files modified. No new dependencies.

## Files to create/change

- Create src/content/pricing.ts (typed BD/intl packages + campaign terms)
- Create src/lib/region.ts (region type/constants/helpers)
- Create src/middleware.ts (query override, cookie, geo header detection)
- Create src/components/sections/Pricing.tsx (section shell)
- Create src/components/sections/PricingCards.tsx (client cards/skeleton/switch)
- Edit src/app/page.tsx (insert <Pricing /> between Work and WhyProfgy)

## Content

- Use the exact package names, prices, feature wording, notes, and campaign
  terms provided by the user.
- International: $, "Remote Personal Branding", 3 monthly packages.
- Bangladesh: ৳, "Full-Service Personal Branding", 3 monthly packages.
- Campaign terms shown to both regions; international footage note shown only
  under international cards.

## Region resolution

Order (first match wins):
1. pg_region cookie (d | intl) - manual override or middleware-set.
2. Middleware reads country header (x-vercel-ip-country / cf-ipcountry);
   sets pg_region=bd for BD, else intl.
3. Client fallback only when no cookie exists: Asia/Dhaka timezone => d.
4. Default intl.

Rules:
- ?region=bd|intl sets cookie, overrides detection, then middleware redirects
  to the same URL without the egion query param.
- Only the resolved region's package cards render in the DOM.
- No cookies() / headers() in the page. Homepage stays static.
- No hydration mismatch / flash: initial client render shows a fixed-height
  skeleton until region is resolved, then swaps.
- Discreet switch link under cards sets cookie and swaps in place (keyboard
  accessible).

## UI

- id="pricing", centered SplitHeading, short subtitle.
- 3 desktop columns; Growth middle card is taller/raised with "Most Popular"
  badge and subtle purple glow.
- Mobile stacks cards with Growth first (CSS order), others follow.
- Card: pill label, large price + /month, tagline, divider, real
  ul/li checklist with small purple check icons (ria-hidden), CTA button
  pinned to bottom (mt-auto / flex column).
- Campaign terms quiet strip under cards; footage note only for international.
- CTA opens existing lead modal via useModal().open(...) with source carrying
  region+package (pricing:intl:growth style) without changing modal behavior.
- Dark/glass/purple ProfGy styling, Reveal animations, visible focus rings,
  reduced-motion respected.

## Verification

- 
px tsc --noEmit
- 
pm run build
- Fix any errors introduced by these changes.
