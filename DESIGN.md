---
name: ProfGy
description: Personal branding for professionals, built as a calm, premium authority studio.
colors:
  studio-violet: "#7425E0"
  studio-violet-deep: "#5B1DB3"
  studio-violet-soft: "#B48CF0"
  night-ink: "#050507"
  night-surface: "#0B0A0F"
  night-card: "#0E0C14"
  night-soft: "#1B1428"
  paper-mist: "#F4F1FA"
  quiet-mist: "#A29BB0"
  pure-white: "#FFFFFF"
  line-glass: "rgba(255,255,255,0.14)"
typography:
  display-h1:
    fontFamily: "var(--font-ui), Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 6.6vw, 5.6rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.05em"
  display-h2:
    fontFamily: "var(--font-ui), Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 5.4vw, 4.4rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  editorial-h3:
    fontFamily: "var(--font-ui), Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.6vw, 2.9rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "var(--font-ui), Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "var(--font-ui), Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.14em"
  accent-serif:
    fontFamily: "var(--font-serif), Newsreader, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
rounded:
  btn: "12px"
  nav: "18px"
  card: "22px"
  avatar: "28px"
  panel: "44px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "80px"
  section-y: "120px"
components:
  button-primary:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.btn}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.studio-violet}"
    textColor: "{colors.pure-white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper-mist}"
    rounded: "{rounded.btn}"
    padding: "16px 28px"
  card-glass:
    backgroundColor: "rgba(255,255,255,0.06)"
    textColor: "{colors.paper-mist}"
    rounded: "{rounded.card}"
    padding: "30px"
  nav-glass:
    backgroundColor: "rgba(255,255,255,0.07)"
    textColor: "{colors.paper-mist}"
    rounded: "{rounded.nav}"
    padding: "10px 20px"
  input-field:
    backgroundColor: "{colors.pure-white}"
    textColor: "#171717"
    rounded: "16px"
    padding: "0 20px"
    height: "56px"
---

# Design System: ProfGy

## Overview
**Creative North Star: "The Authority Atelier"**

ProfGy is a tailored studio for real expertise: dark, composed, and quietly luminous, where a professional's substance is cut into a clear public presence. The interface should feel like a well-lit atelier at night - deliberate craft, premium materials, and calm confidence rather than marketing noise. Every screen earns trust by giving ideas room, making hierarchy unmistakable, and letting one violet signal guide attention.

The system favors layered glass over heavy blocks, editorial scale over decorative clutter, and measured motion over spectacle. It is built for independent professionals (lawyers, doctors, engineers, entrepreneurs, consultants) who need authority without hype; the work should feel human, credible, and considered. Visual rejections: loud SaaS-gradient marketing, gimmicky 3D, neon gamer energy, generic agency-template layouts, and any treatment that makes expertise feel salesy or cheap.

**Key Characteristics:**
- **Composed authority:** Large editorial type, generous spacing, and a single decisive focal point per section.
- **Layered glass on night:** Frosted translucent surfaces, soft inset highlights, and violet glow resting on deep ink backgrounds.
- **Human craft, not hype:** Organic touches (mascot, soft drift, tactile hover) support trust and never compete with the message.
- **Signal, not noise:** Studio Violet is used sparingly as the action/meaning accent; most of the UI breathes in ink, mist, and glass.

## Colors
A night-studio palette with one confident violet signal. Color creates depth through tonal layering and translucency; it should feel calm, premium, and legible.

### Primary
- **Studio Violet** (`#7425E0` / `rgb(var(--p))`): The core brand signal. Use for primary actions/fills, focus moments, icon accents, glows, and key emphasis. Never flood large surfaces without tonal control.
- **Studio Violet Deep** (`#5B1DB3` / `rgb(var(--pd))`): Pressed/hover depth and darker gradient stops; gives violet weight without turning black.
- **Studio Violet Soft** (`#B48CF0` / `rgb(var(--pl))`): Gentle highlight, links-on-dark accent, subtle glow edges, and decorative light traces.

### Neutral
- **Night Ink** (`#050507` / `rgb(var(--bg))`): The page canvas. Default background for the brand's "after-hours atelier" mood.
- **Night Surface** (`#0B0A0F` / `rgb(var(--w))`): Raised dark surface for menus/overlays and deep panels.
- **Night Card** (`#0E0C14` / `rgb(var(--card))`): Card-level dark surface for contained content.
- **Night Soft** (`#1B1428` / `rgb(var(--soft))`): Soft violet-tinted dark used for ambient blobs, hover fills, and supportive depth.
- **Paper Mist** (`#F4F1FA` / `rgb(var(--ink))`): Primary text on dark. High-clarity, warm-neutral white.
- **Quiet Mist** (`#A29BB0` / `rgb(var(--mute))`): Secondary text, metadata, and supporting copy.
- **Pure White** (`#FFFFFF`): Primary button surface and crisp highlights; used sparingly for maximum contrast.
- **Glass Line** (`rgba(255,255,255,0.14)` / `var(--line)`): The standard hairline border for glass and dark-surface separation.

### Named Rules
**The One-Signal Rule.** Studio Violet is the only loud color. If a second accent appears (e.g., a case-study tint), it must stay muted, contextual, and never compete with the primary action.
**The Legible Night Rule.** Text on Night Ink uses Paper Mist for primary reading and Quiet Mist for secondary; decorative violet text is reserved for short accents, never long body copy.

## Typography
Typography carries the authority. The voice is modern editorial: confident, spacious, and highly readable.

**Display / Body / UI Font:** Bricolage Grotesque (`var(--font-ui)`, system fallback). A characterful grotesk that feels contemporary and crafted; used for headlines, UI, and body.
**Accent Serif:** Newsreader (`var(--font-serif)`, Georgia fallback). A restrained editorial serif reserved for occasional accent use; never the default UI/body voice.

### Hierarchy
- **Display H1** (500, `clamp(2.8rem, 6.6vw, 5.6rem)`, line-height 0.98, tracking -0.05em): The single page claim. Tight, confident, with a masked word-reveal on load; only one H1 per page.
- **Display H2** (500, `clamp(2.3rem, 5.4vw, 4.4rem)`, line-height 1.02, tracking -0.045em): Major section headlines. Editorial scale, short line length (roughly 10-14em).
- **Editorial H3** (400, `clamp(1.8rem, 3.6vw, 2.9rem)`, line-height 1.05, tracking -0.02em): Supporting editorial statements and pull moments.
- **Body** (400, ~1rem-1.2rem, line-height 1.6-1.7, tracking normal): Calm, readable paragraphs in Paper Mist or Quiet Mist; max width ~30-42em.
- **Label / Meta** (600, 0.7rem-0.82rem, line-height 1.2, tracking 0.14-0.18em, uppercase): Eyebrows, tags, and navigation metadata in Quiet Mist or Soft Violet.

## Layout
A centered, generous marketing layout that lets content breathe and keeps the reading line controlled.

- **Container:** Max content width 1180px (`max-w-[1180px]`), centered with 24px horizontal padding (`px-6`).
- **Section rhythm:** Major sections use 80-120px vertical padding (`py-20 md:py-[120px]`); hero fills the viewport (`min-h-screen`) with extra top offset for the fixed nav.
- **Grid:** 12-column mental model expressed as pragmatic CSS grids (hero split ~1.1fr/0.9fr, 3-column cards, footer 12-col). Cards collapse to 1 column on small screens, 2 on md, 3 on lg.
- **Spacing scale:** 4/8/16/24/32/48/80/120px. Prefer fewer, larger gaps over tight packing.
- **Breakpoints (observed):** Tailwind defaults with primary behavior shifts at `sm` (640px), `md` (768px), `lg` (1024px).
- **Density:** Spacious and premium. No dense dashboard packing; whitespace is a trust signal.

## Elevation & Depth
**Philosophy:** Layered glass - dark tonal planes separated by translucency, hairline borders, and soft violet glow. Depth feels like light passing through frosted material, not heavy drop-shadow skeuomorphism.

- **Surfaces:** Glass uses translucent white on dark (`rgba(255,255,255,0.06-0.07)`), a 1px glass line, and `backdrop-filter: blur(18-20px) saturate(1.4-1.5)`. Opaque dark surfaces (`Night Surface/Card/Soft`) sit beneath or behind.
- **Glow:** Violet glow is restrained and functional (CTA emphasis, hero/card hover), never a neon haze over body content.
- **Borders:** 1px `Glass Line` or low-alpha white (`rgba(255,255,255,0.16)`) with a subtle inset top highlight (`inset 0 1px 0 rgba(255,255,255,0.16-0.18)`).

**Shadow Vocabulary**
- **Glass inset** (`inset 0 1px 0 rgba(255,255,255,0.16)`): The default top-edge highlight for glass cards/nav.
- **CTA glow** (`0 12px 24px -10px rgba(116, 37, 224, 0.6)`): Primary button/mark hover lift; small, violet, directional.
- **Card glow** (`0 30px 50px -28px rgba(116, 37, 224, 0.5)`): Hover elevation for interactive cards.
- **Modal bloom** (`0 25px 80px rgba(0,0,0,0.75), 0 0 50px rgba(116,37,224,0.22)`): Deep focus layer for the lead modal.
- **Panel lift** (`0 30px 70px -20px rgba(116,37,224,0.7)`): Final CTA panel presence.

### Named Rules
**The Frost, Not Fog Rule.** Blur and translucency clarify layer hierarchy; content behind glass must never become muddy or reduce text contrast below readable levels.

## Shapes
Rounded, tailored geometry - soft enough to feel human, crisp enough to feel professional.

- **Corner radii (tokens):** buttons 12px, nav 18px, cards 22px, avatars 28px, large panels 44px, pills/full 999px. Inputs use 16px for a friendly, form-specific feel.
- **Borders:** 1px hairlines; 2px only for explicit outlined secondary actions.
- **Form language:** Rounded rectangles dominate. Circles are reserved for icons, avatars, and ambient blobs. The brand lockup is a horizontal wordmark placed directly on the surface without a container. Organic blob morphing is limited to ambient/mascot stage decoration.
- **Clipping:** Media/cards clip to radius; glows may bleed softly but never obscure content.

## Components

### Buttons (Primary / Secondary / Text-link)
Tailored, tactile controls with a confident fill and a measured hover slide.
- **Primary (Magnetic/CTA):** Pure White fill, Night Ink text, 12px radius, 16px 28px padding, semibold. Hover slides a Studio Violet fill up from below (`translateY` reveal, ~350ms) and text turns white with a soft violet glow; active scales to 0.94-0.97. Used for "Let's Talk" / "Build my brand".
- **Secondary (Outline):** Transparent fill, Paper Mist text, 2px Paper Mist/ink border, 12px radius, matching padding. Hover shifts border/text toward violet/white; no heavy fill.
- **Text/Inline link:** Paper Mist or Studio Violet Soft text with a 2px violet underline that scales in from the right (nav) or a simple color shift. Focus-visible uses a 2px Studio Violet ring.

### Navigation (Glass Header)
A floating frosted bar that stays quiet until needed.
- **Shape/Color:** 18px radius, glass fill (`rgba(255,255,255,0.07)`), 1px Glass Line, inset highlight, 20px blur. Scrolled state deepens to `rgba(24,18,36,0.75)` with soft shadow.
- **Behavior:** Fixed, hides on scroll down / shows on scroll up (transform only). Active section link marked by a violet underline; mobile drawer is a dark blurred panel with staggered links and a full-width CTA.

### Cards (Service / Work / Pricing)
Glass or tonal containers that lift gently on interaction.
- **Service card:** Glass surface (white 6%, 16% border, inset highlight), 22px radius, 30px padding, min height ~260px. Hover lifts (-2.5px translate, slight scale) with a violet card-glow and a cursor spotlight; icon tile shifts from Night Ink to Studio Violet.
- **Work card:** Tinted dark/glass surface, 22px radius, 3:4 aspect, media-led with an overlay that rises on hover/focus. Tag pill uses dark translucent chip.
- **Pricing card:** 28px radius glass/gradient surface; presents one International-only set of three USD plans, with Growth as the featured "Most Popular" tier (violet border/glow and pill). Includes plan label, price, feature list with violet checkmarks, and a CTA.

### Process Media (Timeline)
Step-matched imagery supports the seven-step process without competing with the copy.
- **Frame:** 4:3 rounded media frame (`rounded-card`, 1px white/12 border) using `next/image` with `object-cover`; images fade in on load, and a dark numbered placeholder remains visible if an image fails to load.
- **Layout:** Images alternate opposite the process cards in desktop rows; mobile retains the existing text-only timeline.
- **Assets:** Seven step-matched photographs stored at `public/images/process/01.jpg` through `public/images/process/07.jpg` (Research through Optimize).

### Inputs (Lead Form)
Clean paper fields on a dark glass modal - trustworthy and easy to complete.
- **Field:** Pure White fill, near-black text (`#171717`), 16px radius, 56px height, 20px horizontal padding, 16px font size (prevents iOS zoom). Placeholder Quiet/neutral gray.
- **States:** Default transparent/borderless on white; focus shows Studio Violet border and 4px violet ring (`ring-primary/25`); error shows red border/ring with inline message. Labels are visually hidden but present for accessibility.

### Modal / Overlay (Lead Modal)
A focused, premium capture moment with a violet "ink bloom".
- **Surface:** Deep glass (`rgba(25,20,48,0.94)`), 28px border on modal, 1px violet-tinted border, modal-bloom shadow, 24px blur. Mobile becomes a bottom sheet with drag handle.
- **Behavior:** Origin-aware bloom open, spring card motion, focus trap, Escape/overlay close, body scroll lock. Mascot peeks over the top as a human, reassuring touch.

### Chips / Tags
Small rounded metadata pills (full radius or 999px) with muted borders/fills; used for "Concept work", pricing descriptors, and plan badges.

## Do's and Don'ts

### Do
- **Do** anchor each section with one clear Display headline and a short supporting line in Quiet Mist (`#A29BB0`) at a comfortable reading width (max ~30-42em).
- **Do** use Studio Violet (`#7425E0`) for primary actions, focus, and key signals; keep the rest of the UI in Night Ink/Paper Mist/Glass.
- **Do** build depth with layered glass tokens (rgba(255,255,255,0.06-0.07) + `rgba(255,255,255,0.14)` border + inset highlight + 18-20px blur) before adding shadow.
- **Do** keep motion measured (200-850ms, reveal/spring easings) and honor `prefers-reduced-motion` by disabling transforms/animations.
- **Do** preserve the "organic, no fake proof" trust posture - concept work must remain labeled, and copy must stay specific and credible.

### Don't
- **Don't** introduce loud multi-color gradients, neon palettes, or gamer/glossy 3D effects; the brand is a calm night atelier, not a hype reel.
- **Don't** use Studio Violet for long body paragraphs or large low-contrast text blocks; it fails the quiet, legible-night character.
- **Don't** flatten the system into generic gray SaaS cards or over-decorate it with ornamental borders; keep glass, spacing, and type doing the work.
- **Don't** crowd sections with dense grids or more than one primary CTA per view; premium authority needs breathing room.
- **Don't** invent testimonials, metrics, logos, or claims not supported by real evidence.
