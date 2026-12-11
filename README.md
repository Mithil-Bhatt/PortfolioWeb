# Mithil Bhatt portfolio

Static React and Vite portfolio, ready for Cloudflare Workers Static Assets.

## Run locally

```sh
npm ci
npm run dev
```

## Deploy from GitHub to Cloudflare Workers

Connect `Mithil-Bhatt/PortfolioWeb` to Cloudflare Workers Builds with `main` as the production branch. Set the dashboard build command to `npm run build` and the deploy command to `npx wrangler deploy`. The repository root is the root directory. The build generates `dist`, and Wrangler deploys it as static assets. The site serves `index.html` for client-side routes. No environment variables are needed.

For Cloudflare Pages instead, use the React (Vite) preset with build command `npm run build` and output directory `dist`.
