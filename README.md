# ikshitij-portfolio

Personal portfolio website for **Kshitij Singh** ([ikshitij.com](https://ikshitij.com)), built with React, TypeScript, Vite, and Tailwind CSS v4, and configured for zero-cost static hosting on Cloudflare.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Cloudflare via GitHub

### Option 1: Cloudflare Workers (Recommended — uses `wrangler.jsonc`)
1. Go to **Cloudflare Dashboard → Compute (Workers) → Workers & Pages → Create → Import a repository**.
2. Select **`singhkshitij/ikshitij-portfolio`** (`main` branch).
3. Set:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Click **Save and Deploy**. Because `wrangler.jsonc` defines `custom_domain: true` for `ikshitij.com` and `www.ikshitij.com`, Cloudflare will automatically provision DNS records and SSL once `ikshitij.com` is in your Cloudflare account.

### Option 2: Cloudflare Pages (Connect to Git)
1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Import an existing Git repository**.
2. Select **`singhkshitij/ikshitij-portfolio`** (`main` branch).
3. Set:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy, then go to **Custom domains → Set up a custom domain** and add `ikshitij.com` (and optionally `www.ikshitij.com`).

## Editing Content

All portfolio data (bio, experience, projects, skills, education, certifications, publications, social links, and contact info) is maintained in `src/data/portfolio.ts`. Local images and resume PDF live under `public/assets/`.
