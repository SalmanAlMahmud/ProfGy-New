# ProfGy — Personal Branding for Professionals

[![Next.js](https://img.shields.io/badge/Next.js-15.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Private-purple?style=flat-square)](#)

> **"Your expertise deserves a stronger presence."**  
> ProfGy is a high-performance, organic-growth personal branding website tailored for legal counsel, medical specialists, technical architects, founders, and management consultants. Built with zero paid-media vanity metrics, zero fake testimonials, and engineered for institutional authority.

---

## 🌟 Key Highlights & Architecture

### 1. Living Interface & Micro-Interactions
* **Inline SVG Mascot ("Prof")**:
  * Idle breathing physics ($4.5\text{s}$ vertical bob and body scale).
  * 0-latency dual pupil pointer tracking via a shared requestAnimationFrame engine.
  * Interactive states: waving greeting, triple-click secret routine, and speech bubbles.
* **Idle Director & State Machine**:
  * Attentive ambient engine running in a centralized worker listener.
  * Local time-aware greetings ("Good morning", "Working late? Same.").
  * Reduced-motion fallback and automatic background dimming when idle.
* **Custom Magnetic Cursor**:
  * Dual-layer cursor: instant-tracking inner white dot (`mix-blend-mode: difference`) paired with a smooth lerped follower ring.
  * Dynamic modes triggered via HTML attributes (`data-cursor="cta"`, `data-cursor="meet"`, `data-cursor="link"`, `data-cursor="view"`).
  * Automatically suppressed on touch devices and form input fields.
* **"Ink Bloom" Lead Capture Dialog**:
  * The inquiry modal expands directly out of the exact button clicked using dynamic CSS coordinates and radial clip-path geometry (`circle(0)` to `circle(150vmax)`).
  * Peeking mascot that tracks active form input fields and reacts to submission events.
  * Keyboard focus trap, ESC dismissal, and mobile swipe-to-close gestures.

### 2. Design & Atmospheric Art Direction
* **Alternating Section Rhythm**: Clean, high-impact section rhythm alternating between rich ambient violet gradients and deep obsidian black (`#050507`), creating maximum visual contrast for glass cards and editorial typography.
* **Spring Physics Pop Animations**: Service cards scroll into view with tactile spring curves (`cubic-bezier(0.34, 1.5, 0.64, 1)`) and staggered column delays.
* **Performance & Motion Budgeting**:
  * Automatic frame rate monitor: switches to a low-overhead "lite mode" if a device drops below $40\text{fps}$.
  * Fully compliant with `prefers-reduced-motion: reduce`.

### 3. Lead Generation & Spam Protection API
* **Route Handler (`POST /api/lead`)**:
  * Validated server-side using strict **Zod** schema.
  * Invisible honeypot field trapping automated bots.
  * Submission velocity guard (rejects forms completed in $< 2\text{s}$).
  * Distributed rate limiting via **Upstash Redis** (with graceful in-memory fallback).
  * International phone normalization using **`libphonenumber-js`**.
  * Permanent lead storage in **Neon PostgreSQL** before notifications are attempted, with idempotency protection against duplicate submissions.
  * Primary email alerts via the **Resend API**, with delivery status tracked per stored lead.
  * Optional best-effort secondary channels: **Telegram Bot** and **Google Sheets** webhook.

---

## 🛠️ Tech Stack

* **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
* **Library**: [React 19](https://react.dev/)
* **Language**: [TypeScript 5](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/)
* **Smooth Inertia Scrolling**: [Lenis](https://github.com/darkroomengineering/lenis)
* **Animation & Springs**: [Motion](https://motion.dev/) & [GSAP ScrollTrigger](https://gsap.com/)
* **Schema Validation**: [Zod](https://zod.dev/)
* **Phone Normalization**: [libphonenumber-js](https://gitlab.com/catamphetamine/libphonenumber-js)

---

## 📂 Project Structure

```text
profgy/
├── src/
│   ├── app/                      # App Router routes & layouts
│   │   ├── api/lead/route.ts     # Lead submission API endpoint
│   │   ├── about/page.tsx        # Agency mission & organic philosophy
│   │   ├── case-studies/page.tsx # Transformation concept frameworks
│   │   ├── privacy/page.tsx      # Privacy policy & disclosures
│   │   ├── services/page.tsx     # Capabilities & deliverables catalog
│   │   ├── layout.tsx            # Root layout with schemas & providers
│   │   ├── page.tsx              # Landing page assembly
│   │   ├── opengraph-image.tsx   # Dynamic Satori OG image generator
│   │   ├── robots.ts             # Search engine crawler directives
│   │   └── sitemap.ts            # Dynamic XML sitemap generator
│   ├── components/
│   │   ├── cursor/               # Custom cursor engine
│   │   ├── layout/               # Header, Footer, navigation
│   │   ├── living/               # Mascot, FloatingCards, AuroraBackground, IdleDirector
│   │   ├── modal/                # LeadModal, LeadForm, ModalProvider
│   │   ├── sections/             # Hero, WhoWeHelp, Services, Process, Work, WhyProfgy, FinalCta
│   │   ├── seo/                  # JsonLd schemas & metadata injection
│   │   └── ui/                   # MagneticButton, SplitHeading, Reveal, SmoothScrollProvider
│   ├── content/                  # Structured copy & content schemas
│   │   ├── site.ts               # Core metadata & navigation
│   │   ├── personas.ts           # 5 professional archetype portraits
│   │   ├── services.ts           # 6 core service deliverables
│   │   ├── process.ts            # 7-step organic growth methodology
│   │   └── work.ts               # Concept transformation studies
│   ├── hooks/                    # useReducedMotion, useIsTouch
│   └── lib/                      # pointer.ts, motion.ts, motionBudget.ts, seo.ts, leadSchema.ts
├── public/                       # Favicons, icons, and static assets
├── .env.example                  # Environment configuration template
├── next.config.ts                # Next.js compiler & analyzer options
└── tailwind.config.ts            # Custom design tokens, easings, & keyframes
```

---

## 🚀 Getting Started

### 1. Prerequisites
* **Node.js**: `v18.18.0` or higher (Node 20+ recommended)
* **npm**, **pnpm**, or **yarn**

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/<your-username>/profgy.git
cd profgy
npm install
```

### 3. Environment Variables
Copy `.env.example` to create your local environment file:
```bash
cp .env.example .env.local
```

The lead API requires these server-side variables:

| Variable | Purpose |
| :--- | :--- |
| `DATABASE_URL` | Neon PostgreSQL connection string used for permanent lead storage. |
| `RESEND_API_KEY` | Resend API key used for lead notification emails. |
| `RESEND_FROM_EMAIL` | Sender address verified in your Resend account/domain. |
| `LEAD_NOTIFY_EMAIL` | Inbox that receives new lead alerts (set to `profgyofficial@gmail.com`). |

Never prefix database or email credentials with `NEXT_PUBLIC_`, and never commit real values from `.env.local`.

#### Neon PostgreSQL setup
1. Create a Neon project and database.
2. Copy the database connection string into `DATABASE_URL` in `.env.local` and in your deployment environment.
3. Apply the migration in `db/migrations/001_create_leads.sql`. You can run it from the Neon SQL editor, or with `psql`:

```powershell
psql "$env:DATABASE_URL" -f db/migrations/001_create_leads.sql
```

The `leads` table stores the validated submission, derived pricing context, source/attribution fields, and email delivery state (`pending`, `sending`, `sent`, or `failed`), including the Resend message ID or a sanitized error.

#### Resend email setup
1. Create a Resend API key and set `RESEND_API_KEY`.
2. Verify a sending domain or sender in Resend, then set `RESEND_FROM_EMAIL` to that exact verified sender. There is no fallback sender; email delivery fails safely until a verified sender is configured.
3. Set `LEAD_NOTIFY_EMAIL` to the destination inbox.

#### Lead storage and delivery behavior
- A validated lead is saved to PostgreSQL before email delivery is attempted. Database failures return an error response and do not attempt email.
- Submitting the same form again reuses an idempotency key, so retries do not create duplicate rows or duplicate emails.
- Email failures are recorded on the stored lead with `email_status = 'failed'`; the lead is retained. Successful delivery is recorded only after Resend accepts the request and returns a message ID.
- The optional Google Sheets webhook and Telegram bot are best-effort secondary notifications only. They are not the source of truth and are not retried automatically.
- There is no automatic email retry worker in the current implementation.

### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts local Next.js development server with hot-reload |
| `npm run build` | Compiles optimized production bundle and runs static site generation |
| `npm run start` | Runs the production server on compiled `.next` artifacts |
| `npm run lint` | Runs ESLint analysis across TypeScript and React files |
| `npm run analyze` | Generates interactive visual bundle analyzer reports |
| `npm run lhci` | Runs Lighthouse CI against the production build |

---

## 🌐 Deployment to Vercel

ProfGy is optimized for seamless zero-configuration deployment on **Vercel**:

### Deploy via Git
1. Push your code to GitHub, GitLab, or Bitbucket:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/profgy.git
   git push -u origin main
   ```
2. Import the repository in [Vercel Dashboard](https://vercel.com/new).
3. In **Project Settings → Environment Variables**, configure your keys:
   * `DATABASE_URL`: Neon PostgreSQL connection string for lead storage.
   * `RESEND_API_KEY`: Resend API key for lead notification emails.
   * `RESEND_FROM_EMAIL`: Verified Resend sender address.
   * `LEAD_NOTIFY_EMAIL`: Destination inbox for inquiry alerts.
   * `NEXT_PUBLIC_SITE_URL`: Your live domain (e.g. `https://profgy.com`).
   * `NEXT_PUBLIC_WHATSAPP_NUMBER`: Direct WhatsApp contact fallback number.
   * `NEXT_PUBLIC_DEFAULT_COUNTRY`: Default ISO country code for phone parsing (defaults to `BD`).
4. Apply `db/migrations/001_create_leads.sql` to the production Neon database before deploying.
5. Click **Deploy**.

---

## 🔒 Security & Privacy Practices

* **No invasive third-party ad pixels**: Zero tracking scripts, cookies, or retargeting beacons.
* **Strict CORS & Input Sanitization**: JSON-LD scripts are sanitized against injection attacks; lead submissions are validated with strict regex and type assertions.
* **Transparency disclosures**: All case studies and portfolio artifacts feature explicit *"Concept Work"* disclosures.

---

## 📄 License

Proprietary © ProfGy. All rights reserved.
