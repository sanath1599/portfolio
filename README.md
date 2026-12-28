This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy

Runs in a container on our own server (`trojan-app-1`) behind the shared Caddy; no Vercel. Live at https://www.sanathswaroop.com (`sanathswaroop.com` redirects there).

```bash
deploy/deploy.sh            # sends the committed code to the server, builds it there and restarts the site
```

- Settings (`OLLAMA_KEY`, `AI_API_KEY`, `RESEND_API_KEY`, `CONTACT_EMAIL`) are in `/opt/trojan/apps/portfolio/.env` on the server (mode 600), never in git.
- `deploy/site.caddy` is installed as `/opt/trojan/platform/sites/portfolio.caddy`. After changing it, copy it over, then run `docker exec platform-caddy-1 caddy validate --config /etc/caddy/Caddyfile` and `caddy reload`.
- Roll back: `docker tag portfolio-web:previous portfolio-web`, then `docker compose up -d --no-build` in `src/deploy` (with `APP_ENV_FILE` set), or deploy an older commit: `deploy/deploy.sh <commit>`.
