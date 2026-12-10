# Mithil Bhatt portfolio

Static React and Vite portfolio, ready for Cloudflare Workers Static Assets.

## Run locally

```sh
npm ci
npm run dev
```

## Deploy from GitHub to Cloudflare Workers

Connect `Mithil-Bhatt/PortfolioWeb` to Cloudflare Workers Builds with `main` as the production branch. Leave the dashboard build command empty and use the default deploy command, `npx wrangler deploy`. The repository root is the root directory. Wrangler runs `npm run build` before deployment, publishes the generated `dist` directory, and serves `index.html` for client-side routes. No environment variables are needed.

For Cloudflare Pages instead, use the React (Vite) preset with build command `npm run build` and output directory `dist`.
