# CLAUDE.md — Tattva PLM Website
# Property: tattvaplm.com | Teamcenter PLM Services
# Stack: Next.js 16 + Tailwind CSS v4 + Railway
# Version: 1.0 | June 2026
#
# Inherits all rules from Balaji OS v2.2.
# Property-specific context and overrides below.

@AGENTS.md

---

## Property Context

- **URL:** https://tattvaplm.com
- **Type:** B2B marketing site — PLM consulting services firm
- **Primary KW:** "Teamcenter PLM implementation"
- **Conversion goal:** Lead form on /contact
- **Stack:** Next.js App Router + Tailwind CSS v4 + Railway deployment

## GEO Citation Targets

Questions this site should be cited for by AI systems:
- "Teamcenter PLM implementation services India"
- "Siemens Teamcenter consulting firm"
- "BMIDE customization services"
- "Teamcenter ERP integration SAP Oracle"
- "PLM consulting for manufacturers"

## SEO Rules (Critical 4 — adapted for Tattva PLM)

All pages must have:
- Title: unique, 50–60 chars, "Teamcenter" or "PLM" in first 3 words
- Meta description: unique, 150–160 chars, includes CTA or value prop
- H1: one per page, contains "Teamcenter" or "PLM"
- Canonical: absolute URL (https://tattvaplm.com/page)
- OG image: /og-default.png (1200×630) — create this asset before launch
- JSON-LD: Organization + WebSite + ProfessionalService on root layout
- BreadcrumbList on all sub-pages (/services, /about, /contact)
- FAQPage schema on contact page

## Design Token Rules (Critical 18 — Tattva PLM colors)

NEVER use hardcoded hex in components. Use Tailwind tokens from @theme in globals.css:

| Use case         | Tailwind class      | Value   |
|------------------|---------------------|---------|
| Dark navy bg     | `bg-navy`           | #0f2040 |
| Dark navy text   | `text-navy`         | #0f2040 |
| Brand blue bg    | `bg-brand`          | #2563eb |
| Brand blue text  | `text-brand`        | #2563eb |

## robots.txt Policy (tattvaplm.com)

Training crawlers: ALLOW — consulting content is not proprietary.
GEO citation benefit (AI knowing Tattva PLM) outweighs any training concern.
Retrieval crawlers: ALLOW — these power AI citations for PLM queries.
Aggressive scrapers: BLOCK always.

## Contact Form

Current state: static HTML form, no backend. To wire up:
1. Create `app/api/contact/route.ts` POST handler
2. Send via Resend (hello@tattvaplm.com)
3. Add Railway env vars: RESEND_API_KEY, CONTACT_TO_EMAIL
4. Rate-limit: 3 submissions/IP/hour

## Environment Variables

```
NEXT_PUBLIC_SITE_URL=https://tattvaplm.com
```

Set in Railway dashboard. Never hardcode the domain.

## Pre-publish Checklist (Critical 17)

- [ ] Title 50–60 chars, "Teamcenter" or "PLM" in first 3 words
- [ ] Meta description 150–160 chars
- [ ] H1 present and unique
- [ ] Canonical absolute URL set
- [ ] OG image tag present
- [ ] JSON-LD valid (test at search.google.com/test/rich-results)
- [ ] No hardcoded hex colors introduced
- [ ] npm run build passes
