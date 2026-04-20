# Handoff: Supreme Rental Services — Marketing Website

## Overview

This package contains a **design reference** for the public-facing marketing website for **Supreme Rental Services (SRS)** — a frac tank and oilfield equipment rental company operating out of Karnes City, TX with depots serving the Eagle Ford, Permian, and Delaware basins.

The deliverable the client expects: **a deployable website hosted on GitHub Pages** that matches this design.

## About the Design Files

The files in this bundle are **design references created in HTML** — a hi-fi prototype showing the intended look, copy, and interaction behavior. They are not production code to copy directly.

The prototype is built as a **React + Babel** single-page app that runs entirely from a static `index.html` using unpkg-hosted React and in-browser Babel transpilation. This was done for rapid design iteration — **do not ship it this way**. Recreate the designs using the project's chosen framework and toolchain (see "Recommended Stack" below).

## Fidelity

**High-fidelity.** Final colors, typography, spacing, copy, and interactions are settled. Recreate pixel-for-pixel. Photography is partial — see "Assets" for what's real and what's a placeholder.

---

## Recommended Stack for GitHub Pages

Because the final destination is GitHub Pages (static hosting, no backend), any of the following work well:

- **Astro** (recommended) — static-first, component-driven, ships almost no JS, excellent for a marketing site like this
- **Next.js** with `output: "export"` — if the team already uses Next
- **Vite + React** with `gh-pages` deploy — closest to the current prototype

Whichever you pick, the site is **content-light** (one long landing page + a form) so build tooling should stay minimal.

### GitHub Pages deploy notes
- The repo needs a GitHub Actions workflow publishing to the `gh-pages` branch, or use the built-in Pages "Deploy from branch" with `/docs` or root.
- If using a custom domain (e.g. `srsfractanks.com`), add a `CNAME` file at the build output root.
- Base path matters: if hosted at `username.github.io/srs-site/`, set the framework's base path accordingly. If on a custom domain at root, base is `/`.

---

## Site Structure

The site is a **single-page** marketing landing page with anchor navigation. Sections in order:

1. **Nav** (sticky top)
2. **Hero**
3. **Portal** (trust signals — "what you get when you rent from SRS")
4. **Equipment** (catalog — tabbed interface for 6 equipment types)
5. **Service Area** (basin coverage)
6. **About** (company story)
7. **Quote / Contact** (form)
8. **Footer**

All sections scroll into view from the nav. No separate pages.

---

## Design Tokens

### Colors

| Token | Hex | Usage |
|---|---|---|
| `--ink` | `#0A1F45` | Primary text, deep navy, borders |
| `--blue` | `#1B4FA0` | SRS brand blue — logo mark, accents |
| `--accent` | `#E8702A` | Orange accent — eyebrows, hover, CTAs |
| `--bg` | `#F4F4F1` | Page background — warm off-white |
| `--card` | `#FFFFFF` | Card surfaces |
| `--muted` | `#6A6C73` | Secondary/caption text |
| `--dark` | `#2B2D33` | Body text (slightly softer than ink) |
| `--border` | `#DAD8D0` | Hairline dividers |
| `--ink-80` | `rgba(10, 31, 69, 0.8)` | Overlay text on photos |

Do not introduce additional colors. The palette is deliberately restricted.

### Typography

Two families, loaded from Google Fonts:

- **Archivo** — headings, body, UI (weights 400, 500, 600, 700, 800)
- **JetBrains Mono** — monospaced codes, section numbers, spec keys (weights 400, 500)

Google Fonts import string:
```
family=Archivo:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500
```

### Type scale

| Role | Size | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|
| Hero display | `clamp(64px, 9vw, 128px)` | 800 | `-0.035em` | `0.92` |
| Hero italic line | `clamp(48px, 6.5vw, 92px)` | 500 italic | `-0.025em` | `0.95` |
| H2 section title | `clamp(36px, 5vw, 64px)` | 700 | `-0.025em` | `1.02` |
| H3 | `28px` | 700 | `-0.015em` | `1.15` |
| Body | `15–17px` | 400 | `0` | `1.55` |
| Eyebrow (mono) | `11px` | 500 | `0.18em` | — |
| Section num (mono) | `10–11px` | 500 | `0.2em` | — |
| Spec key (mono) | `10px` | 500 | `0.14em` | — |

Use `text-wrap: pretty` on all body copy and headings where supported.

### Spacing & layout

- Max content width: `1400px`, centered with `32px` horizontal gutter
- Section vertical padding: `96–128px`
- Grid gaps: `16px`, `24px`, `32px`, `48px`
- Border radius: **used sparingly** — `6px` on the logo square, `0` on most cards (hard corners are intentional — industrial feel)

### Elevation

- Logo mark has a **hard offset shadow** (no blur): `3px 3px 0 #0A1F45`
- Cards are flat — no soft box-shadows. Separation comes from borders (`1px solid var(--border)`) and the background color difference

### Iconography

No decorative icons. The only glyphs used:
- `●` status dot (accent orange, 6px, for "IN STOCK" / "LIVE DISPATCH")
- `→` arrow in CTA buttons
- `↓` for download affordance
- Diagonal stripe patterns as watermarks (see PDF spec sheets)

**Do not add Lucide/Material icon sets. Do not use emoji.**

---

## Section-by-Section Detail

### 1. Nav (`components/Nav.jsx`)
- Fixed top, full width, `--bg` background with `1px` bottom border on scroll
- Left: SRS logo mark (34×34 blue square, white bold "SRS", hard navy shadow) + text lockup ("SUPREME RENTAL SERVICES" / "FRAC TANKS · CHEM TANKS · CONTAINMENT")
- Center: nav links — Equipment, Service Area, About (anchor scroll)
- Right: phone number (mono) + "Request a quote →" primary CTA
- Height: `72px`
- On mobile, collapse center links, keep phone + CTA

### 2. Hero (`components/Hero.jsx`)
- Full-bleed, `min-height: calc(100vh - 72px)`
- Eyebrow (mono, orange): `/ 01    EAGLE FORD · PERMIAN · DELAWARE`
- Display headline: **"TANKS ON"** / **"THE GROUND."** (bold, uppercase, tight leading)
- Italic subline: **"When and where you need them."** (blue, weight 500)
- Body: 2-line pitch paragraph
- Dual CTAs: "Request a quote →" (primary, ink fill) + "See the fleet ↓" (ghost, border)
- Right side: large placeholder / photo tile with mono corner labels
- Bottom edge: 3-column mini-strip (dispatch phone, service hours, basins), separated by hairline rule

### 3. Portal / Trust Signals (`components/Portal.jsx`)
- Dark band: `--ink` background, white text
- 3-column grid of value props (own every unit / dispatch 24/7 / pad-to-yard tracking)
- Each column: mono section number, bold headline, short paragraph

### 4. Equipment Catalog (`components/Equipment.jsx`)
- Section eyebrow: `● EQUIPMENT CATALOG`
- H2: "Tanks, berms, and iron — every piece runs through our own yards."
- **Tab row**: 6 tabs across — Frac Tank / Chem Tank / Acid Tank / Gas Buster / Mud Tank / Containment Berm. Active tab has `--ink` bg + white text; inactive has `--bg` + ink.
- Panel below: 2-column layout
  - Left: large photo (or placeholder if no photo yet) with a mono corner label
  - Right: equipment name (H3), "● IN STOCK" status, description paragraph, spec table (6 rows), two buttons
- Buttons: "Request this unit →" (primary) and "Download spec sheet ↓" (ghost, links to PDF)
- Tab persistence: active index can be in URL hash or component state — not required to persist across reloads

**Equipment data lives in the component.** Six items, each with `name`, `tag`, `desc`, `specs[]`, `img`, `imgLabel`, `tag2`, `specSheet`. See `components/Equipment.jsx`.

### 5. Service Area (`components/ServiceArea.jsx`)
- Section intro describing basin coverage
- 3 basin cards: Eagle Ford, Permian, Delaware — each with depot town, coverage radius, dispatch lead time
- Optional map placeholder (don't build the map — use a placeholder image for now; label it)

### 6. About (`components/About.jsx`)
- 2-column layout: company story on left, photo on right
- Company story is the copy you see in the prototype — don't rewrite it
- Pull stats strip below: "Since" / "Units in fleet" / "Yards" / "Basins"

### 7. Quote Form
- Located inline, dark band (like the portal)
- Fields: name, company, phone, email, basin (select), equipment type (select, pre-fills from URL hash if user clicked a spec-sheet CTA), volume needed, start date, notes
- Submit: since GitHub Pages is static, **wire to a form service** — Formspree, Basin, or Netlify Forms if hosting shifts. For the initial ship, use Formspree (`<form action="https://formspree.io/f/XXXXX" method="POST">`) and put the endpoint ID in an env var or `.env.local`.
- On submit success, show a confirmation card replacing the form ("We got it. Dispatch will reach out within the hour.")

### 8. Footer (`components/Footer.jsx`)
- Dark, `--ink` background
- 4 columns: brand lockup, quick nav, contact/phone/email, legal
- Bottom row: copyright + "Hauled with pride from Karnes City, TX"

---

## Interactions & Behavior

- **Anchor nav**: all nav links scroll smoothly to the section. Use CSS `scroll-behavior: smooth` and `scroll-margin-top: 80px` on section targets.
- **Equipment tabs**: click to switch the panel. No page navigation.
- **Spec sheet downloads**: open PDF in new tab (`target="_blank" rel="noopener"`).
- **Hover states**:
  - Primary button: `--ink` fill → slight lift (`translateY(-1px)`) + `--accent` outline
  - Ghost button: transparent → `--ink` bg + white text
  - Equipment tab (inactive): `--border` → `--ink` border color shift
  - Nav link: underline slide-in from left
- **Tweaks panel**: exists in the prototype only (toggle in the header) — **do NOT port this**. It's a design-iteration tool, not a production feature.

---

## Assets

### Real photos (ship as-is)
- `assets/logo.png` — official SRS logo (use when rendering beyond the SRS text mark)
- `assets/about.png` — about-section photo
- `assets/acid.png` — acid tank product photo
- `assets/specialty.jpg` — specialty equipment photo (used for Gas Buster tab)

### Spec sheet PDFs (ship as-is)
All six are real, designed, and ready to link from the equipment catalog CTAs:
- `assets/SRS_Frac_Tank_Spec_Sheet.pdf`
- `assets/SRS_Chem_Tank_Spec_Sheet.pdf`
- `assets/SRS_Acid_Tank_Spec_Sheet.pdf`
- `assets/SRS_Gas_Buster_Spec_Sheet.pdf`
- `assets/SRS_Mud_Tank_Spec_Sheet.pdf`
- `assets/SRS_Containment_Berm_Spec_Sheet.pdf`

### Placeholders (need replacement before final ship)
In the prototype, any equipment item without a real photo uses a CSS placeholder (`<div class="photo-placeholder">`) with a mono label like `FRAC TANK — PHOTO TBD`. Preserve this pattern in the rebuild so missing photos are visually flagged. Items needing photos:
- Frac Tank
- Chem Tank
- Mud Tank
- Containment Berm
- Hero image
- Service Area map
- Portal dark-band feature image

**Ask the client for on-pad photography before launch.** The placeholder treatment is intentional, not a bug.

---

## Copy — Important

All copy in the prototype is **final and client-approved**. Do not rewrite, tighten, or "improve" headlines, body text, or CTAs without checking in first. The voice (short sentences, industrial, no fluff, direct address) is deliberate.

Specific phrases that are part of the brand voice:
- "Tanks on the ground. When and where you need them."
- "Every piece runs through our own yards."
- "No sub-leased iron, no mystery service history."
- "Hauled with pride from Karnes City, TX."

---

## Files in This Bundle

| File | Purpose |
|---|---|
| `index-customer.html` | Main prototype entry (customer-facing site without Tweaks panel). **Start here.** |
| `index.html` | Internal iteration entry with Tweaks panel — for reference only, do not ship. |
| `styles.css` | All component styling, CSS variables, typography setup |
| `components/Nav.jsx` | Sticky nav |
| `components/Hero.jsx` | Hero section |
| `components/Portal.jsx` | Trust-signals dark band |
| `components/Equipment.jsx` | Equipment catalog (tabs + panel + data) |
| `components/ServiceArea.jsx` | Basin coverage section |
| `components/About.jsx` | About section |
| `components/Footer.jsx` | Footer |
| `components/Tweaks.jsx` | Design-time controls — **do not port** |
| `assets/` | Logos, photos, and all 6 spec sheet PDFs |

---

## Deploy Checklist for GitHub Pages

1. Initialize the chosen framework (Astro recommended)
2. Recreate each section as a component matching the prototype
3. Copy all assets from `assets/` into the new project's public/static folder
4. Wire up spec-sheet PDF links
5. Wire up the quote form to Formspree (or equivalent static form service)
6. Configure the GitHub Pages deploy — either GitHub Actions → `gh-pages` branch, or Pages "Deploy from branch" with build output
7. If using a custom domain, add `CNAME` file with the domain and configure DNS
8. Verify all anchor links, tab interactions, and PDF downloads on the deployed URL
9. Run Lighthouse — target 95+ across Performance, Accessibility, Best Practices, SEO
10. Add `<meta>` tags for Open Graph and Twitter card (use the SRS logo for the image)

---

## Questions?

The design is settled but implementation decisions (framework choice, form service, analytics, CMS if they want one) are open. Confirm with the client before committing.
