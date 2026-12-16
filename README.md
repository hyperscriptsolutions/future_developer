# Future Developer – A School of Competition (Rohtak)

Official static website for **Future Developer – A School of Competition** (`https://futuredeveloper.co.in/`), built with **Astro (static output) + Tailwind CSS + vanilla TypeScript**.

## Tech Stack
- **Framework:** Astro 5 (`output: 'static'`, `inlineStylesheets: 'always'`)
- **Styling:** Tailwind CSS v4 + Sky-Blue & Deep Navy custom tokens (`src/styles/global.css`)
- **Fonts:** Self-hosted **Space Grotesk** (headings) and **DM Sans** (body) via `@fontsource` with `font-display: swap`
- **Images:** Responsive `<picture>` (`AVIF`, `WebP`, `JPEG` fallback at `640`, `1280`, `1920` widths + `800×1000` 4:5 mobile portrait hero crops, all `< 250 KB`)
- **Forms:** Web3Forms or Formspree via `.env`, honeypot anti-spam (`botcheck`), client + server-safe validation, and pre-filled WhatsApp fallback

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:4321`.

### Production Build & Preview
```bash
npm run build
npm run preview
```

Static output is generated in `dist/`.

---

## Environment Variables (`.env`)

Copy `.env.example` to `.env` (and set the same variables in Netlify / Vercel dashboard):

| Variable | Purpose |
| :--- | :--- |
| `PUBLIC_SITE_URL` | Canonical production URL (`https://futuredeveloper.co.in`) |
| `PUBLIC_FORM_PROVIDER` | `web3forms` or `formspree` |
| `PUBLIC_WEB3FORMS_KEY` | Access key from [Web3Forms](https://web3forms.com/) when `PUBLIC_FORM_PROVIDER=web3forms` |
| `PUBLIC_FORMSPREE_ENDPOINT` | Form endpoint URL (`https://formspree.io/f/...`) when `PUBLIC_FORM_PROVIDER=formspree` |
| `PUBLIC_GA4_ID` | Optional Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) |
| `PUBLIC_GSC_VERIFICATION` | Optional Google Search Console verification token |

---

## Deployment

All legacy WordPress URLs (`/about-us-2/`, `/our-vision/`, `/our-mission/`, `/directors-message/`, `/principal-message/`, `/admission-form/`, `/registration-for-super-30/`, `/contact-us/`, `/rtse-result-ceremony-2019/`, `/competitive-exams/`) are configured with **301 permanent redirects** in `netlify.toml`, `vercel.json`, and `public/_redirects`.

### Option A: Deploy to Netlify
1. Push repository to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**.
3. Build command: `npm run build` · Publish directory: `dist`.
4. Add environment variables from `.env.example` in **Site configuration → Environment variables**.
5. Connect domain `futuredeveloper.co.in` and enable HTTPS.

### Option B: Deploy to Vercel
1. Push repository to GitHub/GitLab.
2. In Vercel: **Add New → Project** and select this repository.
3. Framework preset: **Astro** (Build Command: `npm run build`, Output Directory: `dist`).
4. Add environment variables in **Project Settings → Environment Variables**.
5. Connect domain `futuredeveloper.co.in` (`vercel.json` handles 301 redirects and immutable asset caching).

---

### Option C: Deploy on Node.js Hosting (Hostinger / Render / Railway)
1. Build command: `npm run build`
2. Start command / Entry file: `npm start` or `index.js` (included zero-dependency server that serves `dist/` with 301 legacy redirects and caching headers). If deploying as a pure Static Site instead, clear the Entry File field and publish `dist/`.

---

## How to Replace Images & Optimize Assets

### Hero & Gallery Image Inventory
- `[SUPPLIED]` `assets/photos-original/hero-journey-banner.jpg` → Slide 1 (School-to-Officer Hero Banner)
- `[PLACEHOLDER - Generated]` `assets/generated/hero-1-jee-neet.jpg` → Slide 2 (IIT-JEE & NEET)
- `[PLACEHOLDER - Generated]` `assets/generated/hero-2-neet-bio.jpg` → Slide 3 (NEET Biology/Medical)
- `[PLACEHOLDER - Generated]` `assets/generated/hero-3-sainik-rimc.jpg` → Slide 4 (Sainik School & RIMC)
- `[PLACEHOLDER - Generated]` `assets/generated/hero-4-nda-defence.jpg` → Slide 5 (NDA Defence)
- `[PLACEHOLDER - Generated]` `assets/generated/hero-5-super30.jpg` → Slide 6 (Super-30)

The **RTSE Result Ceremony 2019** photos (`assets/photos-original/r1.jpg`–`r7.jpg`) are **authentic real photographs** downloaded from `futuredeveloper.co.in`.

### Replacing Hero or Gallery Photos
1. Drop your high-resolution replacement photo (ideally `1920×1080` landscape with the main subject in the right half for hero slides) into `assets/generated/` using the same filename (`hero-1-jee-neet.jpg`, etc.).
2. Run the optimization script:
   ```bash
   npm run optimize:images
   ```
   This regenerates all AVIF, WebP, and JPEG sizes (`640`, `1280`, `1920` + `800×1000` 4:5 mobile portrait crops) into `public/images/`, keeping every file under 250 KB.
3. Rebuild (`npm run build`).

---

## Changing the Admission Session
Update `admissionSession` in `src/config/site.ts` (currently `'2027-28'`). All banners, forms, and Super-30 references update automatically.

---

## Pre-Launch TODO Checklist

Search the codebase for `TODO` or review every item below before going live:

1. **Reviews (`src/data/reviews.ts` & `src/components/ReviewsSlider.astro`):** Replace the 4 clearly marked `[TODO: Placeholder]` reviews with real, verified parent/student testimonials (and remove the TODO badge).
2. **Hero Placeholder Photos (`assets/generated/`):** Replace the 5 generated hero photos with verified Future Developer Rohtak campus photos when available, then run `npm run optimize:images`.
3. **Mukta RIMC 2023 Photo (`src/data/gallery.ts`):** Optionally attach a verified real photograph of Mukta (2023 RIMC session) if provided by the institute.
4. **Form Provider Key (`.env`):** Set `PUBLIC_FORM_PROVIDER` and `PUBLIC_WEB3FORMS_KEY` or `PUBLIC_FORMSPREE_ENDPOINT`.
5. **Fee Structure & Demo Class Policy (`src/data/faqs.ts`, `src/pages/courses/[slug].astro`, `src/pages/super-30.astro`):** Add verified fee table / Super-30 registration fee & exam date details if desired.
6. **Exact NAP Metadata (`src/config/site.ts`):**
   - Confirm postal PIN code (`124001` placeholder) for Sector 34, Suncity, Rohtak.
   - Verify exact campus latitude/longitude (`geo`) pin and Google Maps embed URL.
   - Confirm official office opening hours (`openingHoursSpecification`).
7. **Analytics & Search Console (`.env`):** Set `PUBLIC_GA4_ID` and `PUBLIC_GSC_VERIFICATION`, then submit `https://futuredeveloper.co.in/sitemap-index.xml` in Google Search Console.
8. **Exam Facts (`src/data/courses.ts`):** Marked `"Verify every year"` — review NDA, NEET UG, AISSEE, and RIMC eligibility/marks each academic year.

---

## Google Business Profile (GBP) Setup Checklist
- [ ] Claim or verify the Google Business Profile for **Future Developer – A School of Competition**
- [ ] Ensure exact NAP consistency matching `src/config/site.ts`:
  - **Name:** `Future Developer – A School of Competition`
  - **Address:** `Site No. 5, Block B, Sector 34, Suncity, Rohtak, Haryana`
  - **Primary Phone:** `+91 9254358809` (Secondary: `+91 9812358808`)
  - **Website:** `https://futuredeveloper.co.in/`
- [ ] Primary Category: **Coaching Center** · Secondary Categories: **Private Educational Institution**, **School**
- [ ] Add accurate opening hours, services (IIT-JEE, NEET, NDA, Sainik School, RIMC, Foundation 6–10, Super-30)
- [ ] Upload real campus, classroom, library, and RTSE ceremony photos
- [ ] Pin exact Suncity Sector 34 campus coordinates and copy the verified `geo` lat/lng back into `src/config/site.ts`
- [ ] Invite parents/students to leave genuine Google Reviews and link them into `src/data/reviews.ts`
