# CV Maker for Mongolian Users

## Project Goal

Build a production-ready CV maker for Mongolian users where people can create professional CVs, preview them, and pay to download or unlock premium templates.

This is not only a portfolio project. The goal is to launch a real online business that can earn revenue from CV downloads, premium templates, and future career tools.

## Business Goal

- Help Mongolian users create high-quality CVs quickly.
- Build trust with a clean, reliable, Mongolian-first user experience.
- Convert free users into paying customers.
- Support secure payments and dependable PDF delivery.
- Launch with a focused product, then improve based on real customer behavior.

## Target Users

- Students and fresh graduates
- Job seekers
- Professionals changing jobs
- People applying to Mongolian companies
- People applying abroad who need English CVs

## MVP Scope

The first production version should help users create a polished CV quickly and pay successfully when they want to download or unlock premium value.

- Mongolian-first UI
- Template chooser
- CV form editor
- Live CV preview
- 2-3 Mongolian-friendly CV templates
- PDF download after payment or account entitlement
- User accounts
- Saved CV dashboard
- Payment flow
- Order and payment history
- Email receipt or payment confirmation
- Basic admin view for users, CVs, orders, and failed payments
- Responsive desktop and mobile layout

## Recommended Tech Stack

- Frontend / App: Next.js, React, TypeScript
- Styling: Tailwind CSS
- Database: Supabase Postgres
- Authentication: Supabase Auth
- File Storage: Supabase Storage
- PDF Export: server-side HTML-to-PDF rendering for reliable production output
- Hosting: Vercel
- End-to-End Testing: Playwright
- Analytics: PostHog or Vercel Analytics
- Error Tracking: Sentry
- Payments: Stripe for international cards, plus a Mongolian payment provider when available

## Production Priorities

For a paid CV product, the most important areas are:

- Reliability: users must receive the CV they paid for.
- Trust: the app should look professional, fast, and stable.
- Security: private CV data must be protected.
- Payment correctness: every successful payment must unlock the correct product.
- PDF quality: exported CVs must look exactly like the preview.
- Mobile usability: many users will create or pay from mobile.
- Support readiness: failed payment and failed export cases must be visible to admins.

## Architecture

```txt
Browser
  |
  | Next.js pages/components
  |
Next.js Server Actions / API routes
  |
Supabase
  |-- Auth
  |-- Postgres
  |-- Storage
```

CVs can be stored as JSON in Postgres. Templates render the CV from that JSON data.

Payment and export flow:

```txt
User creates CV
  |
Chooses free or premium download
  |
Payment checkout
  |
Payment webhook confirms success
  |
System creates order entitlement
  |
PDF export becomes available
```

Important rule:

> Never unlock paid downloads from the frontend alone. Only unlock after a trusted payment webhook confirms success on the server.

## Suggested Project Structure

```txt
cv-maker/
  app/
    page.tsx
    dashboard/
    editor/[cvId]/
    templates/
    login/
    register/
    checkout/
    api/
  components/
    editor/
    preview/
    templates/
    billing/
    ui/
    layout/
  lib/
    supabase/
    payments/
    pdf/
    validation/
    i18n/
    auth/
  types/
    cv.ts
    user.ts
    payment.ts
  db/
    migrations/
    seed/
  public/
    fonts/
    images/
  tests/
    e2e/
  docs/
    product-plan.md
    architecture.md
    launch-checklist.md
```

## Core Features

### CV Builder

- Personal information
- Work experience
- Education
- Skills
- Languages
- Certifications
- Projects
- References
- Photo upload

### Templates

- Simple corporate template
- Modern professional template
- Student / internship template
- Optional industry templates later for IT, banking, mining, education, and healthcare

### Export

- Download as PDF
- Print-friendly layout
- Paid download unlock
- DOCX export can be added later

For production, PDF generation should be deterministic. Avoid relying only on the browser print dialog if paid downloads depend on the result.

### Language Support

- Mongolian UI first
- English UI later
- Cyrillic text support
- Optional bilingual CV generation later

## Database Plan

Start with a practical schema that supports real payments.

```txt
profiles
- id
- full_name
- email
- created_at

cvs
- id
- user_id
- title
- language
- template_id
- data JSONB
- created_at
- updated_at

templates
- id
- name
- category
- preview_image
- is_premium

orders
- id
- user_id
- cv_id
- status
- amount
- currency
- provider
- provider_payment_id
- created_at
- paid_at

entitlements
- id
- user_id
- cv_id
- type
- expires_at
- created_at

exports
- id
- user_id
- cv_id
- order_id
- file_url
- format
- status
- created_at
```

Example CV JSON:

```json
{
  "personal": {},
  "experience": [],
  "education": [],
  "skills": [],
  "languages": [],
  "certifications": [],
  "projects": [],
  "references": []
}
```

## Infrastructure Plan

### Development

- GitHub repository
- Next.js local development server
- Supabase local project or hosted development project
- `.env.local` for local secrets
- ESLint and Prettier
- Playwright test setup

### Staging

- Vercel preview deployments from pull requests
- Separate Supabase staging project
- Seed data with sample Mongolian CVs
- Smoke tests before merging
- Test payment mode
- Test webhook flow
- Test PDF generation and download flow

### Production

- Vercel production deployment
- Supabase production project
- Custom domain
- Database backups
- Error monitoring with Sentry
- Product analytics
- Payment provider live mode
- Webhook monitoring
- Admin access controls
- Privacy policy and terms of service
- Customer support email

## Payment Strategy

Start with a simple monetization model:

- Free: create CV, preview CV, and save CV.
- Paid one-time download: pay once to download one CV as PDF.
- Premium template: pay to unlock selected premium templates.

Possible later models:

- Monthly subscription for unlimited CVs.
- Bundle: CV plus cover letter.
- Career package for students.
- Company or university partnerships.

Payment providers to research:

- Stripe for international card support.
- QPay or another Mongolian payment option for local users.
- SocialPay or bank transfer options if practical for the target market.

## Security And Privacy

CVs contain sensitive personal data. Production security is mandatory.

- Use Supabase Row Level Security on every user-owned table.
- Users can only read and update their own CVs.
- Service role keys must never be exposed to the browser.
- Store secrets only in environment variables.
- Validate all server inputs.
- Limit file upload types and sizes.
- Keep private files in protected storage buckets.
- Add a privacy policy before launch.
- Add account deletion or data deletion support.

## Quality Gates

Before production launch:

- User can register, log in, and log out.
- User can create and save a CV.
- User can preview a CV on desktop and mobile.
- User can pay successfully in test mode.
- Successful payment unlocks PDF download.
- Failed payment does not unlock download.
- Generated PDF matches the preview.
- Admin can see failed payments and failed exports.
- Basic analytics events are tracked.
- Error monitoring is active.
- Database backups are enabled.

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
SENTRY_DSN=
```

Later:

```env
OPENAI_API_KEY=
LOCAL_PAYMENT_PROVIDER_SECRET=
LOCAL_PAYMENT_WEBHOOK_SECRET=
```

## Database Setup

This project uses **Supabase Postgres** for the database and **Supabase Auth** for registration/login.

To make registration work:

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Run the SQL in `db/migrations/0001_initial_schema.sql` in the Supabase SQL editor or through Supabase migrations.
5. Start the app with `npm run dev`.

The register form uses `supabase.auth.signUp`. The migration creates a trigger so every new auth user also gets a row in `profiles`.

## MVP Build Order

1. Set up Next.js, Tailwind CSS, and TypeScript.
2. Create CV data types and sample CV JSON.
3. Build the CV editor form.
4. Build the live preview.
5. Add 2-3 Mongolian CV templates.
6. Add reliable PDF generation.
7. Add Supabase Auth.
8. Save CVs to Supabase.
9. Add saved CV dashboard.
10. Add payment checkout.
11. Add payment webhook verification.
12. Add paid download entitlement.
13. Add admin monitoring for orders and exports.
14. Add production analytics and error tracking.
15. Deploy to Vercel.

## Launch Checklist

- Production domain connected.
- Supabase production project configured.
- Row Level Security policies enabled and tested.
- Payment provider live keys configured.
- Payment webhooks tested.
- PDF export tested on desktop and mobile.
- Terms of service page added.
- Privacy policy page added.
- Support email added.
- Analytics installed.
- Error tracking installed.
- Backups enabled.
- First 20-50 users invited for feedback.

## Later Features

- AI CV writing assistant
- Job-specific CV tailoring
- English translation
- Cover letter generator
- DOCX export
- Premium templates
- Local payment integration
- Admin dashboard

## Product Direction

The first product version should stay focused and serious:

> Mongolian UI + simple CV editor + beautiful templates + secure payment + reliable PDF download + account saving.

The product should feel trustworthy enough that users are comfortable entering personal information and paying for the final CV.
