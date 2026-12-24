# SimplexIT website

Marketing site for SimplexIT, LLC: websites, SEO, social media marketing, AI training and consulting, and custom software.

Plain static HTML and CSS, no build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: hero, strategy vs. prompt, services, platforms, first look, path |
| `services.html` | Each service line in detail, with "where AI comes in" |
| `ai.html` | AI training, consulting and the AI tools SimplexIT builds |
| `work.html` | Products and client sites, filterable, plus markets served |
| `about.html` | Founder, promises, next steps |
| `contact.html` | Contact details and first-look request form |
| `privacy.html`, `terms.html`, `data-deletion.html` | Legal pages; the SimplexIT Meta app links to them, so keep their addresses |

Shared styles are in `assets/css/site.css` and small behaviors (mobile menu, work filter, contact form) in `assets/js/site.js`.

## Before launch

- Portfolio screenshots in `assets/img/work/` were captured December 2026. Refresh them as the sites change.
- The contact form opens the visitor's email app. Connect a form service (Formspree, Netlify Forms, or the SimplexIT CRM) to capture leads directly.
- Add analytics and a Google Business Profile link.

## Hosting

Live at https://simplexit.ai, hosted on Render as a Static Site: branch `main`, no build command, publish directory `.` (repo root). Auto-deploy is on, so every merge to `main` goes live.

Canonical, Open Graph and sitemap URLs point to `https://simplexit.ai/`. If the domain changes, update those meta tags, `sitemap.xml` and `robots.txt`.
