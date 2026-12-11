# Mohammad Al-Baqer Attwi · Portfolio

A single-page React 18 and Vite portfolio for full-stack web development, infrastructure, and automation.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To verify the production build locally:

```sh
npm run build
npm run preview
```

Vite writes the production files to `dist/`.

## Configure contact delivery

Copy `.env.example` to `.env.local` and set the EmailJS service ID, template ID, and public key. In EmailJS, configure the template recipient, set Reply-To to `{{email}}`, and include `{{name}}` and `{{message}}` in the message. Restart Vite after updating the variables. Rebuild after setting them on your hosting provider. If delivery is unavailable, the form offers a prefilled email link.

## Edit content

- Identity, qualifications, navigation, contact information and capabilities are in `src/data/profile.js`.
- Project descriptions and stacks are in `src/data/projects.js`.
- Experience and skills are in `src/data/career.js`.
- The Web Development and IT & Systems CVs are `public/mohammad-attwi-web-cv.pdf` and `public/mohammad-attwi-it-cv.pdf`.
- SEO and Open Graph metadata are in `index.html`.

## Deploy

Import the repository into Vercel with the Vite preset, or into Netlify with the settings already in `netlify.toml`. The build command is `npm run build` and the publish directory is `dist`. The SPA rewrites allow old route links to redirect to sections and unknown URLs to render the in-app 404. Once you choose a production domain, add its absolute URL as the canonical and Open Graph URL in `index.html`.

For GitHub Pages, run `npm run build:pages` and publish the contents of `dist/` at the root of the `gh-pages` branch. This build serves assets from `/Portfolio/` and includes the static `404.html` fallback.
