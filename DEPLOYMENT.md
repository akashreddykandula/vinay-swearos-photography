# Deployment Guide

Complete step-by-step instructions to take this project from local code to a live, production website on a custom domain.

---

## 1. GitHub Repository Setup

1. Create a new repository on GitHub (e.g. `vinay-swearos-photography`).
2. Initialize and push your local project:

   ```bash
   cd vinay-swearos-photography
   git init
   git add .
   git commit -m "Initial commit: production-ready photography website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vinay-swearos-photography.git
   git push -u origin main
   ```

3. Confirm `.env` is **not** committed (it's excluded via `.gitignore`). Only `.env.example` should be in the repo.

## 2. Vercel Deployment

1. Go to [vercel.com](https://vercel.com) and sign in (GitHub login recommended).
2. Click **Add New → Project** and import your GitHub repository.
3. Vercel auto-detects the Vite framework preset. Confirm:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Under **Environment Variables**, add each variable from `.env.example` with your real production values:
   - `VITE_SITE_URL`
   - `VITE_PHONE_NUMBER`
   - `VITE_WHATSAPP_NUMBER`
   - `VITE_GOOGLE_MAPS_URL`
   - `VITE_GOOGLE_ANALYTICS_ID`
   - `VITE_INSTAGRAM_URL`
   - `VITE_FACEBOOK_URL`
   - `VITE_YOUTUBE_URL`
5. Click **Deploy**. Vercel will build and deploy the site, giving you a `*.vercel.app` URL.

## 3. Domain Connection

1. In your Vercel project, go to **Settings → Domains**.
2. Add your custom domain (e.g. `vinayswearosphotography.com`).
3. Vercel will show DNS records to add at your domain registrar:
   - For an apex domain: add an **A record** pointing to Vercel's IP (Vercel will display the exact value).
   - For a `www` subdomain: add a **CNAME record** pointing to `cname.vercel-dns.com`.
4. Set your preferred domain (apex or `www`) as primary and configure a redirect for the other.
5. Wait for DNS propagation (can take a few minutes to 48 hours).

## 4. SSL Verification

1. Vercel automatically provisions a free SSL certificate (via Let's Encrypt) once DNS is verified.
2. In **Settings → Domains**, confirm the domain shows a green "Valid Configuration" / padlock status.
3. Visit `https://yourdomain.com` and confirm the browser shows a secure connection (padlock icon, no warnings).
4. Ensure `VITE_SITE_URL` in your environment variables uses `https://` and matches your final domain exactly.

## 5. SEO Verification

1. Update `index.html` and `public/sitemap.xml` so all URLs reflect your final live domain.
2. Replace the placeholder Open Graph image at `public/og-image.jpg` with a real 1200×630px branded image.
3. Test structured data using Google's [Rich Results Test](https://search.google.com/test/rich-results) with your live URL.
4. Validate Open Graph tags with [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and [Twitter Card Validator](https://cards-dev.twitter.com/validator).
5. Confirm `https://yourdomain.com/robots.txt` and `https://yourdomain.com/sitemap.xml` are publicly accessible.

## 6. Google Search Console Setup

1. Go to [Google Search Console](https://search.google.com/search-console).
2. Add a property using your domain (Domain property, recommended) or URL prefix.
3. Verify ownership via the DNS TXT record method (add the record at your domain registrar) or the HTML file method.
4. Once verified, go to **Sitemaps** and submit: `https://yourdomain.com/sitemap.xml`.
5. Use **URL Inspection** to request indexing for your homepage and key service pages.

## 7. Google Analytics Setup

1. Create a GA4 property at [analytics.google.com](https://analytics.google.com).
2. Copy your **Measurement ID** (format: `G-XXXXXXXXXX`).
3. Add it as `VITE_GOOGLE_ANALYTICS_ID` in your Vercel environment variables.
4. Add the GA4 script snippet to `index.html` (inside `<head>`), replacing `G-XXXXXXXXXX` with your real ID:

   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

5. Redeploy and confirm real-time traffic shows up in the GA4 dashboard when you visit the live site.

## 8. Performance Monitoring

1. Run [Google PageSpeed Insights](https://pagespeed.web.dev/) against your live URL (mobile + desktop).
2. Use Vercel's built-in **Analytics** tab (Speed Insights) for Core Web Vitals tracking over time.
3. Periodically audit with Chrome DevTools → Lighthouse to confirm scores stay at:
   - Performance: 95+
   - Accessibility: 100
   - SEO: 100
   - Best Practices: 100
4. Compress and optimize any new images before adding them (use WebP/AVIF where possible).

## 9. Production Checklist

- [ ] All environment variables set correctly in Vercel
- [ ] Custom domain connected and SSL active (padlock visible)
- [ ] `robots.txt` and `sitemap.xml` reflect the live domain
- [ ] Open Graph image replaced with a real branded image
- [ ] Google Search Console verified and sitemap submitted
- [ ] Google Analytics tracking confirmed live
- [ ] Contact form / WhatsApp button tested end-to-end
- [ ] Phone number and WhatsApp number double-checked across the site
- [ ] All pages reviewed on mobile, tablet, and desktop breakpoints
- [ ] Lighthouse scores verified on the live deployment
- [ ] 404 page tested (visit a non-existent route)
- [ ] Final content proofread (pricing, services, testimonials)

---

Once every item above is checked, your site is fully production-ready and live for client traffic.
