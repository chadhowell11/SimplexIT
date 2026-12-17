# SimplexIT website

Marketing site for SimplexIT, LLC: websites, SEO, social media marketing, AI training and consulting, and custom software.

Plain static HTML and CSS, no build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: hero, problem, services, workstreams, portfolio, free first look, journey, retainer |
| `services.html` | Each service line in detail, with "where AI comes in" |
| `ai.html` | AI training, consulting and the AI tools SimplexIT builds |
| `work.html` | Products and client sites, filterable, plus markets served |
| `about.html` | Founder, promises, next steps |
| `contact.html` | Contact details and first-look request form |

Shared styles are in `assets/css/site.css` and small behaviors (mobile menu, work filter, contact form) in `assets/js/site.js`.

## Before launch

- Portfolio screenshots in `assets/img/work/` were captured December 2026. Refresh them as the sites change.
- The contact form opens the visitor's email app. Connect a form service (Formspree, Netlify Forms, or the SimplexIT CRM) to capture leads directly.
- Personalize the About page bio and add a headshot.
- Add analytics and a Google Business Profile link.

Deploys as-is to GitHub Pages, Netlify, Cloudflare Pages or any static host.
