# Favour's Design portfolio

A standalone React 19 + Vite portfolio with client-side routes for the home page and project collections. It has no Base44 backend, authentication, or server functions. The contact form opens an email draft in the visitor's mail app.

## Run locally

```bash
npm ci
npm run dev
```

## Build and deploy

```bash
npm run build
npm run preview
```

The static site is generated in `dist/`. Vercel can deploy it using the Vite preset; `vercel.json` sends direct route requests to the SPA entry point.
