# Feel Good Industries — web app

Vite + React + TypeScript + Tailwind CSS + shadcn/ui.

## Local development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Preview the production build with `npm run preview`.

## Deployment

The project includes static host configs so client-side routes work after deploy:

- `public/_redirects` — Netlify, Cloudflare Pages
- `vercel.json` — Vercel
- `staticwebapp.config.json` — Azure Static Web Apps
- `public/.htaccess` — Apache (e.g. many shared hosts)

Point your host’s publish directory to the Vite output folder (`dist` by default).

The production build also writes `dist/404.html` (same as `index.html`) so deep links work on [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

If the site is served from a subpath (e.g. `username.github.io/repo/`), set Vite [`base`](https://vitejs.dev/config/shared-options.html#base) to `/repo/` and adjust asset paths accordingly.
