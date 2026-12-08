# FORME: Milestone 1.1 (brand, design system and public website)

**Shape the Future of Business.** FORME is a connected business technology ecosystem of three products: AutomateHQ (automation), MarketLoop (commerce) and RouteX (logistics).

This first milestone covers **Phase 2 (brand and design system)** and **Phase 3 (public website)** of the build plan. The platform itself (accounts, dashboard, the three products, admin center, payments) is **not built yet**; see "Status report" below.

---

## What changed in version 1.1

* **Fixed the React error** "Attempted to synchronously unmount a root while React was already rendering" (it appeared in `npm run dev`, pointing at the product labels in `src/components/hero/HeroScene.tsx`).
  * *Cause:* the labels used the `Html` component from `@react-three/drei`. It creates a second, separate React root and unmounts it synchronously during React's commit phase, which React 19 forbids. React Strict Mode (on in development) deliberately mounts, unmounts and remounts components, so the error fired on every page load.
  * *Fix:* the labels are now ordinary HTML elements that the 3D scene positions every frame (it projects each card's 3D point to screen pixels). There is no second React root, so there is nothing to unmount unsafely. The 3D scene, animations, camera, lighting, label styling and responsive behaviour are unchanged. No packages were downgraded.
  * *Checked in development mode:* initial load, navigating away from the home page and back (the scene unmounts and remounts), resizing between desktop and phone, with the browser console watched throughout: no errors or warnings.
* **Bolder colour.** Black and white remain the foundation, and each product now has one strong signature colour: **electric violet** (AutomateHQ), **signal green** (MarketLoop) and **vivid orange** (RouteX). They colour the 3D glass segments and lighting, the label dots, the flat ring, the product cards, the interface previews, the dashboard ring and the founder ring. Body text is also brighter and glass edges are crisper. Change the three colours in one place: `productColors` in `src/lib/site-config.ts`.

---

## Run it on your laptop (Windows)

1. **Check Node.js.** Open Command Prompt and type `node -v`. You need **v20.9 or newer** (v22 LTS is best). If it is missing or older, install the LTS version from nodejs.org.
2. **Unzip** the download. You get a folder called `forme`. Keep it separate from any older project folder.
3. **Open it in VS Code:** File > Open Folder > choose `forme`.
4. **Open a terminal:** Terminal > New Terminal. Then run:
   ```
   npm install
   ```
   This downloads the libraries the site needs (about 1 to 3 minutes). A yellow notice saying `eslint@9 ... is no longer supported` is harmless and can be ignored.
5. **Start the site:**
   ```
   npm run dev
   ```
   Wait for the word `Ready`, then open **http://localhost:3000** in Chrome or Edge.
6. **Success looks like:** a black page with the headline "Shape the Future of Your Business." and a 3D glass ring on the right. If your computer cannot do 3D, you see a flat glowing ring instead. That is intentional.
7. **Stop the site:** click in the terminal and press `Ctrl + C`.

## Where to change things (no coding needed for routine content)

| What | File |
| --- | --- |
| Company email, phone, address, social links | `src/lib/site-config.ts` (the `company` block) |
| Founder biography, portrait, professional links | `src/lib/site-config.ts` (the `founder` block). Put the photo in `public/` and set `photo: "/your-file.jpg"` |
| Product names, descriptions, feature lists | `src/lib/site-config.ts` (the `products` list) |
| Plan names and prices | `src/lib/site-config.ts` (the `plans` list). Prices are **not invented**: they say "Announced at launch" until you set them |
| Privacy Policy and Terms of Service text | `src/lib/legal.ts` |

Save the file and the browser updates by itself.

## Make the contact form deliver email (optional)

The form validates input and has spam and rate protection. Until email is connected it tells visitors honestly that delivery is not set up (it never pretends a message was sent).

1. Create an account at resend.com and verify a sending domain or address.
2. Copy `.env.example` to a new file named `.env.local`.
3. Fill in `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
4. Stop and restart `npm run dev`.

**This integration has not been tested with real credentials.** Send yourself a test message before relying on it.

## Checks you can run

| Command | What it does |
| --- | --- |
| `npm run typecheck` | Checks the code for type mistakes |
| `npm run lint` | Checks code quality rules |
| `npm run build` | Builds the production version of the site |
| `npm start` | Runs the production build (run `npm run build` first) |
| `npm run brand` | Re-creates every logo file from `src/lib/brand-geometry.mjs` |

## Brand

* The "O" in FORME is a ring of three arcs: one ecosystem, three solutions.
* Logo files: `public/brand/` (wordmark and icon for light and dark backgrounds, a single-colour version, a stacked version, app icons). Favicon: `src/app/icon.svg`.
* Colours: black and white foundation plus three product colours (`productColors` in `src/lib/site-config.ts`). The logo itself stays monochrome. Headlines: Bodoni Moda. Body text: Hanken Grotesk (both open-licence fonts, installed from npm, no external requests).

## Project map

```
src/app/            pages (home, products, three product pages, pricing, about, contact, login, register, privacy, terms)
src/app/api/contact the contact form endpoint
src/components/     hero (3D scene), sections, previews (interface illustrations), layout, ui
src/lib/            site-config.ts (content), legal.ts, brand-geometry.mjs (logo)
public/brand/       logo files
docs/screenshots/   screenshots of the current design
```

## Status report

### Fully implemented and tested
* Brand: wordmark, icon, one-colour and stacked logos, favicon, app icons (rendered and inspected).
* All 12 public pages plus a branded 404 page. Every page returns correctly from the production server, has one main heading, and has no sideways scrolling at 390, 768 and 1440 pixel widths.
* Cinematic hero: real-time 3D glass ring (three segments, one per product) with a card per product, mouse parallax, scroll response, pause when off screen, and an automatic flat fallback.
* The React rendering error above is fixed and verified in development mode.
* Liquid-glass design system, scroll reveals, magnetic buttons, pointer-following glass highlight, animated interface previews for the three products and the dashboard.
* Responsive layouts including a mobile menu; reduced-motion support (all content visible, no animation).
* Contact endpoint behaviour: honest "not configured" reply, validation, spam trap, size limit, rate limit.
* TypeScript check, lint and production build pass, and a clean install from the lockfile works.

### Implemented but awaiting credentials
* Contact email delivery through Resend (needs your API key and sender address; untested with real credentials).

### Partially implemented
* Founder section: layout is done; biography, portrait and links are placeholders for you to fill in.
* Pricing page: plan structure only. Prices and limits are left for you to set.
* Privacy Policy and Terms: working draft text with `[To be confirmed]` markers. **A lawyer must review them before launch.**
* Login and Register pages: designed, but deliberately switched off with an explanation.

### Not yet implemented
* Accounts, onboarding, workspaces, multi-tenant database and roles (Phases 4, 11, 12).
* The unified dashboard (Phase 5) and the real AutomateHQ, MarketLoop and RouteX functionality (Phases 6 to 8). The interface previews on the website are illustrations and contain no real data.
* CRM, finance, team management, notifications, integrations (Phase 9).
* Founder admin center for editing website content without code (Phase 10).
* Subscriptions and payments with Stripe and Paystack (needs your credentials).
* Social-share image, analytics, deployment configuration.

## Testing results (what was actually run)

* `npx tsc --noEmit`: no errors. `npx eslint .`: no problems. `next build`: succeeded, 20 static pages.
* Production server: all routes returned HTTP 200 (unknown address returns the 404 page); security headers present; no `X-Powered-By` header.
* Contact API: valid message with email not configured returned 503 (no false success); bad email, short message and missing name returned 422; filled spam trap and malformed data returned 400; oversize body returned 413; GET returned 405; the 6th rapid request returned 429. In a real browser the form showed the honest error and never a success message.
* Real headless Chromium: hero with 3D on desktop and mobile, flat fallback, mobile menu, every home section, MarketLoop, Pricing, About, Contact and Login pages, no console errors.
* Reduced motion: all headline words and fade-in elements were visible immediately.
* Screenshots of the current design are in `docs/screenshots/` (captured with a headless browser, so real devices may look slightly different).

## Known limitations

* The 3D scene was tested only in a software renderer. Speed on real phones and graphics cards has **not** been measured. Test on a mid-range Android phone before launch.
* Only Chromium was tested. Check Safari and Firefox.
* The contact rate limiter lives in memory: fine for one server, but a shared store (such as Redis) is needed for several servers.
* No Open Graph share image yet. No analytics (the privacy draft says so; update it if you add any).
* The React Bits library was not installed. The same techniques (word-mask text reveals, pointer spotlight, magnetic buttons, animated backgrounds) were written directly in this project, so there are no extra licences to check. If you want specific React Bits components, name them and they will be checked for licence and compatibility first.

## What comes next

Phase 4 (accounts and onboarding) needs a database. The plan is Supabase (PostgreSQL) with row-level security for tenant isolation. You will need to create a free Supabase project; the exact steps will be given when that phase starts.
