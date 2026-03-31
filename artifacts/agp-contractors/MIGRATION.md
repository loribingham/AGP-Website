# Deploying AGP Contractors Website

This site builds to a folder of plain static files (`dist/public/`) that can be hosted anywhere — GoDaddy, Netlify, Cloudflare Pages, a traditional cPanel host, etc. No Node.js server is required to run the site.

## Building for Production

```bash
pnpm --filter @workspace/agp-contractors run build
```

The output lands in `artifacts/agp-contractors/dist/public/`. Upload the **contents** of that folder (not the folder itself) to your web host.

## Before You Go Live

1. **Configure Formspree for the contact form** — the contact form submits to Formspree. You must:
   - Create a free account at https://formspree.io
   - Create a new form and copy your form ID (looks like `xwkgabcd`)
   - Create a file `artifacts/agp-contractors/.env` with this content:
     ```
     VITE_FORMSPREE_ID=xwkgabcd
     ```
     Replace `xwkgabcd` with your actual Formspree form ID.
   - On GoDaddy or Netlify, set `VITE_FORMSPREE_ID` as a build environment variable in your hosting dashboard
   - Set the "Reply-to" email in Formspree to `agp@agpcontractors.com` so submissions land in your inbox
   - Formspree free tier allows 50 submissions/month; paid plans start at $10/mo for more
   - If `VITE_FORMSPREE_ID` is not set at build time, the contact form will not deliver submissions

2. **Domain setup** — point your GoDaddy domain to the folder/hosting plan where you uploaded the files.

## Deploying to GoDaddy cPanel Hosting

1. Run the build command above.
2. Log into your GoDaddy hosting cPanel.
3. Open **File Manager** and navigate to `public_html/` (or your domain's root folder).
4. Upload all files from `artifacts/agp-contractors/dist/public/` into `public_html/`.
5. If you use client-side routing (the site uses wouter), create a `.htaccess` file in `public_html/` with:
   ```
   Options -MultiViews
   RewriteEngine On
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteRule ^ index.html [QSA,L]
   ```
   This ensures deep links (e.g. `/about`, `/services/roofing`) work when accessed directly.

## Deploying to Netlify (Free, Recommended)

1. Run the build command above.
2. Go to https://app.netlify.com and drag-and-drop the `dist/public/` folder onto the dashboard.
3. Netlify handles routing automatically via its CDN.
4. Add a custom domain in Netlify settings if desired.
5. For continuous deployment, connect your GitHub repository and set:
   - Build command: `pnpm --filter @workspace/agp-contractors run build`
   - Publish directory: `artifacts/agp-contractors/dist/public`

## Deploying to Cloudflare Pages (Free, Fast CDN)

1. Push your code to GitHub.
2. Log into Cloudflare Pages and connect your GitHub repo.
3. Set build command: `pnpm --filter @workspace/agp-contractors run build`
4. Set output directory: `artifacts/agp-contractors/dist/public`
5. Add environment variables: `PORT=3000`, `BASE_PATH=/`

## Updating Site Content

The site content lives in the React component files under `artifacts/agp-contractors/src/pages/`. To update text, images, or SEO metadata, edit those files and rebuild. Images can also be replaced in `artifacts/agp-contractors/public/`.
