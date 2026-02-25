# B2B Portfolio Website — Execution-Ready Blueprint

> **Purpose:** A complete, prioritized build plan for a personal "digital storefront" website that positions your projects as premium services for businesses. Covers strategy → UX → content → design → development → deployment → SEO → security.

---

## Table of Contents

1. [Positioning & Strategy](#1-positioning--strategy)
2. [Site Architecture](#2-site-architecture)
3. [Work Methodology — Service Phases](#3-work-methodology--service-phases)
4. [Visual Identity & Design System](#4-visual-identity--design-system)
5. [Animations & Motion](#5-animations--motion)
6. [Case Studies Template](#6-case-studies-template)
7. [Trust & Conversion](#7-trust--conversion)
8. [Deployment Plan](#8-deployment-plan)
9. [SEO Plan](#9-seo-plan)
10. [Security & Protocols](#10-security--protocols)
11. [Implementation Milestones](#11-implementation-milestones)

---

## 1. Positioning & Strategy

### Target Buyer

| Attribute | Detail |
|---|---|
| **Who** | Founders, CTOs, product owners, and marketing leads at SMBs & mid-market companies (10–500 employees) |
| **Industries** | SaaS, health-tech, fintech, e-commerce, professional services |
| **Pain** | Need a reliable technical partner who delivers quality, on-time, and communicates clearly |
| **Budget range** | €3 000–€30 000 per project (or retainer €1 500–€5 000/mo) |

### Offer

**"I design and build high-performance web applications that drive measurable business outcomes — from strategy to launch and beyond."**

Core services:
- Full-stack web application development (Next.js / React)
- UI/UX design & design systems
- Performance optimization & technical audits
- Ongoing development retainers

### Differentiators

1. **Structured methodology** — every engagement follows clear phases with defined deliverables, so there are no surprises.
2. **Full-stack ownership** — strategy, design, development, and deployment handled by one person → zero hand-off friction.
3. **Measurable results** — every case study ties work to KPIs (load time, conversion rate, revenue impact).
4. **Transparent process** — clients see progress in real-time via shared project boards and weekly updates.

### Primary CTA

> **"Book a Free Strategy Call"** → Calendly-style booking widget (above-the-fold on homepage + sticky in nav).

Secondary CTAs: "See My Work" (scrolls to case studies), "Download My Process Guide" (lead magnet for content marketing).

---

## 2. Site Architecture

### Sitemap

```
/                       → Home (hero + value prop + featured work + process overview + social proof + CTA)
/work                   → Case Studies index (filterable grid)
/work/[slug]            → Individual Case Study page
/services               → Services overview (phases, deliverables, pricing approach)
/about                  → About me, stack, values, working style
/blog                   → Articles index (SEO content hub) [V2]
/blog/[slug]            → Article page [V2]
/contact                → Contact form + booking widget
/privacy                → Privacy Policy
/terms                  → Terms of Service
/sitemap.xml            → XML sitemap (auto-generated)
/robots.txt             → Crawl directives
```

### Navigation

| Element | Content |
|---|---|
| **Main nav (desktop)** | Work · Services · About · Blog [V2] · **Book a Call** (accent button) |
| **Main nav (mobile)** | Hamburger → same items, CTA button pinned at bottom |
| **Footer** | Quick links · Social icons (GitHub, LinkedIn) · Legal (Privacy, Terms) · © year |

### Conversion-Oriented Layout Rules

- **Every page** ends with a CTA section ("Ready to start? Book a free call.").
- **Homepage** uses a single-scroll narrative: Hero → Problem/Solution → Featured Work (3 projects) → Process Overview → Testimonials → Final CTA.
- **Case study pages** end with "Next Project" navigation + CTA.
- **Services page** ends with pricing approach + CTA.

---

## 3. Work Methodology — Service Phases

Present on the `/services` page and summarized on the homepage. Each phase is a distinct, clearly differentiated block.

---

### Phase 1 — Discovery

| Attribute | Detail |
|---|---|
| **Objective** | Understand the business, users, goals, and constraints |
| **Deliverables** | Discovery brief, competitive audit, user persona summaries, requirement matrix |
| **Timeline** | 3–5 business days |
| **Acceptance criteria** | Client signs off on the Discovery Brief; all requirements documented and prioritized |

---

### Phase 2 — Strategy

| Attribute | Detail |
|---|---|
| **Objective** | Define the solution architecture, information architecture, and technical approach |
| **Deliverables** | Technical spec, sitemap/IA diagram, wireframes (low-fi), project roadmap with milestones |
| **Timeline** | 5–7 business days |
| **Acceptance criteria** | Client approves wireframes and technical spec; roadmap agreed upon with scope locked |

---

### Phase 3 — Design

| Attribute | Detail |
|---|---|
| **Objective** | Create a visual identity and all UI screens at high fidelity |
| **Deliverables** | Design system (typography, color, spacing, components), high-fi mockups (desktop + mobile), interactive prototype |
| **Timeline** | 7–10 business days |
| **Acceptance criteria** | Client approves final mockups with ≤ 2 revision rounds; design system documented |

---

### Phase 4 — Development

| Attribute | Detail |
|---|---|
| **Objective** | Build the production application |
| **Deliverables** | Working application (staging), codebase (GitHub), test coverage report, accessibility audit |
| **Timeline** | 15–30 business days (varies with scope) |
| **Acceptance criteria** | All features match approved mockups; ≥ 90 Lighthouse performance score; 0 critical bugs; ≥ 80% test coverage |

---

### Phase 5 — Launch

| Attribute | Detail |
|---|---|
| **Objective** | Deploy to production and verify everything works |
| **Deliverables** | Production deployment, DNS/SSL configuration, analytics setup, go-live QA checklist completed |
| **Timeline** | 2–3 business days |
| **Acceptance criteria** | Site live, SSL valid, analytics tracking confirmed, Core Web Vitals all green, 301 redirects in place |

---

### Phase 6 — Optimization & Support

| Attribute | Detail |
|---|---|
| **Objective** | Monitor performance, iterate based on data, provide ongoing support |
| **Deliverables** | Monthly performance reports, A/B test results, bug fixes, feature iterations |
| **Timeline** | Ongoing (retainer or per-sprint) |
| **Acceptance criteria** | KPIs trending positively month-over-month; SLA response times met |

---

## 4. Visual Identity & Design System

### Typography

| Role | Font | Weight | Size (desktop) |
|---|---|---|---|
| **Headings** | Inter or Outfit (Google Fonts) | 600–700 | H1: 56px, H2: 40px, H3: 28px, H4: 22px |
| **Body** | Inter | 400 | 16–18px, line-height 1.6 |
| **Mono/code** | JetBrains Mono | 400 | 14px |
| **Accent/labels** | Inter | 500 | 13–14px, uppercase tracking 0.05em |

### Color Palette

| Token | Light mode | Dark mode | Usage |
|---|---|---|---|
| `--bg-primary` | `#FAFAFA` | `#0A0A0F` | Page background |
| `--bg-surface` | `#FFFFFF` | `#13131A` | Cards, sections |
| `--text-primary` | `#111111` | `#F0F0F5` | Headings, body |
| `--text-secondary` | `#555555` | `#9999AA` | Captions, labels |
| `--accent` | `#2563EB` | `#3B82F6` | CTAs, links, highlights |
| `--accent-hover` | `#1D4ED8` | `#60A5FA` | Hover states |
| `--border` | `#E5E5EA` | `#2A2A35` | Dividers, card borders |
| `--success` | `#16A34A` | `#22C55E` | Positive metrics |

### Spacing Scale

Use an 8px base grid: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`.

### Component Library (key components)

- **Button** — Primary (filled accent), Secondary (outlined), Ghost (text only). Sizes: sm / md / lg.
- **Card** — Project card (thumbnail, title, tags, arrow), Testimonial card, Phase card.
- **Section** — Max-width 1200px, horizontal padding 24px (mobile) / 64px (desktop), vertical padding 96px.
- **Badge** — Tech stack tags, status labels.
- **Nav** — Sticky, blurred background (`backdrop-filter: blur(12px)`), collapses to hamburger at ≤768px.
- **Footer** — 3-column layout, collapses to stacked on mobile.
- **Form** — Labeled inputs, floating labels or stacked, validation states.

### Layout Principles

1. **Whitespace-first** — generous padding; let content breathe.
2. **Visual hierarchy** — large headings, smaller supporting text, accent on CTAs.
3. **Consistency** — every page follows the same grid, spacing, and typographic rules.
4. **Dark mode** — toggle in nav; respects `prefers-color-scheme` on first visit.

---

## 5. Animations & Motion

### Principles

1. **Purpose over decoration** — every animation communicates state, guides attention, or improves spatial orientation.
2. **Performance budget** — animations must not cause layout shifts or drop below 60fps.
3. **Accessibility** — all animations respect `prefers-reduced-motion: reduce` (disable or replace with opacity-only transitions).

### Catalog

| Animation | Trigger | Implementation | Duration |
|---|---|---|---|
| **Scroll reveal** | Element enters viewport | `IntersectionObserver` + CSS `opacity/translateY` | 400–600ms, `ease-out` |
| **Stagger reveal** | List/grid enters viewport | Each child delays by 80–120ms | 400ms per item |
| **Hero text entrance** | Page load | CSS `@keyframes` — fade-up + slight blur clear | 800ms total |
| **Button hover** | `:hover` / `:focus-visible` | `transform: scale(1.03)` + background transition | 200ms |
| **Card hover** | `:hover` | Subtle `translateY(-4px)` + shadow increase | 250ms |
| **Nav background** | Scroll past hero | Toggle `backdrop-filter` + border-bottom via `scroll` event | 200ms |
| **Page transitions** | Route change | Fade out (200ms) → fade in (300ms), or use `View Transitions API` | 500ms total |
| **Phase timeline** | Scroll | Each phase node activates sequentially as user scrolls | 300ms per node |
| **Counter/metric** | Enters viewport | Count-up animation (e.g., "150+ projects") | 1.5s, `ease-out` |
| **Cursor/parallax** | Mouse move (desktop only) | Subtle parallax on hero graphic (`transform: translate`) | Continuous, throttled |

### Motion Rules

- Max **3 simultaneous animations** visible at any time.
- No animation on elements **below the fold** until they enter the viewport.
- All transition durations between **150ms–800ms** (no slow, distracting effects).
- Use `will-change` sparingly and remove after animation completes.
- **Test with** `prefers-reduced-motion` enabled — the site must be fully usable with zero motion.

---

## 6. Case Studies Template

Each case study page (`/work/[slug]`) follows this structure:

### Structure

```
1. Hero
   - Project title
   - One-line summary
   - Hero image/screenshot
   - Tags: industry, tech stack, timeline

2. The Problem
   - Business context
   - Pain points / challenges
   - What was at stake (business impact)

3. The Approach
   - Strategy rationale
   - Why this tech stack / approach was chosen
   - Constraints considered

4. Phases Executed (map to methodology)
   - Phase → what was done → key decisions
   - Use a visual timeline or step-by-step layout

5. Deliverables
   - Screenshots / interactive demos
   - Design system highlights
   - Technical architecture diagram (if relevant)

6. Measurable Outcomes
   - Before vs. After metrics (table or stat cards)
   - Examples: load time ↓62%, conversion ↑34%, revenue +€50K/yr
   - Timeframe of measurement

7. Testimonial / Social Proof
   - Client quote (photo + name + role + company)
   - Optional: link to live project

8. CTA
   - "Want similar results? Book a call."
   - Next/Previous case study navigation
```

### Writing Guidelines

- **Lead with the outcome** in the project summary.
- **Quantify everything** — avoid vague claims like "improved performance."
- **Use the client's language** — mirror the terminology they would use.
- **Keep it scannable** — bold key metrics, use short paragraphs, plenty of visuals.
- **Aim for 800–1 200 words** per case study (good for SEO without being bloated).

---

## 7. Trust & Conversion

### Social Proof Elements

| Element | Placement | Details |
|---|---|---|
| **Client logos** | Homepage (below hero) | Grayscale logo strip, hover → color. 5–8 logos. |
| **Testimonial cards** | Homepage + case study pages | Photo, name, role, company, 2–3 sentence quote |
| **Metrics bar** | Homepage | "X+ projects · Y+ years · Z% client retention" (count-up animation) |
| **GitHub activity** | About page | Show recent open-source contributions or commit graph |
| **Certifications/badges** | About page / footer | Any relevant certs (AWS, Google, etc.) |

### Process Transparency

- Services page shows the full 6-phase methodology (section 3).
- Each phase includes deliverables and acceptance criteria → client knows exactly what they get.
- Optionally link to a public Notion/Linear board template to show how projects are tracked.

### Pricing Approach

Present on `/services`:

| Model | Best for | Structure |
|---|---|---|
| **Fixed-price project** | Well-defined scope (landing pages, MVPs) | Price range per tier (e.g., Starter / Growth / Enterprise) or "starting at €X" |
| **Monthly retainer** | Ongoing development, optimization, support | €X/mo for Y hours, rollover policy stated |
| **Discovery sprint** | Clients unsure about scope | Fixed fee (e.g., €1 500) for a 1-week discovery phase |

> **Note:** Do not publish exact prices if you prefer to qualify leads first. Instead use "Starting at €X" or "Let's discuss your project" with the CTA.

### Lead Capture

1. **Primary:** Calendly-style booking embed (on `/contact` and as a modal triggered from CTA buttons).
2. **Secondary:** Contact form with fields: Name, Email, Company, Project Description (textarea), Budget Range (dropdown: < €5K / €5–10K / €10–25K / > €25K).
3. **Optional lead magnet:** "Download My Project Planning Checklist" → email capture → drip sequence.

### CTA Placement Rules

- **Hero section** — primary CTA button.
- **After case studies grid** — "Let's build something together."
- **End of every content page** — full-width CTA banner.
- **Sticky nav** — CTA button always visible on desktop.
- **Exit intent** (V2) — modal with lead magnet offer.

---

## 8. Deployment Plan

### Tech Stack for the portfolio site itself

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | Next.js 14+ (App Router) | SSR/SSG for SEO, React ecosystem, image optimization built in |
| **Styling** | Vanilla CSS (custom properties) | Full control, no build dependency, matches design system tokens |
| **Hosting** | Vercel | Zero-config Next.js deployment, edge network, preview deployments |
| **Domain** | Custom domain (e.g., `ivandev.com`) | Purchase via Namecheap, Cloudflare Registrar, or Google Domains |
| **DNS** | Cloudflare (free tier) or Vercel DNS | Fast propagation, DDoS protection, analytics |
| **SSL/TLS** | Auto-provisioned by Vercel (Let's Encrypt) | HTTPS enforced, auto-renewal |
| **CDN** | Vercel Edge Network (included) | Global edge caching for static assets |
| **CMS (V2)** | Notion API, Contentlayer, or MDX files | For blog content; MDX for V1 simplicity |
| **Analytics** | Plausible or Umami (privacy-friendly) | No cookie banner needed, GDPR-compliant |
| **Forms** | Custom API route + email notification (Resend) | No third-party form dependency |
| **Monitoring** | Vercel Analytics + Sentry (free tier) | Core Web Vitals + error tracking |

### Environments

| Environment | URL | Purpose |
|---|---|---|
| **Local dev** | `localhost:3000` | Development |
| **Preview** | `*.vercel.app` (auto per PR) | Stakeholder review, QA |
| **Production** | `yourdomain.com` | Live site |

### Deployment Flow

```
Code push → GitHub → Vercel auto-build →
  ├─ PR branch → Preview deployment (unique URL)
  └─ main branch → Production deployment
```

### Rollback Strategy

1. Vercel keeps **every deployment** as an immutable snapshot.
2. Rollback = instant re-promotion of a previous deployment from the Vercel dashboard.
3. **Zero-downtime** — new deployment only goes live after successful build.

### Go-Live Checklist

```
[ ] Domain purchased and DNS configured (A / CNAME records pointing to Vercel)
[ ] SSL certificate active and HTTPS enforced (automatic on Vercel)
[ ] Environment variables set in Vercel dashboard (API keys, form secrets)
[ ] Production build passes locally (`npm run build` — no errors)
[ ] All pages render correctly on preview deployment
[ ] Favicon, og:image, and apple-touch-icon set
[ ] Meta titles and descriptions set for every page
[ ] Open Graph and Twitter Card meta tags verified (use ogimage.dev or metatags.io)
[ ] sitemap.xml accessible at /sitemap.xml
[ ] robots.txt allows indexing (remove any `Disallow: /` from staging)
[ ] Structured data validated (Google Rich Results Test)
[ ] Analytics script installed and tracking confirmed
[ ] Contact form tested end-to-end (submission → email received)
[ ] Booking widget tested (Calendly or Cal.com link works)
[ ] 404 page styled and functional
[ ] Redirect rules in place (if migrating from old site)
[ ] Lighthouse audit: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95
[ ] Cross-browser testing: Chrome, Firefox, Safari, Edge (latest)
[ ] Mobile testing: iOS Safari, Android Chrome
[ ] Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
[ ] Security headers configured (see Section 10)
[ ] Privacy Policy and Terms pages published
[ ] Cookie consent banner (only if using cookies — skip if using Plausible/Umami)
[ ] Backup: ensure GitHub repo is private + has branch protection on main
[ ] Submit sitemap to Google Search Console
[ ] Submit site to Bing Webmaster Tools
[ ] Social media profiles link to new domain
[ ] DNS propagation verified (whatsmydns.net)
```

---

## 9. SEO Plan

### Keyword Strategy

#### Primary Keywords (service-focused)

| Keyword cluster | Example terms | Target page |
|---|---|---|
| **Web development services** | freelance web developer, hire full-stack developer, custom web app development | `/services`, `/` |
| **Portfolio / case studies** | web development portfolio, SaaS development case study | `/work`, `/work/[slug]` |
| **Industry-specific** | fintech web developer, healthcare app development, e-commerce developer | `/work/[slug]` (tagged), blog posts |
| **Process/methodology** | web development process, how to build a web app | `/services`, blog |

#### Long-tail Keywords (blog content, V2)

- "How much does a custom web app cost"
- "Next.js vs React for SaaS"
- "Web app development process step by step"
- "How to choose a freelance developer"

### Information Architecture for SEO

```
Homepage (primary keyword: "[your name] — full-stack web developer")
├── /services (cluster: web development services)
├── /work (cluster: portfolio, case studies)
│   ├── /work/project-1 (long-tail: "[industry] web app case study")
│   └── /work/project-2
├── /about (branded: "[your name] developer")
├── /blog [V2] (content hub: educational + thought leadership)
│   ├── /blog/article-1
│   └── /blog/article-2
└── /contact (conversion page)
```

### Internal Linking Rules

1. **Homepage** links to top 3 case studies + services page.
2. **Each case study** links to services page ("See my process") and to the next case study.
3. **Services page** links to relevant case studies per phase ("See this in action → /work/project-x").
4. **Blog posts** (V2) link to service pages and case studies as natural references.
5. Use **descriptive anchor text** — avoid "click here."

### Technical SEO

#### Titles & Meta

| Page | Title template | Meta description |
|---|---|---|
| Home | `[Name] — Full-Stack Developer · Building Web Apps That Drive Results` | `I design and develop high-performance web applications for businesses. Explore my work and let's build something great.` |
| Services | `Services — [Name] · Web Development, Design & Strategy` | `From discovery to launch: see my structured process for building web applications that convert.` |
| Work | `Work — [Name] · Selected Projects & Case Studies` | `Case studies with measurable results. See how I've helped businesses improve performance, conversion, and revenue.` |
| Case Study | `[Project Name] — [Result] · [Name]` | `[One-line summary of the project and its key result.]` |
| About | `About [Name] — Full-Stack Developer & Designer` | `[Brief bio + differentiator.]` |
| Contact | `Contact [Name] — Let's Build Something Together` | `Book a free strategy call or send a message. I'll respond within 24 hours.` |

#### Heading Structure

- **One `<h1>` per page** — matches the page's primary keyword.
- `<h2>` for major sections; `<h3>` for subsections.
- No skipping levels (h1 → h3).

#### Schema Markup (JSON-LD)

| Schema type | Page | Purpose |
|---|---|---|
| `Person` | Home, About | Identify you as the site owner |
| `ProfessionalService` | Services | Mark up your service offerings |
| `CreativeWork` / `WebApplication` | Case study pages | Structured data for projects |
| `BreadcrumbList` | All pages | Navigation breadcrumbs |
| `FAQPage` | Services (if FAQ section exists) | Rich snippet opportunity |
| `Article` | Blog posts (V2) | Blog rich snippets |
| `WebSite` + `SearchAction` | Home | Sitelinks searchbox |

#### Sitemap & Robots

**`/sitemap.xml`** — auto-generated by Next.js (`next-sitemap` package or App Router metadata API). Include all public pages, exclude `/api/*`.

**`/robots.txt`**:
```
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://yourdomain.com/sitemap.xml
```

#### Canonicals

- Self-referencing canonical on every page: `<link rel="canonical" href="https://yourdomain.com/[path]" />`.
- If blog posts are syndicated elsewhere, canonical points back to your site.

#### Hreflang

- Not needed unless you create content in multiple languages. If Spanish + English: add `hreflang="es"` and `hreflang="en"` with `x-default`.

#### Image Optimization

- Use Next.js `<Image>` component for automatic WebP/AVIF conversion, lazy loading, and responsive `srcset`.
- Every image must have a descriptive `alt` attribute.
- Hero images: preloaded (`priority` prop in Next.js).
- Max image file size: 200KB for thumbnails, 500KB for hero/full-width.

#### Core Web Vitals Targets

| Metric | Target | How |
|---|---|---|
| **LCP** | < 2.5s | Preload hero image, SSR/SSG, font `display: swap` |
| **FID / INP** | < 100ms / < 200ms | Minimize JS bundles, code-split per route |
| **CLS** | < 0.1 | Set explicit dimensions on images/embeds, avoid layout shifts from fonts |

### Content SEO

#### Landing Page Copy Outline (Homepage)

```
Hero:
  Headline: "[Outcome-driven statement — e.g., 'Web Applications That Drive Real Business Growth']"
  Subheadline: "I design and develop high-performance apps for ambitious businesses."
  CTA: "Book a Free Strategy Call"

Value Proposition (3-column):
  1. Strategy-first approach
  2. Full-stack execution
  3. Measurable outcomes

Featured Work (3 projects):
  - Visual card for each → link to case study

Process Overview:
  - Simplified 6-phase timeline (linked to /services)

Social Proof:
  - Client logos + testimonial carousel + metrics bar

Final CTA:
  - "Ready to start? Let's build something together."
  - Book a call button + contact form link
```

#### Case Study Writing Guidelines

1. **Title format:** `[Action/Result] for [Client/Industry]` — e.g., "Reduced Load Time by 62% for a Fintech Startup"
2. **Structure:** Follow the template in Section 6.
3. **Word count:** 800–1 200 words.
4. **Keywords:** Include industry + service keywords naturally.
5. **Visuals:** Minimum 3 images (hero, process, results).
6. **Internal links:** Link to services page + related case studies.

#### Blog Content Plan (V2)

| Content type | Frequency | Purpose | Example titles |
|---|---|---|---|
| **Process deep-dive** | 1/month | Showcase expertise, rank for long-tail | "My 6-Phase Web Development Process Explained" |
| **Technical tutorial** | 1–2/month | Attract developer traffic, build authority | "How I Optimized a Next.js App for 98 Lighthouse Score" |
| **Industry insight** | 1/month | Attract target buyers | "What CTOs Should Know Before Hiring a Freelance Developer" |
| **Project behind-the-scenes** | Per project | Support case studies | "Building [Project]: Architecture Decisions and Trade-offs" |

---

## 10. Security & Protocols

### HTTPS

- Enforced by default on Vercel (auto-redirect HTTP → HTTPS).
- TLS 1.2+ minimum; TLS 1.3 preferred (Vercel handles this).

### Security Headers

Configure via `next.config.js` `headers()` or `vercel.json`:

```javascript
// next.config.js
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'Content-Security-Policy',
          value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://plausible.io; frame-src https://calendly.com https://cal.com; base-uri 'self'; form-action 'self';"
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-Frame-Options',
          value: 'DENY'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin'
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
        },
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        }
      ]
    }
  ];
}
```

### Form Security

| Measure | Implementation |
|---|---|
| **Server-side validation** | Validate all inputs in API route (zod or similar schema validation) |
| **Honeypot field** | Hidden field — if filled, reject submission (bot trap) |
| **Rate limiting** | Limit `/api/contact` to 5 requests per IP per minute (use `@vercel/edge` or `upstash/ratelimit`) |
| **CSRF protection** | Use `SameSite=Strict` cookies; for stateless forms, a double-submit cookie pattern or reCAPTCHA v3 |
| **Spam protection** | Honeypot (primary) + optional reCAPTCHA v3 or Turnstile (Cloudflare) as fallback |
| **Input sanitization** | Sanitize all user input before storing or sending via email (prevent XSS in email templates) |

### Secrets Management

- **Never commit secrets** to the repository.
- Store all API keys and sensitive config in **Vercel environment variables** (encrypted at rest).
- Use `.env.local` for local development — listed in `.gitignore`.
- Rotate keys if exposed; use read-only keys where possible.

### Dependency Hygiene

- Run `npm audit` on every build (add to CI pipeline).
- Enable **Dependabot** (GitHub) for automated dependency update PRs.
- Pin major versions in `package.json` to avoid breaking changes.
- Review and merge dependency updates at least monthly.

### Backups

- **Code:** GitHub repository with branch protection on `main` (require PR approval, no force pushes).
- **Content:** If using a CMS, ensure automated backups (Notion has version history; for MDX, it's in Git).
- **Form submissions:** Forward submissions to email + optionally log to a database or Airtable.

### Monitoring & Vulnerability Scanning

| Tool | Purpose | Tier |
|---|---|---|
| **Vercel Analytics** | Core Web Vitals, traffic | Free |
| **Sentry** | Error tracking, crash reports | Free tier |
| **Mozilla Observatory** | Security header grading | Free (manual scan) |
| **Lighthouse CI** | Automated performance/accessibility/SEO audit per PR | Free (GitHub Action) |
| **Snyk / npm audit** | Dependency vulnerability scanning | Free tier |

### Privacy & Compliance

#### Cookie Consent

- **If using Plausible or Umami:** No cookies → no consent banner needed.
- **If using Google Analytics (not recommended):** Implement a cookie consent banner (e.g., `cookie-consent` or custom minimal banner). Default = no tracking until consent.

#### GDPR-Friendly Tracking

| Tool | Cookies? | GDPR-friendly? | Notes |
|---|---|---|---|
| **Plausible** | No | ✅ Yes | EU-hosted option available |
| **Umami** | No | ✅ Yes | Self-hostable |
| **Fathom** | No | ✅ Yes | Paid |
| **Google Analytics** | Yes | ⚠️ Requires consent | Avoid if possible |

#### Privacy Policy Checklist

```
[ ] What data is collected (form submissions, analytics)
[ ] How data is used
[ ] Third-party services used (analytics, email, booking widget)
[ ] Data retention period
[ ] User rights (access, deletion, correction)
[ ] Contact information for data inquiries
[ ] Cookie usage (if any)
[ ] Last updated date
```

#### Terms of Service Checklist

```
[ ] Intellectual property rights
[ ] Limitation of liability
[ ] Acceptable use
[ ] Governing law / jurisdiction
[ ] Contact information
[ ] Last updated date
```

### Accessibility (WCAG 2.1 AA)

| Area | Requirement |
|---|---|
| **Color contrast** | Minimum 4.5:1 for body text, 3:1 for large text |
| **Keyboard navigation** | All interactive elements focusable and operable via keyboard |
| **Focus indicators** | Visible focus ring on all interactive elements (`:focus-visible`) |
| **Alt text** | Every `<img>` has descriptive alt text (or `alt=""` for decorative) |
| **Semantic HTML** | Use `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>` correctly |
| **Aria labels** | Label icons, hamburger menu, external links |
| **Reduced motion** | `prefers-reduced-motion` respected (Section 5) |
| **Form labels** | Every input has an associated `<label>` |
| **Error messages** | Form errors announced to screen readers (`aria-live`, `aria-describedby`) |
| **Skip navigation** | "Skip to main content" link at top of page |

---

## 11. Implementation Milestones

### MVP (2–3 weeks)

**Goal:** Live site with core pages, ready to send to potential clients.

| Task | Estimate |
|---|---|
| Project setup (Next.js, CSS, Git, Vercel) | 0.5 days |
| Design system implementation (tokens, base components) | 1–2 days |
| Homepage (hero, value prop, featured work, process, testimonials, CTA) | 2–3 days |
| Services page (6 phases, pricing approach, CTA) | 1–2 days |
| Case studies index + 2 case study pages | 2–3 days |
| About page | 0.5–1 day |
| Contact page (form + booking widget embed) | 1 day |
| Privacy Policy + Terms pages | 0.5 day |
| Navigation + footer + responsive layout | 1 day |
| Dark mode toggle | 0.5 day |
| SEO fundamentals (meta, sitemap, robots, schema) | 1 day |
| Security headers + form validation | 0.5 day |
| Deployment + DNS + SSL + go-live checklist | 0.5 day |

**Acceptance criteria:**
- [ ] All pages render and are responsive (mobile + desktop)
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [ ] Contact form works end-to-end
- [ ] HTTPS enforced, security headers pass Mozilla Observatory B+ or higher
- [ ] Sitemap and robots.txt live
- [ ] Schema markup validated
- [ ] Analytics tracking confirmed
- [ ] Dark mode functional

---

### V1 (+ 1–2 weeks after MVP)

**Goal:** Polish, animations, additional case studies, and optimized conversion flow.

| Task | Estimate |
|---|---|
| Scroll reveal animations (hero, sections, cards) | 1 day |
| Stagger animations (project grid, phase timeline) | 0.5 day |
| Page transitions (View Transitions API or fade) | 0.5 day |
| Hover microinteractions (buttons, cards, nav) | 0.5 day |
| Counter/metric count-up animation | 0.5 day |
| `prefers-reduced-motion` support audit | 0.5 day |
| 2 more case studies | 1–2 days |
| Testimonial carousel / section polish | 0.5 day |
| Open Graph images (auto-generated or designed per page) | 0.5 day |
| Cross-browser + cross-device testing pass | 0.5 day |
| Lighthouse CI GitHub Action setup | 0.5 day |
| Google Search Console + Bing Webmaster setup | 0.5 day |

**Acceptance criteria:**
- [ ] All animations smooth at 60fps
- [ ] Reduced motion mode fully functional
- [ ] ≥ 4 case studies live
- [ ] OG images display correctly on all social platforms
- [ ] Lighthouse CI runs on every PR
- [ ] Search Console showing indexed pages

---

### V2 (+ 2–4 weeks after V1)

**Goal:** Content marketing engine + advanced conversion features.

| Task | Estimate |
|---|---|
| Blog setup (MDX or CMS integration) | 1–2 days |
| Blog index page + article template | 1 day |
| Write first 3–4 blog posts | 3–5 days (content) |
| RSS feed | 0.5 day |
| Lead magnet (downloadable PDF + email capture) | 1 day |
| Exit intent popup (optional) | 0.5 day |
| A/B testing infrastructure (optional) | 1 day |
| Performance optimization pass (bundle analysis, image audit) | 1 day |
| Advanced schema markup (FAQ, HowTo) | 0.5 day |
| Multilingual setup with hreflang (if needed) | 2–3 days |

**Acceptance criteria:**
- [ ] Blog live with ≥ 3 published posts
- [ ] Blog posts ranking in Google within 4–6 weeks
- [ ] Lead magnet capturing emails
- [ ] RSS feed valid
- [ ] Bundle size < 200KB first load JS
- [ ] No new Lighthouse regressions

---

## Self-Check

- [x] **(a) Deployment plan** — Section 8 ✅
- [x] **(b) SEO plan** — Section 9 ✅
- [x] **(c) Security/protocol checklist** — Section 10 ✅
- [x] **(d) Phased work methodology** — Section 3 ✅
- [x] **(e) Go-live checklist** — Section 8 ✅
