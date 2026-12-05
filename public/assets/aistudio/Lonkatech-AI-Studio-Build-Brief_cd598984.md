# LONKATECH — Google AI Studio Website Build Prompt

## 1. Role and deliverable

Act as a senior full-stack web developer, UI/UX designer, conversion copywriter and technical SEO specialist. Build a complete, production-oriented, responsive corporate website for Lonkatech, a South African business communications brand. Generate the actual working application, not a wireframe, a landing page only, or a description of what could be built.

Use Google AI Studio Build mode with the strongest available Gemini coding model. Implement four real routes, reusable components, fully functioning navigation, accessible interactions, and a clear path to production hosting. Preserve the approved page structure and copy below. If screenshots are supplied alongside this brief, use them as visual references for layout and hierarchy, not as assets to publish or as a source of Lonkatech company claims.

### Business information

| Field | Value |
|---|---|
| Brand | Lonkatech |
| Domain | https://www.lonkatech.co.za |
| Office | The Parks, Riversands, Fourways, Johannesburg, South Africa |
| Market | South African businesses |
| Proposed positioning | Business VoIP, cloud communications and connectivity |
| Tagline | Smarter connections. Stronger businesses. |
| General enquiries | info@lonkatech.co.za |
| Sales | sales@lonkatech.co.za |
| Technical support | support@lonkatech.co.za |
| Accounts and billing | accounts@lonkatech.co.za |
| Partnerships | partners@lonkatech.co.za |

The email addresses are proposed and must be activated before launch. No telephone number, official logo, confirmed prices, business hours, customer testimonials, certifications or partner credentials have been supplied. Do not invent them. All service descriptions and configurations are proposed and require business approval before publication. Do not reuse Focus Group branding, photographs, statistics, partner logos or testimonials.

## 2. Technical implementation

- Use React and TypeScript, with Tailwind CSS or a maintainable equivalent, using the current Google AI Studio scaffold. Prefer Next.js with static generation or server-rendered page metadata if the environment supports it; otherwise use Vite + React Router and prerender the four routes for production SEO where supported. Do not mix incompatible frameworks.
- Use a modular component structure, typed data, CSS design tokens, and a shared site configuration file for brand details, contact emails, navigation and verified business information.
- Use Lucide icons or equivalent consistent line icons. Use local, optimised WebP/AVIF assets or original SVG illustrations. No broken external image URLs. If real photographs are not supplied, use original illustrations or clearly generic licensed imagery without implying that it shows Lonkatech staff or offices.
- Provide standard project scripts for development, build and preview; document installation, environment variables and deployment in README.md.
- Do not add an AI chatbot, authentication, payments, tracking pixels, customer portal, subscriptions or database unless specifically required. No Gemini API key is necessary for an ordinary corporate website.
- Keep the application deployable to the supplied domain. Never put credentials or mail-provider secrets in browser code.

## 3. Sitemap and navigation

| Route | Page | Goal |
|---|---|---|
| `/` | Home | Introduce the brand and generate leads |
| `/about` | About Us | Establish credibility and explain the approach |
| `/services` | Services | Present solutions and obtain quote requests |
| `/contact` | Contact Us | Route visitors to the correct department |

Header: Lonkatech wordmark → Home → About Us → Services → Contact → prominent **Get a quote** button linking to `/contact?department=sales#enquiry`.

Services menu, if used, must point to real sections on `/services`: `#business-voip`, `#cloud-pbx`, `#teams-voice`, `#connectivity`, `#devices`. Add active navigation state and a mobile menu with keyboard access, escape-to-close and correct focus management. The logo links home. Preserve route refresh and direct navigation on the deployed host.

## 4. Reference-inspired visual system

### Reference extraction

- Contact reference: broad navy geometric hero, centred heading, overlapping image, four departmental cards, three alternative contact cards and a large structured footer.
- About reference: overlapping hero image, alternating image/text sections with generous spacing, company purpose and culture, FAQs, a conversion banner and footer. The reference also contains customer stories and partner logos; omit those until genuine Lonkatech material is supplied.
- VoIP reference: service-focused hero, benefits grid, feature list, alternating service sections, three package cards, handset spotlight, FAQs and a closing CTA. Omit reference vendor logos, article cards and case studies unless original verified content is available.
- Home: original composition using the same design language; no home screenshot was supplied.

### Design tokens (proposed, not an official brand guide)

| Token | Value |
|---|---|
| Primary navy | `#1D1935` |
| Secondary navy | `#292440` |
| Accent teal | `#159EA8` |
| Accessible dark teal for white text | `#08747D` |
| Background | `#FFFFFF` |
| Alternate background | `#F3F5F8` |
| Body text | `#202532` |
| Muted text | `#526071` |
| Border | `#E0E5EC` |
| Display/body typography | Inter or Manrope, with system sans-serif fallback |
| Content width | 1240px maximum |
| Card radius | 14–18px |
| Hero radius | 18–24px |
| Button radius | Full pill |

Use a white wordmark on navy or a navy wordmark with teal TECH on white until an approved logo is available. Use restrained shadows, thin outlines and geometric network patterns. Use teal for accents and accessible dark teal for filled buttons where needed to meet contrast.

### Layout and responsive behaviour

- Floating, rounded white header with logo on the left and CTA on the right. Make it sticky if it does not obstruct content. No fabricated announcement bar or UK PSTN switch-off notice.
- Dark navy hero with a subtle polygon/network pattern and teal angular edge details. Use generous vertical space and a centrally aligned heading; place a rounded visual overlapping the lower edge of the hero on suitable pages.
- Desktop: 12-column layout, 3–4 card columns, alternating two-column feature sections, 72–96px section spacing. Tablet: 2-column cards where space permits. Mobile: single-column layout, 20–24px page gutters, 40–56px section spacing; never crop headings or create horizontal scroll.
- Fluid H1 approximately 34–58px, H2 26–38px, body 16–18px with comfortable line height. Avoid tiny text. Use semantic heading order; do not force H4/H5 unless content requires it.
- Use subtle transitions and reveal effects only when they do not hide content, delay interactions or violate reduced-motion preferences. Ensure visual parity between desktop and mobile.
- Footer: navy rounded upper corners, contact CTA, grouped page/service/contact links and copyright. Do not include dead social links or fake legal credentials.

## 5. HOME — `/`

**SEO title:** Business VoIP & Communications South Africa | Lonkatech  
**Meta description:** Explore business VoIP, cloud PBX and connectivity solutions with Lonkatech in Fourways, Johannesburg.  
**Primary keyword:** business VoIP South Africa  
**Secondary keywords:** business communications, cloud PBX Johannesburg, business phone systems

### Section 1 — Hero

Eyebrow: Business communications · South Africa

# Smarter connections. Stronger businesses.

Connect your people, customers and business with flexible voice, cloud communications and connectivity solutions.

Primary CTA: Explore our services → `/services`  
Secondary CTA: Talk to our team → `/contact?department=sales#enquiry`

Visual: modern workplace communications illustration or generic business technology photograph. Include no stock image claiming to be company staff.

### Section 2 — Solutions grid

## Technology that connects your business

Explore communication solutions designed to support the way your business operates.

| H3 / Card | Description | Link |
|---|---|---|
| Business VoIP | Make and receive business calls using an internet connection. | `/services#business-voip` |
| Cloud PBX | Manage extensions, call routing and business phone features in the cloud. | `/services#cloud-pbx` |
| Microsoft Teams voice | Explore bringing external business calling into your Teams workflow. | `/services#teams-voice` |
| Business connectivity | Explore internet connectivity suited to your voice and business requirements. | `/services#connectivity` |

### Section 3 — Why Lonkatech (two columns)

## Your business deserves better connections

From the first customer call to the conversations that keep your team moving, communication matters. Lonkatech focuses on practical business voice and connectivity solutions that match your needs.

Whether you are starting a new business or reviewing your current telephone system, let’s find a suitable way forward.

CTA: About Lonkatech → `/about`

### Section 4 — Benefits

## Connect with confidence

- **Flexible solutions:** Choose features around your team, users and communication needs.
- **Customer-focused approach:** Discuss your requirements before selecting a solution.
- **Dedicated contact channels:** Find the right contact for sales, support or account enquiries.

### Section 5 — Business types

## Communication for different businesses

Display six icon cards representing intended audiences, not verified customers: Small businesses; Professional services; Retail & hospitality; Remote teams; Growing enterprises; Multi-site businesses.

### Section 6 — FAQ accordion

- **What is business VoIP?** VoIP lets your business make and receive calls over an internet connection.
- **Can I keep my existing number?** Number porting may be possible depending on the number type and existing provider. Contact us to discuss eligibility.
- **Can I request a tailored quote?** Yes. Tell us about your users, locations and calling requirements so we can discuss a suitable proposal.
- **Where is Lonkatech based?** The Parks, Riversands, Fourways, Johannesburg, South Africa.

### Section 7 — CTA

## Ready to connect your business?

Tell us what your business needs and let’s explore the right solution.

Buttons: Talk to sales / Contact us.

## 6. ABOUT US — `/about`

**SEO title:** About Lonkatech | Business Communications Johannesburg  
**Meta description:** Learn about Lonkatech, our purpose and our approach to business communications in South Africa.  
**Primary keyword:** business communications Johannesburg

### Section 1 — Hero

# Welcome to Lonkatech

Business technology should make communication easier. Our focus is helping organisations explore practical ways to stay connected.

Visual: centred overlapping workplace illustration.

### Section 2 — Who we are

## Connecting people and businesses

Lonkatech is a South African business communications brand focused on voice, cloud-based telephone systems and connectivity.

Based in Fourways, Johannesburg, we aim to make the process of choosing business communications clear and straightforward.

### Section 3 — Our culture

## People first. Technology with purpose.

We believe good technology begins with understanding the people who use it. Our approach prioritises clear communication, practical solutions and responsive customer relationships.

### Section 4 — Our purpose

## Making business communication simpler

Our purpose is to help businesses connect with their customers and teams through communication solutions suited to their operations. We aim to remove unnecessary complexity and support informed decisions about business technology.

Alternate the image and text placement across sections 2–4.

### Section 5 — Our values

## What guides us

- **Customer focus:** Start with what matters to the customer.
- **Clarity and integrity:** Communicate openly about options, features and limitations.
- **Practical innovation:** Explore technology that can adapt as business needs change.

Do not add sustainability achievements, company history, team size, client names or awards without approved facts.

### Section 6 — FAQ

- **Who is Lonkatech?** A business communications brand based in Fourways, Johannesburg.
- **What solutions does Lonkatech focus on?** Our proposed service areas include business VoIP, cloud PBX, Teams voice and business connectivity.
- **How can I discuss a business requirement?** Use our contact page or email sales@lonkatech.co.za.
- **Where is your office?** The Parks, Riversands, Fourways, Johannesburg, South Africa.

### Section 7 — CTA

## Let’s build better connections together.

Tell us what your business needs and let’s explore the right solution.

Buttons: Talk to sales / Contact us.

## 7. SERVICES — `/services`

**SEO title:** Business VoIP Phone Systems & Cloud PBX | Lonkatech  
**Meta description:** Explore business VoIP phone systems, hosted PBX, Teams voice and connectivity solutions for South African businesses.  
**Primary keyword:** business VoIP phone systems South Africa  
**Secondary keywords:** hosted PBX, cloud telephone systems, VoIP handsets, business number porting

### Section 1 — Hero

# Business VoIP phone systems

Explore modern business communications that help your people connect from the office, at home or on the move.

Primary CTA: Request a quote → `/contact?department=sales&service=voip#enquiry`  
Secondary CTA: View solutions → `#solutions`

### Section 2 — Benefits

## Unlock the power of VoIP for business

Internet-based calling can help simplify business phone systems and support flexible working.

- **Business calling:** Use internet-based voice services to keep customer conversations moving.
- **Flexible working:** Explore calling options for office and remote employees.
- **Room to grow:** Discuss extensions and configurations as your needs change.
- **Simpler administration:** Explore centralised management of business phone features.

### Section 3 — Core solutions (`#solutions`)

## Find the right communication solution

Use alternating image/text blocks with the following subsections (H3 under this H2). Each CTA links to the enquiry form with department=sales and the appropriate service query parameter.

### Business VoIP phone systems (`#business-voip`)

Use internet-based calling to connect customers and colleagues. Discuss business numbers, devices, calling requirements and your existing telephone setup.

CTA: Enquire about VoIP (`service=voip`).

### Cloud PBX (`#cloud-pbx`)

A hosted telephone system can provide centralised calling features without relying on a traditional on-site switchboard. Explore extensions, call queues, auto attendants, voicemail and call routing.

CTA: Enquire about Cloud PBX (`service=cloud-pbx`).

### Microsoft Teams voice (`#teams-voice`)

Explore integrating business calls with Microsoft Teams, subject to licensing, provider compatibility and technical requirements.

CTA: Discuss Teams voice (`service=teams-voice`). Do not claim Microsoft partner status.

### Connectivity for business (`#connectivity`)

Reliable connectivity is an important part of internet-based calling. Discuss your current connection, bandwidth needs and availability at your premises.

CTA: Discuss connectivity (`service=connectivity`). Do not guarantee fibre availability, coverage or speeds.

### Section 4 — Features

## Advanced calling features

Display a two-column checklist: Business numbers; Call forwarding; Auto attendant; Call queues; Extensions; Voicemail; Call recording options; Number porting options; Remote calling; Call reporting.

Note: Feature availability depends on your selected service configuration. Call recording must be used in accordance with applicable laws and privacy requirements.

### Section 5 — Packages

## Explore your options

Illustrative solution configurations. Request a quote for confirmed features and pricing.

| Essential | Business | Custom |
|---|---|---|
| For small teams | For growing teams | For complex requirements |
| Business voice | Cloud PBX options | Multi-site discussions |
| Core calling features | Extensions and call routing | Tailored configuration |
| Business number options | Remote working options | Integration options |
| — | Handset options | Dedicated requirements review |

Use three equal-height cards with a Request a quote button in each; include package selection in the form. Do not add currency figures, contract terms, unlimited calling claims or fake savings. Do not highlight a package as best-selling without evidence.

### Section 6 — Devices (`#devices`)

## VoIP handsets and softphones

Explore desk phones, headsets and software-based calling options suited to your team and service configuration.

Use a premium navy spotlight panel with a generic desk-phone illustration. CTA: Discuss devices (`service=devices`). No unconfirmed handset models or specifications.

### Section 7 — FAQ

- **Do I need an internet connection for VoIP?** Yes. VoIP uses an internet connection; call quality depends on network performance and configuration.
- **Can I use my current phone number?** Porting may be available, subject to eligibility and provider requirements.
- **Can my team use mobile devices or laptops?** Compatible softphone or application options may be available depending on the chosen configuration.
- **How much does a business phone system cost?** Pricing depends on requirements, users, devices and configuration. Request a tailored quote.

### Section 8 — CTA

## Find a phone system that works for you.

Tell us what your business needs and let’s explore the right solution.

Buttons: Talk to sales / Contact us.

## 8. CONTACT — `/contact`

**SEO title:** Contact Lonkatech | Sales, Support & Accounts  
**Meta description:** Contact Lonkatech for business communications enquiries in The Parks, Riversands, Fourways, Johannesburg.  
**Primary keyword:** contact Lonkatech Fourways

### Section 1 — Hero

# Let’s connect you with the right team

Choose the department best suited to your enquiry. We look forward to hearing from you.

Use the reference-style overlapping illustration of a support workspace.

### Section 2 — Department cards

| Department | Description | Email | Form value |
|---|---|---|---|
| Sales | New solutions and quotations. | sales@lonkatech.co.za | sales |
| Support | Technical and service enquiries. | support@lonkatech.co.za | support |
| Billing & accounts | Account and invoice enquiries. | accounts@lonkatech.co.za | accounts |
| Channel partners | Partnership opportunities. | partners@lonkatech.co.za | partners |

Clicking a card selects the corresponding department and scrolls to the enquiry form. Each email is also a real `mailto:` link.

### Section 3 — Other ways to contact us

## Other ways to contact us

Three light-grey cards: Connect with sales; Connect with support; Billing & accounts. Display each relevant email and a short description. No phone number until supplied.

### Section 4 — Enquiry form (`#enquiry`)

## Send us an enquiry

| Field | Required | Behaviour |
|---|---|---|
| Full name | Yes | Text, autocomplete name |
| Company name | No | Text, autocomplete organization |
| Email address | Yes | Validate format |
| Phone number | No | Telephone input, allow international format |
| Department | Yes | General enquiries, Sales, Technical support, Accounts and billing, Partnerships |
| Service/package of interest | No | Prefill from allowlisted URL parameters where applicable |
| How can we help? | Yes | Textarea, sensible character limit |
| Consent | Yes | Unchecked by default: I agree to be contacted about this enquiry. |

Use inline validation with accessible error descriptions. Read and validate department/service/package query parameters against an allowlist. Ignore unsupported values; never use arbitrary query strings as email recipients.

Default working implementation (no backend credentials supplied): **Prepare email** button composes an encoded `mailto:` subject and body addressed to the selected department. Explain before submission that the user must send the message in their email application. Show the direct email as fallback. Do not show a false success confirmation or claim the enquiry was received.

Production upgrade only if configured: server-side mail endpoint with validation, sanitisation, rate limiting and spam protection; verified sender and recipient allowlist; real success/error response; never expose API secrets. If the endpoint is not configured, keep the clearly labelled email fallback. Document the setup in README.md.

### Section 5 — Office

## Visit Lonkatech

The Parks, Riversands, Fourways, Johannesburg, South Africa.

General email: info@lonkatech.co.za  
Partnerships: partners@lonkatech.co.za

Button: Find our office → `https://www.google.com/maps/search/?api=1&query=The+Parks+Riversands+Fourways+Johannesburg+South+Africa`

Please contact us before visiting to arrange a suitable time. Do not invent coordinates, a street number or opening hours. Do not embed a map requiring unprovided API credentials.

## 9. Shared footer

- Brand statement: Smarter connections. Stronger businesses.
- Company links: Home, About Us, Services, Contact Us.
- Solution links: Business VoIP, Cloud PBX, Teams voice, Business connectivity, VoIP handsets.
- Contact information: supplied office address and proposed email addresses.
- CTA: Talk to our team → `/contact?department=sales#enquiry`.
- Copyright: © {currentYear} Lonkatech. All rights reserved.
- Privacy: use a clear provisional enquiry privacy notice explaining intended use of information; obtain company approval and complete POPIA-related privacy review before launch. Do not publish a fabricated full legal policy or link to a nonexistent route. No nonessential cookies or tracking by default.

## 10. SEO, accessibility and performance

- Set unique page titles, descriptions, canonical URLs, Open Graph metadata and semantic landmarks. Use one H1 per page, H2 for sections, H3 for subsections/cards.
- Canonical production host: `https://www.lonkatech.co.za`; generate `sitemap.xml` with four canonical URLs and `robots.txt` referencing it. Use noindex for staging only; remove it when ready for production.
- Add JSON-LD Organization, WebSite and appropriate Service and BreadcrumbList markup using confirmed information only. No fake aggregate ratings, reviews, prices, founding dates, geographic coordinates or social profiles. Do not promise FAQ rich results.
- Target natural South African English; use locally relevant terms where appropriate, not keyword stuffing. Use useful anchor text, internal linking and descriptive image alt text.
- Aim for WCAG 2.2 AA: keyboard navigation, visible focus, skip link, meaningful labels, sufficient contrast, accessible accordions, touch-friendly controls, decorative images marked appropriately and reduced-motion support.
- Optimise images, lazy-load below-fold assets, preload only necessary resources, minimise JS and avoid layout shifts. Aim for Lighthouse scores of 90+ where practical; test rather than claim scores. Target LCP ≤2.5s, CLS ≤0.1 and INP ≤200ms under representative conditions; these are goals, not measured results.

## 11. Build workflow and acceptance criteria

1. Create project architecture and shared theme, header, footer, CTA, cards and FAQ components.
2. Build all four pages in the specified route order using the provided content.
3. Implement mobile navigation, section links, service/package preselection, form validation, department routing and email fallback.
4. Add route-specific SEO, sitemap, robots, favicon and responsive media.
5. Run type checking, linting and production build. Fix errors. Test routes and deep links, including page refresh, all CTAs, FAQ toggles, mail links and mobile menu.
6. Check layouts at approximately 360px, 390px, 768px, 1024px and 1440px. Confirm no clipped text, overflow or overlapping content; test keyboard-only interaction.
7. Provide README with project structure, commands, deployment guidance, email setup and remaining business approvals. Deliver the complete app and report only tests actually run.

### Final instruction to Google AI Studio

Build the entire website now. Prioritise clean implementation, visual quality, accurate content, fast loading and lead conversion. Do not stop after generating the homepage or a plan. Use the supplied reference screenshots when available, but create an original Lonkatech identity. Do not invent unsupported commercial claims. Keep all four pages consistent and functional.

### Pre-launch approval checklist

- [ ] Approved Lonkatech logo, brand colours and genuine imagery.
- [ ] Confirmed service portfolio, package configurations, terms and pricing if applicable.
- [ ] Activated domain email addresses and verified delivery.
- [ ] Confirmed office details, telephone number and business hours if these are to be published.
- [ ] Approved privacy notice and legal/compliance review; configured backend if required.
- [ ] Production hosting, DNS, HTTPS, redirects and deployment verification.
- [ ] Actual accessibility, SEO, performance and form testing completed.
