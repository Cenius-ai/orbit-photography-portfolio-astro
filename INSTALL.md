# Installation

## 1. Prerequisites

- **Node.js** 20 or later
- **npm** (comes with Node.js)

## 2. Install Dependencies

Clone the repository and navigate to the project directory. Then run:

```bash
npm install
```

This installs all required packages listed in `package.json`.

## 3. Environment Setup

Duplicate `.env.example` and rename it to `.env`:

```bash
cp .env.example .env
```

Open `.env` in a text editor and fill in the real values for:

- `CONTACT_EMAIL`
- `SITE_URL`
- `RESEND_API_KEY`
- `SENDGRID_API_KEY`

`NODE_VERSION` is set automatically in some environments, but you may leave it as is.

## 4. Development Server

Start the development server with hot-reload:

```bash
npm run dev
```

This runs `astro dev --host 0.0.0.0`, making the site accessible on your local network. The terminal will display the local URL (typically `http://localhost:4321`).

## 5. Build for Production

To create an optimized production build:

```bash
npm run build
```

This runs `astro check && astro build` and outputs the static site to the `dist/` directory.

## 6. Preview Production Build

To preview the built site locally:

```bash
npm run preview
```

This starts a server for the production build, useful for checking the final output before deployment.

## 7. Troubleshooting

- **Images not found:** Ensure that the `public/images/` directory contains all referenced photos and thumbnails.
- **Contact form not working:** Verify that all environment variables are set correctly in `.env` and that your email service (Resend or SendGrid) is properly configured.
- **Astro errors:** Run `npm run astro check` to diagnose TypeScript or configuration issues.