# Brothers Digital — search indexing checklist

**Preferred search URL:** https://brothers-digital.pages.dev/

The Cloudflare Pages website is BDA's canonical online presence. French is available at `/fr/`, English at `/en/`. This release updates the site source, generated FR/EN metadata, OG images, hreflang, JSON-LD, sitemap and robots to match. It does not control the already-published legacy `chatgpt.site` host.

## Verified site-code work

- Every public page points to its own `https://brothers-digital.pages.dev` canonical URL; the root serves the French page with canonical `/fr/`.
- Each localized page has distinct title/description and linked FR/EN alternate URLs.
- The sitemap and robots.txt identify only the preferred Pages host.
- JSON-LD identifies Brothers Digital / Brothers Digital Agency / BDA and Moroccan service area. No street address, ratings or customer outcomes are invented.
- The default social image is a real `/assets/identity-1536.webp`; case studies keep their separate covers.
- Error pages remain marked noindex; API endpoints remain excluded from indexing.

## Remaining steps that need the website owner's Google login

1. In [Google Search Console](https://search.google.com/search-console), create the URL-prefix property `https://brothers-digital.pages.dev/`, then complete Google's ownership verification.
2. Under Sitemaps, submit `https://brothers-digital.pages.dev/sitemap.xml`.
3. Under URL Inspection, inspect `https://brothers-digital.pages.dev/fr/` and `https://brothers-digital.pages.dev/en/`, and request indexing if eligible.
4. Monitor the Pages and Performance reports to learn which URLs Google actually indexes and which queries send visitors.
5. Update legitimate public profiles, social bios and company directories to link to `https://brothers-digital.pages.dev/fr/` rather than the old domain.
6. When the separate legacy `chatgpt.site` hosting is controllable, permanently redirect old routes to corresponding Pages URLs, or point its canonical HTML annotations to the new site. GitHub/Cloudflare Pages cannot automatically redirect an unrelated hosting service.

Do not use Google's general Indexing API for arbitrary pages. Technical SEO does not guarantee a ranking or indexing date.
