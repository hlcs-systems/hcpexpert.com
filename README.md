# hcpexpert.com

Public site of **HCP Expert**, a product of HLCS Systems LLC.

Static pages built with [Astro](https://astro.build) from Markdown and a shared mould: no
JavaScript is sent to the browser (the calculation tools are the only exception), no trackers, no
cookies, no external fonts. Deployed to GitHub Pages by `.github/workflows/pages.yml` on every push
to `main`: the workflow builds, runs `npm run check` on what was built, and publishes `dist/`.

## Rules of the site

- No tracker, no third-party script, no external font or image.
- No claim the product does not support: "designed to support HIPAA obligations", never
  "certified" or "compliant".
- No customer, testimonial or number that is not real. No price.
- Images are **real screenshots of the system** with fictitious data ("Sample Worker", "SAMPLE
  Manufacturing"), produced by `pnpm --filter @hcp/e2e captures` in the product repository and
  reduced to 1200 px (PNG + WebP, light and dark). Each caption says so.
- In English, "noise" or "sound pressure level".
- **Every rule has its source.** A guide page quotes the sentence of the standard, names the
  paragraph and links to the official text. The system suggests; the professional decides.
- **Nothing is published without the review of the physician who signs the content.** A page is
  built for production only with `status: approved` in its header.
- No long dash in the text. Contrast AA. Contact: contact@hcpexpert.com.

## How it is organized

| Path                         | What it is                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------- |
| `src/site.config.ts`         | Everything that belongs to this site: brand, language, menu, the words of the mould |
| `src/site.rules.json`        | What the built pages are checked against (forbidden words, the trial host)        |
| `src/content/guide/*.md`     | The guide: one page per question, with `sources`, `quotes`, `status`              |
| `src/content/pages/**/*.md`  | Product and company pages written as text                                         |
| `src/pages/`                 | The home page, the privacy notice, the indexes, `robots.txt` and `sitemap.xml`    |
| `src/layouts`, `src/components`, `src/lib`, `src/styles`, `scripts` | **The mould**, the same in `pcaexpert.com.br` |
| `public/`                    | Brand, screenshots, favicons, `CNAME`                                             |
| `brand-src/og-image.html`    | Source of the social image (1200 x 630), not published                            |
| `legacy/`                    | The hand-written pages of 2026-11-22, kept to compare the text                    |

## Commands

```bash
npm run dev            # preview with drafts, http://localhost:4321 (the list is at /revisao/)
npm run build          # production: approved pages only
npm run build:all      # review build: drafts included, marked and not indexable
npm run check          # reads dist/ and refuses what the rules forbid
npm run check:quotes   # every quoted sentence is looked up in the stored official texts
npm run approve -- src/content/guide/<page>.md   # after the review: status, date and hash
```

`check:quotes` needs the official texts as plain text in `~/projetos/sites-fontes` (or
`SOURCES_TEXT_DIR`); they are extracted from the sources kept in the product repository and are not
part of this one. It runs on the writer's machine, before a page is offered for review.

A page approved and edited afterwards fails `npm run check` until it is approved again.

This repository is public: drafts are not pushed. Only approved pages reach `main`.

## What changed on 2026-12-10: positioning (waiting for review)

- **Home page**: the title says what the record answers ("Know why every STS and OSHA 300 decision
  was made, and who made it."), with the old title as the first sentence of the lede; the features
  are written as what the buyer gets, and the hash, the audit trail and the second factor stay in
  the security section, which now links to `/security/`. New sections: questionnaires, "Who it is
  for" split into the primary audience (clinics, mobile providers) and "Also for", and two common
  questions (also as `FAQPage` data).
- **The free trial is 14 days** on every page that names its length.
- **New draft page** `/for/industrial-hygiene-teams/`. The software page gained the questionnaires;
  it and the two `/for/` pages whose trial sentence changed are drafts again. Until they are
  approved, the production build leaves them out and `npm run check` refuses the links to them.

## What changed on 2026-11-29: the Astro mould

- The three hand-written pages moved into the mould with the same visible text (compared word by
  word against `legacy/`). The menu gained "Guide", which appears when the first guide page is
  approved. `/privacy` now lives at `/privacy/`; the old address is redirected by the host.
- `sitemap.xml` and `robots.txt` are written by the build, from the pages that exist.
- `brand/og-image.html`, the source of the social image, is no longer published as a page.

## What changed on 2026-11-22: the source of each trial sign-up

- **"Start a free trial"** carries a campaign tag: `?src=site-home` on the home page and
  `?src=site-privacy` on the privacy notice. The trial sign-up keeps the tag with the trial company
  and shows it in the operator console (ADR 0153 of the product repository). Outreach links point
  straight to `https://trial.hcpexpert.com/trial?src=<channel>`, because this site has no script to
  carry a tag from one page to the next. Still no cookie, no tracker, no third-party script.
- **Privacy notice** says that the sign-up keeps the tag of the link, when there is one.
- Google Search Console (domain property, DNS TXT) and Bing Webmaster Tools (imported) verified;
  `sitemap.xml` submitted and processed.

## What changed on 2026-10-18 (evening): the free trial

- **"Start a free trial"** is the primary action in the header and the hero, pointing to
  `https://trial.hcpexpert.com/trial` (the public sign-up of the seven-day trial, fictional data
  only); "Request a demo" is the secondary action and keeps the contact band. **"Sign in"** is back
  in the footer, pointing to `https://trial.hcpexpert.com`. The privacy notice names the trial.

## What changed on 2026-10-18 (first publication)

- **Real screenshots** replace four of the five illustrations: the right-ear comparison chart with
  the shift calculation (hero), the Worklist, the exposure timeline and the full one-page test
  record. The eight conflicts with the product's rules listed in ADR 0080 of the product
  repository are gone with the drawings. Dates in the sample scene are relative to the day the
  capture runs, so a re-run never looks stale.
- **Privacy notice** at `/privacy`, linked in the footer of every page and in the sitemap.
- **Security section**: the second factor is a passkey, a security key or an authenticator app
  (not only TOTP), as the product does since ADR 0110.
- **"Sign in" left the footer** until `app.hcpexpert.com` exists.
- **Social image** rendered from `brand/og-image.html` with the real audiogram.

## What changed on 2026-09-27

- **Sticky header**, opaque, with a shadow. Where the browser supports scroll-driven animation
  the shadow appears only after the first scroll; elsewhere it is always on. Anchors use
  `scroll-margin-top`, so a title never stops behind the header.
- **Narrow screens** (below 768 px): logo and "Request a demo" on the first row, the four links
  on a second row. No script and no collapsible menu: a `<details>` menu stays open over the page
  after a link is followed, and closing it needs JavaScript.
- **Five illustrations** drawn for the site, inline SVG with `role="img"`, `<title>` and `<desc>`:
  audiogram with baseline, annual test and the STS mark; what follows a test; the due list; the
  exposure timeline; the report with the verification code. They take their colors from the CSS
  tokens, so they follow the theme.
- **Page rhythm**: hero with illustration, four feature rows with the illustration alternating
  sides, "Also in the record", who it is for, security, contact band.
- **SEO**: specific `<title>` and description, one `h1`, canonical, Open Graph and Twitter Card
  with `brand/og-image.png`, JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`),
  `lastmod` in the sitemap. The header action became "Request a demo"; "Sign in" moved to the
  footer.

### JSON-LD

The `<script type="application/ld+json">` block is data: the browser does not execute it. It has
no `offers` and no `aggregateRating` on purpose (no price, no invented rating). Google requires
both for the _software app rich result_, so the page is not eligible for that result; the markup
still describes the product and the organization.

## Contrast (WCAG 2.x ratio)

Text needs 4.5:1; graphic marks need 3:1. Measured with the WCAG formula.

| Pair                                                  | Light | Dark  |
| ----------------------------------------------------- | ----- | ----- |
| `--text` on `--surface`                               | 18.16 | 14.56 |
| `--muted` on `--surface`                              | 5.89  | 7.01  |
| `--muted` on `--bg`                                   | 5.45  | 7.68  |
| `--muted` on `--section-tint`                         | 4.89  | 7.00  |
| `--muted` on `--tint`                                 | 5.12  | 6.15  |
| `--text` on `--tint`                                  | 15.77 | 12.76 |
| `--text` on timeline segment (primary 26% on surface) | 12.47 | 9.79  |
| `--link` on `--tint` (the "+10" labels)               | 4.71  | 7.08  |
| `--ok` on `--surface`                                 | 6.13  | 9.28  |
| `--warn` on `--surface`                               | 6.39  | 9.30  |
| `--danger` on `--surface`                             | 6.54  | 7.57  |
| `--band-text` on `--band` (contact band, STS flag)    | 14.19 | 12.91 |
| `--band-muted` on `--band`                            | 9.75  | 8.95  |
| `--band` on `--band-text` (button in the band)        | 14.19 | 12.91 |
| Button text on `--primary`                            | 5.43  | 5.87  |
| Mark: `--primary` on `--surface` (lines, dots)        | 5.43  | 5.36  |
| Mark: check on `--ok`                                 | 6.13  | 9.28  |

Grid lines and separators use `--border` and are decoration: no information depends on them.

## How to check before publishing

```bash
python3 -m http.server 4173          # serve this folder
npx --yes html-validate index.html 404.html
```

To render the social image again after editing `brand/og-image.html`, open it in a 1200 x 630
viewport and save a screenshot as `brand/og-image.png` (done with Playwright's Chromium on
2026-10-18). The text of the image is drawn with the system font of the machine that renders it.

## After the DNS points here

- Add the site to Google Search Console and Bing Webmaster Tools (verification by DNS TXT, which
  adds no script to the page) and submit `sitemap.xml`.
- Check the social image with the preview tools of LinkedIn and Facebook.
