# Lonkatech Corporate Website

Production-oriented corporate website for **Lonkatech**, a South African business communications brand based at 187 Albertina Sisulu, Doornfontein, Johannesburg, 2094.

## Routes

- `/` — Home
- `/about` — About Us
- `/services` — Services (`#business-voip`, `#cloud-pbx`, `#teams-voice`, `#connectivity`, `#devices`)
- `/contact` — Contact Us (`#enquiry`, with allowlisted `?department=`, `?service=`, and `?package=` query parameters)

## Project Structure

- `index.html` — Base HTML shell, Google Fonts (`Plus Jakarta Sans` & `Manrope`), and default SEO metadata
- `public/favicon.svg` — Geometric Lonkatech SVG icon
- `public/sitemap.xml` — Canonical sitemap for `https://www.lonkatech.co.za`
- `public/robots.txt` — Crawler instructions referencing the canonical sitemap
- `src/config/site.ts` — Shared brand details, office address, proposed email addresses, navigation, allowlists, and route SEO definitions
- `src/data/content.ts` — Typed content and FAQs for all four pages
- `src/components/` — `Header`, `Footer`, `Layout`, `SeoHead`, `FaqAccordion`, `ConversionBanner`, `BrandWordmark`, `HeroBackdrop`, and bespoke SVG `Illustrations`
- `src/pages/` — `HomePage`, `AboutPage`, `ServicesPage`, and `ContactPage`
- `vite.config.ts` — Vite build configuration including static route HTML generation (`dist/index.html`, `dist/about/index.html`, `dist/services/index.html`, `dist/contact/index.html`) for direct URL refreshes and crawler metadata

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start local development server on port 3000
npm run lint       # Run TypeScript type checking (tsc --noEmit)
npm run build      # Build production bundle and emit route-specific HTML metadata into dist/
npm run preview    # Preview production build locally
```

## Environment Variables

See `.env.example` for optional runtime variables (`APP_URL` if hosting requires it). No client-side API keys or secrets are required or exposed by the website.

## Enquiry Form & Email Configuration

- **Current working default (no backend mail credentials supplied):** Submitting the enquiry form validates all fields inline, constructs an encoded `mailto:` draft addressed to the allowlisted department email (`info@`, `sales@`, `support@`, `accounts@`, or `partners@lonkatech.co.za`), explains that the user must send the email from their mail application, and provides a copy-to-clipboard fallback.
- **Production backend upgrade (optional):** If server-side email submission is added later, create a server endpoint (e.g., `/api/enquiry`) with schema validation, input sanitisation, rate limiting, spam protection, verified sender/recipient allowlists, and server-side mail provider credentials stored strictly in environment variables (never in browser code).

## Deployment Guidance

1. Run `npm run build` to generate `dist/`.
2. Deploy `dist/` to your static host or CDN (such as Cloudflare Pages, Netlify, Vercel, or Nginx) mapped to `https://www.lonkatech.co.za` with HTTPS enabled.
3. Configure SPA fallback routing (`/* -> /index.html` for unknown paths) while allowing static route directories (`/about/index.html`, `/services/index.html`, `/contact/index.html`) to serve directly.
4. For staging environments, add a `noindex` meta tag or `X-Robots-Tag: noindex` header until ready for public launch.

## Pre-Launch Business Approval Checklist

- [ ] Approved Lonkatech logo, brand colours, and genuine photography/imagery.
- [ ] Confirmed service portfolio, package configurations, terms, and pricing if applicable.
- [ ] Activated domain email addresses (`info@`, `sales@`, `support@`, `accounts@`, `partners@lonkatech.co.za`) and verified delivery.
- [ ] Confirmed office details, telephone number, and business hours if these are to be published.
- [ ] Approved privacy notice and POPIA compliance review; configured backend email endpoint if required.
- [ ] Production hosting, DNS, HTTPS, canonical redirects, and deployment verification completed.
- [ ] Live accessibility, SEO, performance, and form testing completed on the production host.
