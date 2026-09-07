# Orbit Photography Portfolio — Astro photography photo gallery app reference implementation

This repository contains the complete source for **Orbit Photography Portfolio**, an open-source photography photo gallery app built with Astro. A cinematic, elegant photographer portfolio built with Astro, offering an immersive gallery, photo detail, about page, and contact form. Everything Orbit Photography Portfolio needs to run is here — code, seed data, install scripts. Apache-2.0-licensed — use Orbit Photography Portfolio commercially, self-host it, or [remix Orbit Photography Portfolio on cenius.ai](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro) to make it yours.


[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-Astro-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![Orbit Photography Portfolio demo — photography photo gallery app built with Astro](.github/media/hero.gif)

▶ **[Watch the full demo video](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro)** — the complete walkthrough, playing on the project's cenius.ai page · [MP4 file](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="Orbit Photography Portfolio photo gallery app screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="Orbit Photography Portfolio photo gallery app screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="Orbit Photography Portfolio photo gallery app screenshot 3"/>

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Features

- Homepage Gallery Grid
- Photo Detail View
- About Page
- Contact Page with Form
- Light/Dark Theme Toggle
- Category Filtering
- Responsive Design
- SEO & Image Optimization

## Architecture

Everything runs out of the box: a Astro codebase (84 files). `./install.sh` gets you from a fresh clone to a running instance with sample data in a single step. Top-level layout: `netlify/`, `public/`, `src/`. Installation walkthrough: [`INSTALL.md`](INSTALL.md).

## Usage guide

Once the development server is running (`npm run dev`), open your browser to `http://localhost:4321` (or the URL shown in the terminal).

### Pages

#### Home Page (`/`)

- Displays a hero section with the photographer’s name and tagline.
- Features a gallery of **Selected Work** with photos sourced from `src/content/photos/`.
- Use the **category filter** (rendered by `src/components/CategoryFilter.astro`) to narrow the gallery by category (e.g., editorial, portrait, fine-art).
- Each photo thumbnail is a link to its detail page.

#### About Page (`/about`)

- Renders biographical content from `src/content/pages/about.md`.
- Includes a portrait placeholder and formatted prose with styles defined in `src/pages/about.astro`.

#### Contact Page (`/contact`)

- Shows studio address, email, and social links.
- Contains a contact form built with `src/components/ContactForm.astro`.
- Submitting the form sends a POST request to `/api/contact`, implemented by `src/pages/api/contact.ts` (or `netlify/functions/contact.js` when deployed on Netlify).
- The form uses environment variables (`CONTACT_EMAIL`, `RESEND_API_KEY`, `SENDGRID_API_KEY`) to deliver messages.

#### Photo Detail Page (`/photo/:slug`)

- Displays the full-size photo (from `public/images/`), title, category, date taken, and description.
- Navigation arrows allow browsing to the previous or next photo in the collection, with a link back to “All Work”.
- The page is dynamically generated using `src/pages/photo/[slug].astro` and content from `src/content/photos/`.

### Additional Features

_Full guide: [`USAGE.md`](USAGE.md)_

## FAQ

### What does it take to self-host Orbit Photography Portfolio?

Pull the repo, run `./install.sh`, and you are up — the script installs packages and pre-seeds the database. [`INSTALL.md`](INSTALL.md) covers any platform-specific tweaks.

### How can I customize Orbit Photography Portfolio without editing code?

[cenius.ai](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro) handles the implementation. Tell it what you want in everyday words, pick up the updated build. No coding needed.

### Is it possible to white-label Orbit Photography Portfolio for a client?

Yes. The MIT license lets you remove the original branding and ship under your own name. For a guided approach, [remix it on cenius.ai](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro): you get a fresh build with full rebrand and relicense rights.

### How is Orbit Photography Portfolio built technically?

Orbit Photography Portfolio runs on Astro. This repo holds the full production source: you can inspect every part of it before deploying. Highlights include photo Detail View.

### Does the Orbit Photography Portfolio license allow commercial use?

Yes — it ships under the Apache-2.0 license, which permits commercial use, modification and redistribution. The full text is in [LICENSE](LICENSE).

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix Orbit Photography Portfolio on the marketplace](https://cenius.ai/marketplace/p/orbit-photography-portfolio?ref=gh&utm_campaign=orbit-photography-portfolio-astro) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)
