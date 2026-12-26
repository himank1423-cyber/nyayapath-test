# NyayaPath — Free Legal Aid Navigator

> Calm, editorial-grade civic-tech web application for **HLT-WEB-19: Legal aid navigation for first-time applicants** by **Team Null Pointer** (Himank Tiwari, Komal Galphat, Dhananjay Shukla — SIRT, Bhopal · Winter Hackathon ’26).

NyayaPath helps first-time applicants understand public legal aid criteria, browse verified official State Legal Services Authority (SLSA) portals across India, read the complete 38-section *Legal Services Authorities Act, 1987*, prepare a private browser-only document checklist, and print or download an intake preparation summary sheet.

---

## Core Guardrails

- **Navigation aid only** — never provides individualized legal advice or creates an attorney-client relationship.
- **No binary eligibility verdicts** — uses strictly cautious wording (`Appears aligned — confirm locally` and `Needs verification`).
- **Zero backend, zero accounts, zero uploads** — all user selections and notes stay in browser `localStorage` (wrapped safely in `try/catch`) with a one-click in-app clear modal.
- **Honest verification labels** — sample district desk placeholders (`Bhopal DLSA`, `Indore DLSA`) are explicitly marked with `Sample entry — verify details on official portal` and `lastVerified` date stamps.

---

## Data Sources & Attribution

- **Statutory Corpus:** [GSMS-B / Indian Legal Knowledge Base v3.0](https://github.com/GSMS-B/indian-legal-knowledge-base-json) (**CC BY 4.0**), sourced from the Gazette of India & India Code (`indiacode.nic.in`):
  - *Legal Services Authorities Act, 1987* (38/38 sections, 100% coverage)
  - *Constitution of India* — Article 39A (*Equal justice and free legal aid*)
  - Key informational references: *Bharatiya Nagarik Suraksha Sanhita, 2023* (S.144, S.341), *Family Courts Act, 1984*, *PWDVA, 2005*, *Code on Wages, 2019*, *Transfer of Property Act, 1882*, *Consumer Protection Act, 2019*
- **Official Portals & Directory:** National Legal Services Authority ([nalsa.gov.in](https://nalsa.gov.in/directory/)), verified State Legal Services Authority portals (`nalsa.gov.in` subdomains & `dslsa.org`), and Toll-Free Helpline **15100**.

---

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite` with semantic `@theme` tokens)
- **React Router (`HashRouter`)** for reliable static hosting
- **Lucide Icons**
- Google Fonts: *Newsreader*, *Plus Jakarta Sans*, *Noto Sans Devanagari*

---

## Local Development & Build

```bash
npm install
npm run dev       # Start local dev server
npm run lint      # Run oxlint (0 warnings / 0 errors)
npm run build     # Build production bundle into dist/
npm run preview   # Preview built bundle locally
```

---

## Publishing / Deployment

The app is static-host-ready with zero server dependencies:

- **Vercel:** Includes `vercel.json` (SPA rewrite + security headers). Run `npx vercel --prod` or import the repository.
- **Netlify / Cloudflare Pages:** Includes `public/_redirects`. Build command: `npm run build`, publish directory: `dist`.
- **GitHub Pages:** `vite.config.js` uses `base: './'` and `HashRouter` so `dist/` deploys cleanly under any subpath.

---

## Bilingual Support

Toggle between **EN** and **हिंदी** directly from the navbar (`Noto Sans Devanagari` auto-activates with taller line-height for readability).
