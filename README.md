# Muhammad Abdullah Adnan · Portfolio

A Next.js portfolio with an SVG monogram intro, a scroll-traced line, and three case studies.

## Run locally

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:3000). Use `npm run lint`, `npm run typecheck`, and `npm run build` for verification. To serve an existing production build, use `npm start`.

## Contact delivery and publishing

GitHub Actions publishes pushes to `main` to GitHub Pages. The Pages build sets `PAGES_STATIC_EXPORT=1` and uses the configured Pages URL as `SITE_URL`. On Pages, the contact form opens a prefilled email draft in the visitor’s email app.

Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` and `CONTACT_FROM` for server-side delivery through a verified sender domain. Set `CONTACT_TO` to send enquiries to a different inbox. The form preserves the visitor’s message and offers an email draft if direct delivery is unavailable. The contact section also includes direct email, phone, and WhatsApp links.

Set `SITE_URL` to the deployed canonical URL to enable indexing and the sitemap. Review a preview deployment before publishing, then submit a test message and confirm receipt in the configured inbox. For deployments with multiple server instances, set the Upstash credentials to share rate-limit counters. Keep provider credentials in server environment variables. [Resend sender domains](https://resend.com/docs/dashboard/domains/introduction)

## Editing content

Profile, skills, education, services, and case-study data live in `src/content/portfolio.ts`. The portrait comes from `profile.png`. The public PDF is `public/Muhammad-Abdullah-Adnan-CV.pdf`. Replace that file when you update the CV. Repository links and the case-study diagrams sit alongside each project description.
