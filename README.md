<p align="center">
  <img src="assets/brand/logo-mark.svg" alt="Chepz" width="72" height="72">
</p>

<h1 align="center">Chepz - Documentation</h1>

<p align="center">
  The buyer and developer docs for <strong>Chepz</strong>, the complete Django food-marketplace product.
</p>

<p align="center">
  <a href="https://chepz.dakidarts.com"><img alt="Docs" src="https://img.shields.io/badge/docs-chepz.dakidarts.com-1f6b4c"></a>
  <img alt="Django" src="https://img.shields.io/badge/Django-5.2-0C4B33">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.11%2B-3776AB">
  <img alt="Languages" src="https://img.shields.io/badge/languages-en%20%7C%20fr%20%7C%20es%20%7C%20de%20%7C%20pt%20%7C%20ar-e9a23b">
  <img alt="Tests" src="https://img.shields.io/badge/tests-496%20passing-brightgreen">
</p>

<p align="center">
  <a href="assets/screenshots/storefront-home.webp"><img src="assets/screenshots/storefront-home-thumb.webp" alt="The Chepz storefront homepage" width="880"></a>
</p>

---

## What is Chepz?

Chepz is a warm, editorial food marketplace: fresh produce, pantry staples and
small-batch goods from local growers and makers, with same-day delivery. Behind
the storefront it is a full Django product - a visual Content Studio, a commerce
engine, vendor workspaces, services and quotes, email campaigns, support and an
analytics dashboard.

This repository holds the **documentation site**: static HTML pages, the
screenshot gallery and the shared brand assets. It is published at
[chepz.dakidarts.com](https://chepz.dakidarts.com).

## Highlights

| Area | What you get |
| --- | --- |
| Storefront | Products, categories, wishlist, basket, checkout, vendor profiles, projects, journal, legal pages |
| Content Studio | Visual block editor with live preview, drafts, revisions, page locks, saved sections, translations |
| Commerce | Orders, invoices, returns, coupons, shipping zones, stock movements |
| Services | Inquiries, quotes with versions, bookings, deliverables and milestones |
| Vendors | Applications, approval, storefronts, commission, payouts and a self-service workspace |
| Growth | Newsletter campaigns with click tracking, banners, contact and support inbox |
| Platform | Multi-language (en, fr, es, de, pt, ar with RTL), dark mode, role-based access, license enforcement |

## Screenshot gallery

| Storefront | Studio editor |
| --- | --- |
| [![Storefront shop](assets/screenshots/storefront-shop-thumb.webp)](assets/screenshots/storefront-shop.webp) | [![Content Studio editor](assets/screenshots/studio-editor-thumb.webp)](assets/screenshots/studio-editor.webp) |
| [![Product page](assets/screenshots/storefront-product-thumb.webp)](assets/screenshots/storefront-product.webp) | [![Section library](assets/screenshots/studio-add-section-thumb.webp)](assets/screenshots/studio-add-section.webp) |
| [![Homepage in dark mode](assets/screenshots/storefront-home-dark-thumb.webp)](assets/screenshots/storefront-home-dark.webp) | [![Studio dashboard](assets/screenshots/dashboard-overview-thumb.webp)](assets/screenshots/dashboard-overview.webp) |
| [![Homepage on a phone](assets/screenshots/storefront-home-mobile-thumb.webp)](assets/screenshots/storefront-home-mobile.webp) | [![Vendor workspace](assets/screenshots/vendor-overview-thumb.webp)](assets/screenshots/vendor-overview.webp) |

The complete gallery lives on [screenshots.html](screenshots.html) and in
`assets/screenshots/` (each image has a `-thumb` companion for fast grids).

## Documentation pages

| Page | Contents |
| --- | --- |
| [index.html](index.html) | Overview and tour |
| [features.html](features.html) | Everything the product does |
| [commerce.html](commerce.html) | Shop, checkout, orders, returns |
| [services.html](services.html) | Inquiries, quotes, bookings |
| [content-studio.html](content-studio.html) | The visual editor |
| [email-marketing.html](email-marketing.html) | Campaigns and subscribers |
| [customization.html](customization.html) | Branding, theme and CMS blocks |
| [editions.html](editions.html) | Dakidarts, Codester and demo editions |
| [installation.html](installation.html) | Setup, environment and deployment |
| [faq.html](faq.html) | Common questions |
| [screenshots.html](screenshots.html) | Every surface, captured |

## Run the docs locally

```bash
cd documentations
python -m http.server 8000
```

Then open <http://localhost:8000>. Every page is a self-contained HTML file with
shared CSS and fonts under `assets/` - no build step.

## Keeping screenshots current

Screenshots are captured from the running product and optimised into
`assets/screenshots/` by the webapp repository:

```bash
python scripts/capture_screenshots.py --base http://127.0.0.1:8000
python scripts/refresh_docs_screenshots.py --skip-capture
```

## Editions

- **Dakidarts** - the full edition, license enforced through LicenseHub.
- **Codester** - the marketplace edition, licensed by Codester's terms.
- **Demo** - read-only, so the market can be explored without changes.

See [editions.html](editions.html) for the comparison.

<p align="center"><sub>Chepz is made by Dakid Arts. Documentation and screenshots are part of the product.</sub></p>