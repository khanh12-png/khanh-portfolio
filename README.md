# Khanh Nguyen · portfolio site

The site is built with Astro, the content lives in Sanity, and Vercel puts it online.
Until you connect Sanity, the site runs on the placeholder content from the design, so it works from the first deploy.

Pages: `/` · `/work/[slug]` · `/about` · `/contact` · the CMS at `/studio`

## Going live, in order

### 1. Put this folder on GitHub
1. On github.com, click **New** (top left), name the repository `khanh-portfolio`, choose **Private**, and click **Create repository**. Leave every box unticked.
2. On the empty repository page, click the link **uploading an existing file**.
3. Open the `khanh-portfolio` folder on your computer, select **everything inside it** (not the folder itself), and drag it onto the page.
4. Wait until every file has finished loading, then click **Commit changes**.

### 2. Make the Sanity project
1. Go to [sanity.io/manage](https://www.sanity.io/manage) and create a new project. Call it `Khanh portfolio`. If it asks about a dataset, keep **production**.
2. On the project page, copy the **Project ID** (a short code of letters and numbers).

### 3. Put the site online with Vercel
1. On [vercel.com](https://vercel.com), click **Add New… → Project** and import `khanh-portfolio`.
2. Framework Preset should say **Astro**. Leave the build settings alone.
3. Open **Environment Variables** and add two:
   - `PUBLIC_SANITY_PROJECT_ID` = the Project ID from step 2
   - `PUBLIC_SANITY_DATASET` = `production`
4. Click **Deploy**. When it finishes, note the address, for example `khanh-portfolio.vercel.app`.

### 4. Let the live site open the CMS
1. In sanity.io/manage, open the project, then **API → CORS origins → Add CORS origin**.
2. Paste your live address with `https://` in front, tick **Allow credentials**, and save.
3. Open your address followed by `/studio` and log in with the same account you used for Sanity.

### 5. Make Publish update the live site
1. In Vercel: your project → **Settings → Git → Deploy Hooks**. Name it `Sanity publish`, branch `main`, click **Create Hook**, and copy the link.
2. In sanity.io/manage: your project → **API → Webhooks → Create webhook**. Paste the link as the URL, dataset `production`, tick Create, Update and Delete, method **POST**, and save.

After this, pressing **Publish** in the CMS rebuilds the live site in a minute or two.

### 6. Fill in the CMS
1. **Roles**: add each role option (Brand Strategy, Experiential Strategy, Naming, Copywriting, Verbal Identity, Campaign Strategy, Experience Production). Drag them into the order they should show on every case study.
2. **Case studies**: one entry per project. It holds both the homepage tile and the case study page. Once published, it appears on the homepage on its own. Switch off **Show on the homepage** to take one off the matrix.
3. **Homepage**: the matrix labels, and an optional list that sets the order of the tiles (which sits on top, and the order of the phone index).
4. **About me**, **Contact** and **Site settings** open with your draft copy filled in. Edit and publish each one.

Until something is published, the homepage shows an empty matrix. About me and Contact show your draft copy.

## Your own domain
In Vercel: your project → **Settings → Domains**, add the domain and follow the instructions there. Then add the new address to Sanity's CORS origins (step 4), and add an environment variable `SITE_URL` = `https://yourdomain.com` so the sitemap and share links use it.

## Working on it locally (optional)
Needs Node.js 22. Copy `.env.example` to `.env`, fill in the project ID, then:

```
npm install
npm run dev
```

Add `http://localhost:4321` to Sanity's CORS origins to use `/studio` locally.

## Where things are
- `src/pages/` the four pages, plus robots.txt, sitemap.xml and the 404 page
- `src/styles/` tokens and shared rules in `global.css`, one file per page
- `src/lib/sanity.ts` the queries. `src/lib/fallback.ts` the placeholder content
- `studio/` the CMS schemas and editing screens. `sanity.config.ts` sets up `/studio`
- `public/fonts/` Suisse Rice and Suisse Rice Mono, converted to WOFF2
