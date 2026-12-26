# Abdelrahman Sameh — Full-Stack Web Developer Portfolio

An editorial, forest-green & emerald interactive full-stack portfolio built with **Next.js 16**, **Framer Motion**, and a continuous **Scroll Journey** experience.

- **Email**: `samehboody2@gmail.com`
- **Phone / WhatsApp**: `01220037270` (`+201220037270`)

## Key Features

1. **Advanced Animation System** (`src/components/MotionPrimitives.tsx`):
   - GPU-friendly Framer Motion reveals, masked text entrances, scroll-linked parallax, animated counters, magnetic CTA wrappers, and subtle 3D tilt project cards.
   - Wrapped in `<MotionConfig reducedMotion="user">` so `prefers-reduced-motion` is respected automatically.
2. **Interactive Scroll Journey** (`src/components/ScrollJourney.tsx`):
   - Top razor-thin emerald progress bar + fixed right-edge vertical journey map connecting all 6 stages (`01 Intro` → `06 Contact`) with animated path fill and smooth stage markers.
3. **Real Photos & Hero Polish**:
   - Features Abdelrahman's 4 real photos (`public/images/abdelrahman-*.jpg`) in the hero portrait, `"Let's Talk"` avatar, and the **"Beyond the Terminal"** gallery strip.
   - Interactive mouse-following emerald spotlight + scroll-parallax watermark.
4. **Projects & Stack Hierarchy**:
   - Animated `layoutId` category filters, smooth `AnimatePresence` transitions, 3D tilt hover sheen, and direct **Code** / **Live** links.
   - Core/primary technologies highlighted in deep forest green inside the 13-tool matrix.
5. **Real Resend Contact Form** (`src/lib/resend/client.ts`, `src/app/api/contact/route.ts`):
   - Server-side Zod validation, honeypot spam field, minimum submit-time guard, per-IP rate limiting, duplicate submission lock, and honest error reporting (never fakes delivery if email isn't configured or fails).

## Resend Contact Form Setup

Copy `.env.example` to `.env.local` and set these server-side variables:

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_EMAIL=samehboody2@gmail.com
RESEND_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

For production, verify a domain in Resend and set `RESEND_FROM_EMAIL` to an address on that domain. Never prefix these variables with `NEXT_PUBLIC_`.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
