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
5. **Real Gmail Backend Contact Form** (`src/lib/gmail/client.ts`, `src/app/api/contact/route.ts`):
   - Server-side Zod validation, honeypot spam field, minimum submit-time guard, per-IP rate limiting, duplicate submission lock, and honest error reporting (never fakes delivery if email isn't configured or fails).

## Gmail Setup (Choose Option A or Option B)

Copy `.env.example` to `.env.local`:

### Option A — Gmail App Password SMTP (Fastest, 2 minutes)
1. Enable 2-Step Verification on your Google Account (`samehboody2@gmail.com`).
2. Create an App Password at Google Account → Security → App Passwords.
3. Add to `.env.local`:
   ```env
   GMAIL_USER=samehboody2@gmail.com
   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
   CONTACT_TO_EMAIL=samehboody2@gmail.com
   ```

### Option B — Gmail API OAuth2
Add `GMAIL_USER`, `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, and `GMAIL_REFRESH_TOKEN` to `.env.local`. The backend automatically prioritizes Gmail OAuth2 when all 4 are present.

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
