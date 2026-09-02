# Usage

Once the development server is running (`npm run dev`), open your browser to `http://localhost:4321` (or the URL shown in the terminal).

## Pages

### Home Page (`/`)

- Displays a hero section with the photographer’s name and tagline.
- Features a gallery of **Selected Work** with photos sourced from `src/content/photos/`.
- Use the **category filter** (rendered by `src/components/CategoryFilter.astro`) to narrow the gallery by category (e.g., editorial, portrait, fine-art).
- Each photo thumbnail is a link to its detail page.

### About Page (`/about`)

- Renders biographical content from `src/content/pages/about.md`.
- Includes a portrait placeholder and formatted prose with styles defined in `src/pages/about.astro`.

### Contact Page (`/contact`)

- Shows studio address, email, and social links.
- Contains a contact form built with `src/components/ContactForm.astro`.
- Submitting the form sends a POST request to `/api/contact`, implemented by `src/pages/api/contact.ts` (or `netlify/functions/contact.js` when deployed on Netlify).
- The form uses environment variables (`CONTACT_EMAIL`, `RESEND_API_KEY`, `SENDGRID_API_KEY`) to deliver messages.

### Photo Detail Page (`/photo/:slug`)

- Displays the full-size photo (from `public/images/`), title, category, date taken, and description.
- Navigation arrows allow browsing to the previous or next photo in the collection, with a link back to “All Work”.
- The page is dynamically generated using `src/pages/photo/[slug].astro` and content from `src/content/photos/`.

## Additional Features

- **Dark/Light Mode:** Toggle with the button rendered by `src/components/ThemeToggle.astro`. Preferences are persisted.
- **Responsive Design:** Layouts adapt to mobile, tablet, and desktop using Tailwind CSS and custom media queries.
- **SEO:** Meta tags and Open Graph images are handled by `src/components/SEO.astro`.