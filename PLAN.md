# RakitKata — Project Plan

> **Status:** Project foundation initialized; implementation planning baseline  
> **Document role:** Single source of truth for product direction, design, architecture, and engineering constraints  
> **Primary implementation environment:** Google Antigravity IDE  
> **Last updated:** 2026-12-09

---

## 1. Project Overview

### 1.1 Product

**RakitKata** is a Technical Writing & Documentation Studio serving businesses in Indonesia.

RakitKata helps organizations turn complex technical information and operational knowledge into documentation that is clear, structured, maintainable, and easy to use.

### 1.2 Brand

- **Brand name:** RakitKata
- **Descriptor:** Technical Writing & Documentation Studio
- **Tagline:** Complexity, Clearly Communicated.
- **Primary language:** Bahasa Indonesia
- **Market:** Indonesia
- **Brand status:** Working name; use consistently throughout the project unless the owner explicitly changes it.

### 1.3 Business goals

The website should:

1. Explain what RakitKata does and the business problems it solves.
2. Establish credibility as a focused documentation service provider.
3. Present services and deliverables clearly.
4. Demonstrate writing and information-architecture quality through original sample work.
5. Encourage qualified prospects to start a conversation.
6. Provide a foundation for publishing articles and adding portfolio projects over time.

### 1.4 Non-goals for the initial release

Do not build these unless a later, explicit project decision requires them:

- Customer accounts or authentication.
- Client dashboard or project-management portal.
- Online document editor.
- Subscription or payment system.
- Database-backed application.
- CMS administration dashboard.
- Complex backend or custom API.
- Complex global state management.
- Artificial client logos, fabricated testimonials, invented case studies, or unsupported performance claims.

The first release is a content-led business website, not a SaaS application.

---

## 2. Audience and Positioning

### 2.1 Target audiences

- Software houses and software development agencies.
- SaaS companies and technology startups.
- Internal IT and product teams.
- SMEs that need repeatable operational procedures.
- Businesses that need knowledge transfer and structured internal documentation.

### 2.2 Core problems

Potential clients may experience:

- Product knowledge is scattered across chat messages, documents, and individual employees.
- Users struggle to understand how to use a system.
- API consumers lack clear integration instructions.
- Operational processes are inconsistent or depend on individual employees.
- Onboarding and knowledge transfer take too much time.
- Existing documentation is outdated, incomplete, or difficult to navigate.

### 2.3 Positioning statement

RakitKata is a specialist documentation partner that helps businesses make technical and operational information easier to understand, use, and maintain.

### 2.4 Brand attributes

- Clear
- Structured
- Thoughtful
- Reliable
- Professional
- Approachable

Avoid positioning the brand as a large agency or established enterprise unless that becomes factually accurate.

---

## 3. Services and Content

The initial website should communicate three service groups.

### 3.1 Software Documentation

**Purpose:** Help users and internal teams understand software products and systems.

Potential deliverables:

- User guide and user manual.
- Software and technical specifications.
- Feature documentation.
- Process flows and diagrams.
- Knowledge base articles and FAQs.
- Internal technical documentation.

### 3.2 API Documentation

**Purpose:** Help developers understand and integrate with APIs.

Potential deliverables:

- API reference.
- Endpoint documentation.
- Authentication guides.
- Request and response examples.
- Error and status-code references.
- OpenAPI / Swagger documentation, when suitable.

### 3.3 SOP and Process Documentation

**Purpose:** Help businesses make operational work more consistent and easier to transfer.

Potential deliverables:

- Standard Operating Procedures.
- Work instructions.
- Business process documentation.
- Process mapping.
- Workflow diagrams.
- Role and responsibility descriptions.

### 3.4 Content integrity

- Clearly distinguish illustrative samples from real client work.
- Do not invent client names, logos, testimonials, project outcomes, or statistics.
- Do not promise certifications, compliance, or guaranteed business outcomes.
- Do not publish confidential employer or client material.
- Use realistic fictional sample projects when real portfolio work is not yet available.
- Mark sample projects as **Concept Project** or **Illustrative Sample** where appropriate.

---

## 4. Sitemap and Information Architecture

The website should begin as a small, focused multi-page website.

| Route | Purpose | Initial priority |
|---|---|---|
| `/` | Main landing page and primary conversion path | P0 |
| `/services/` | Overview of service offerings | P1 |
| `/portfolio/` | Portfolio and sample documentation index | P1 |
| `/portfolio/[slug]/` | Individual portfolio detail | P1 |
| `/about/` | Studio introduction, approach, and values | P2 |
| `/contact/` | Contact information and inquiry CTA | P1 |
| `/blog/` | Article index | P2 |
| `/blog/[slug]/` | Individual article | P2 |
| `/privacy/` | Privacy information if forms or analytics require it | P2 |
| `/404` | Helpful not-found page | P1 |

P0 = required for the first usable release.  
P1 = important for the public launch.  
P2 = can follow after the core site is working.

The homepage should provide a clear overview and link to the deeper pages. Avoid duplicating large amounts of content between pages.

---

## 5. Homepage Content Blueprint

The homepage should follow this order unless a later design review provides a clear reason to change it.

### 5.1 Header / Navigation

- RakitKata wordmark.
- Navigation: Layanan, Portfolio, Tentang, Blog.
- Primary CTA: **Diskusikan Proyek**.
- Responsive mobile navigation.
- Clear active, hover, and keyboard-focus states.

### 5.2 Hero

Eyebrow:

`TECHNICAL WRITING & DOCUMENTATION STUDIO`

Headline:

`Informasi Kompleks. Dokumentasi yang Jelas.`

Supporting copy:

`Kami membantu bisnis menyusun informasi teknis dan proses operasional menjadi dokumentasi yang terstruktur, mudah dipahami, dan siap digunakan.`

Primary CTA: **Diskusikan Proyek**  
Secondary CTA: **Lihat Layanan**

Visual direction: an original documentation-inspired composition containing document previews, a technical specification, an API reference, or a simple process diagram. Prefer HTML/CSS/SVG composition over generic stock photography.

### 5.3 Problem and solution

Explain common documentation problems and how RakitKata helps address them. Keep the language specific and practical rather than fear-based.

### 5.4 Services

Present the three service groups:

1. Software Documentation.
2. API Documentation.
3. SOP & Process Documentation.

Each service card should include a short description, representative deliverables, and a relevant link or CTA.

### 5.5 Documentation showcase

Show examples of the actual type of work RakitKata can produce:

- User guide preview.
- API reference preview.
- Process documentation / workflow preview.

These must be clearly presented as illustrative samples until real client work is available.

### 5.6 Working process

Use a four-stage process:

1. **Discovery** — understand the system, audience, requirements, and objectives.
2. **Research & Structure** — collect information and define the document structure.
3. **Writing & Review** — draft content, create diagrams, and validate technical accuracy with the client.
4. **Delivery & Handover** — deliver agreed final formats and source files.

Do not imply that client review or technical validation can be skipped.

### 5.7 Ideal clients

Show relevant audience groups: software houses, SaaS/startups, IT teams, and operations teams/SMEs.

### 5.8 FAQ

Initial questions:

- Apa itu Technical Writing?
- Apakah RakitKata menerima proyek dari startup atau bisnis kecil?
- Bagaimana proses pengerjaan dokumentasi?
- Apakah dokumentasi bisa dibuat menggunakan Markdown atau Docs-as-Code?
- Bagaimana proses revisi?
- Bagaimana cara mendapatkan estimasi harga?

Answers should be concise and honest. Do not promise turnaround times or revision limits until the service policy is defined.

### 5.9 Final CTA

Headline:

`Dokumentasi yang Lebih Baik Dimulai dari Percakapan.`

Supporting copy:

`Ceritakan kebutuhan dokumentasi bisnis atau produk Anda. Mari diskusikan bagaimana RakitKata dapat membantu.`

Primary CTA: **Konsultasikan Proyek Anda**

### 5.10 Footer

Include:

- RakitKata wordmark and short description.
- Main navigation.
- Service links.
- Contact details once confirmed.
- Social links only when official accounts exist.
- Copyright notice.
- Tagline: `Complexity, Clearly Communicated.`

---

## 6. Visual Identity and Design System

### 6.1 Design direction

Use a **modern editorial + minimalist technology studio** aesthetic.

The site should feel like a thoughtful, independent professional studio—not a generic SaaS template or a large corporate consultancy.

Design priorities:

1. Excellent typography and readable content.
2. Clear visual hierarchy.
3. Generous whitespace.
4. Restrained use of color.
5. Documentation-inspired visual details.
6. Consistent spacing and alignment.
7. Responsive behavior without visual clutter.

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Generic purple/blue AI aesthetics.
- Decorative animations without purpose.
- Stock photos of people looking at laptops.
- Too many rounded cards.
- Huge sections of centered text.
- Fake client logos, testimonials, metrics, or badges.

### 6.2 Color tokens

Use these initial brand tokens:

| Token | Hex | Usage |
|---|---|---|
| `ivory` | `#F7F6F1` | Main page background |
| `brand` | `#263D32` | Primary brand color and main CTA |
| `charcoal` | `#252923` | Main text |
| `accent` | `#D8A16D` | Small highlights and restrained accents |
| `surface` | `#E9E7DF` | Secondary surfaces and subtle panels |
| `white` | `#FFFFFF` | Document surfaces and contrast areas |

Maintain accessible text contrast. Do not use the accent color for long body text on light backgrounds.

### 6.3 Typography

- Primary typeface: **Manrope**.
- Use a consistent typographic scale for display headings, section headings, body copy, labels, and metadata.
- Use a comfortable body line-height and readable paragraph width.
- Prefer self-hosted font assets if practical; otherwise use a reliable font-loading strategy with appropriate fallbacks.
- Do not load multiple unnecessary font families or weights.

### 6.4 Layout and spacing

- Desktop content max-width: approximately `1200px`.
- Use a consistent spacing scale.
- Use a readable text measure for long-form content.
- Use subtle borders and restrained shadows.
- Corner radius should generally remain between `8px` and `16px`.
- Keep mobile gutters comfortable and avoid horizontal overflow.

### 6.5 Motion

- Use subtle transitions for hover, focus, navigation, and small reveals only where they improve usability.
- Respect `prefers-reduced-motion`.
- Do not make core content dependent on animation.
- Avoid adding an animation library unless a real requirement justifies it.

---

## 7. Technology Stack

### 7.1 Selected stack

| Layer | Technology | Decision |
|---|---|---|
| Web framework | Astro | Required |
| Language | TypeScript | Required |
| Type safety | Astro TypeScript strict configuration | Required |
| Package manager | pnpm | Required |
| Styling | Tailwind CSS v4 | Required |
| Icons | `@lucide/astro` | Required when icons are needed |
| Content | Astro Content Collections with Markdown/MDX | Use for structured portfolio and blog content |
| Schema validation | Zod through Astro content schemas | Use for content collections |
| Hosting | Netlify | Preferred initial deployment |
| Version control | Git + GitHub | Required |

### 7.2 Astro architecture

Use Astro's static-first approach.

- Prefer `.astro` components for page structure and presentation.
- Render content on the server/build where possible.
- Keep browser JavaScript minimal.
- Use native HTML and CSS for simple interactions.
- Use Astro Content Collections for structured blog and portfolio entries.
- Use static output for the initial website unless a specific feature requires a server runtime.

### 7.3 React policy

React is **not part of the default stack**.

Only add Astro's React integration if a concrete interactive component genuinely benefits from React or requires an existing React ecosystem.

Do not add React merely because it is familiar.

### 7.4 UI library policy

Do not install shadcn/ui for the initial release.

Build the brand-specific interface with reusable Astro components and Tailwind CSS. This provides greater visual control and avoids adding a component system that the site does not need.

### 7.5 Explicitly out of scope

Do not add these without a documented requirement:

- Redux, Zustand, or other global state libraries.
- TanStack Query.
- Authentication libraries.
- Prisma, Drizzle, or an ORM.
- Supabase or another database.
- A CMS.
- A custom backend API.
- A complex form library for a simple contact form.
- A component library solely for basic buttons, cards, or accordions.

### 7.6 Contact form strategy

For the first release, prefer a simple and reliable contact path:

1. A WhatsApp CTA using the owner's confirmed business number; or
2. A simple contact form connected to a managed form endpoint such as Netlify Forms or another selected service.

Do not invent a phone number, email address, or social profile. Keep contact details in a single configuration/content location so they can be updated easily.

A contact form must have labels, validation, success/error feedback, spam protection appropriate to the chosen provider, and a privacy notice where applicable.

---

## 8. Proposed Repository Structure

The following is the target structure, not an instruction to generate every file immediately. Adapt it to the Astro version and integrations already installed in the initialized repository. Preserve working generated configuration unless there is a clear reason to change it.

```text
rakitkata/
├── public/
│   ├── favicon.svg
│   ├── images/
│   └── og/
│
├── src/
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.astro
│   │   │   └── Footer.astro
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── ProblemSolution.astro
│   │   │   ├── ServicesOverview.astro
│   │   │   ├── DocumentationShowcase.astro
│   │   │   ├── WorkingProcess.astro
│   │   │   ├── IdealClients.astro
│   │   │   ├── FAQ.astro
│   │   │   └── FinalCTA.astro
│   │   │
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── Container.astro
│   │       ├── SectionHeading.astro
│   │       └── ServiceCard.astro
│   │
│   ├── content/
│   │   ├── blog/
│   │   └── portfolio/
│   │
│   ├── content.config.ts
│   │
│   ├── data/
│   │   ├── navigation.ts
│   │   ├── services.ts
│   │   ├── process.ts
│   │   └── faq.ts
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ArticleLayout.astro
│   │
│   ├── lib/
│   │   ├── site.ts
│   │   └── utils.ts
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── services.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── privacy.astro
│   │   ├── 404.astro
│   │   ├── portfolio/
│   │   │   ├── index.astro
│   │   │   └── [...slug].astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [...slug].astro
│   │
│   └── styles/
│       └── global.css
│
├── .gitignore
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── PLAN.md
```

### Structure notes

- `components/layout/`: site-wide layout elements.
- `components/sections/`: larger page sections.
- `components/ui/`: small reusable visual primitives; do not create abstractions prematurely.
- `content/blog/`: Markdown/MDX articles.
- `content/portfolio/`: structured portfolio entries and sample documentation metadata.
- `data/`: small static content datasets used by components.
- `layouts/`: page-level wrappers and shared document shells.
- `lib/site.ts`: canonical site configuration such as site name, URL, and confirmed contact details.
- `pages/`: file-based routes.
- `styles/global.css`: Tailwind import and global design tokens.

The exact content configuration filename and schema API must follow the installed Astro version. Do not blindly replace generated Astro configuration.

---

## 9. Content Architecture

### 9.1 Blog collection

Blog entries should support fields such as:

- `title`
- `description`
- `pubDate`
- `updatedDate` (optional)
- `author`
- `tags`
- `draft`
- `coverImage` (optional)

Use a schema to validate required fields and types.

### 9.2 Portfolio collection

Portfolio entries should support:

- `title`
- `description`
- `service`
- `publishedDate` (optional)
- `tags`
- `draft`
- `projectType` (for example, `concept` or `client`)
- `coverImage` (optional)

Never publish a `client` project without permission and verified information. Concept projects must be clearly labelled.

### 9.3 Content principles

- Write in clear Bahasa Indonesia.
- Use technical English terms when they are more widely understood by the target audience.
- Prefer concrete explanations over generic marketing claims.
- Keep headings descriptive.
- Use examples to make technical topics understandable.
- Keep articles useful and genuinely informative; do not publish thin content only to increase page count.

---

## 10. SEO and Discoverability

Every public page should have:

- A unique and descriptive `<title>`.
- A relevant meta description.
- A canonical URL.
- Open Graph metadata.
- A meaningful heading hierarchy.
- Descriptive image alt text.
- Crawlable internal links.

Technical requirements:

- Configure the canonical site URL once the domain is confirmed.
- Generate `sitemap.xml`.
- Configure `robots.txt`.
- Provide a useful 404 page.
- Use semantic HTML.
- Add structured data only when the information is accurate and eligible.
- Do not add fake ratings, reviews, organization details, or aggregate statistics to structured data.
- Avoid duplicate titles and descriptions.

Initial homepage metadata:

**Title:** `RakitKata — Technical Writing & Documentation Studio`

**Description:** `RakitKata membantu bisnis membuat user guide, software documentation, API documentation, SOP, dan dokumentasi proses bisnis yang jelas dan terstruktur.`

---

## 11. Accessibility and Responsive Requirements

### Accessibility

- Use semantic landmarks: `header`, `nav`, `main`, `section`, and `footer`.
- Use a logical heading hierarchy.
- Ensure all interactive elements are keyboard accessible.
- Provide visible focus states.
- Use accessible names for icon-only controls.
- Ensure sufficient color contrast.
- Do not use color as the only way to communicate status.
- Use proper labels for form fields.
- Make accordions accessible; native `<details>` and `<summary>` are acceptable for simple FAQs.
- Respect reduced-motion preferences.

### Responsive behavior

Design and test at:

- Small mobile: approximately 360px wide.
- Large mobile: approximately 430px wide.
- Tablet: approximately 768px wide.
- Laptop: approximately 1024px wide.
- Desktop: approximately 1440px wide.

Requirements:

- No horizontal page overflow.
- Navigation adapts to smaller screens.
- Documentation previews remain readable on mobile.
- Buttons have comfortable touch targets.
- Typography scales smoothly.
- Multi-column sections collapse into a clear single-column layout where appropriate.

---

## 12. Performance and Engineering Standards

- Prefer Astro-rendered HTML over client-side JavaScript.
- Avoid unnecessary client hydration.
- Optimize images and specify dimensions or aspect ratios to reduce layout shift.
- Use modern image formats where practical.
- Lazy-load below-the-fold images where appropriate.
- Avoid loading unused font weights.
- Avoid unnecessary third-party scripts.
- Keep dependencies minimal.
- Use TypeScript types for reusable component props and content data.
- Keep components focused and reasonably small.
- Avoid premature abstractions.
- Keep content separate from presentation when it improves maintainability.
- Use descriptive file and component names.
- Do not suppress TypeScript or build errors to make a build pass.

### Code quality checks

Before considering a milestone complete:

- Run the available Astro check/type-check command if configured.
- Run `pnpm build`.
- Resolve warnings and errors that affect the project.
- Test the affected pages in a browser.
- Check desktop and mobile layouts.
- Check links and interactive behavior.

Do not claim a check passed unless it was actually run.

---

## 13. Analytics, Privacy, and External Services

Analytics are not required for the first local development milestone.

Before adding analytics, contact providers, embedded third-party services, or tracking scripts:

- Identify the actual business need.
- Minimize data collection.
- Review the provider's privacy implications.
- Add or update the privacy page where appropriate.
- Do not add tracking by default.

Do not expose API keys, tokens, credentials, or private contact information in public source code.

---

## 14. Deployment

### Preferred initial host

**Netlify** is the preferred initial deployment target.

The site should use Astro's static output unless a documented feature requires server-side rendering.

Deployment requirements:

- Connect the GitHub repository.
- Use the appropriate pnpm install and Astro build commands.
- Publish the generated `dist/` directory for a static deployment.
- Configure the custom domain only after it is confirmed.
- Verify HTTPS, redirects, canonical URLs, sitemap, and 404 behavior after deployment.

Do not add an Astro server adapter unless the project explicitly needs server rendering or server endpoints.

---

## 15. Development Workflow for Antigravity

This plan is the project-level reference. Detailed implementation tasks will be created separately and executed incrementally.

When working on this repository, the AI coding agent must:

1. Read this `PLAN.md` before proposing or implementing project changes.
2. Inspect the current repository and installed dependencies before modifying files.
3. Treat the existing initialized Astro project as the starting point; do not recreate it.
4. Preserve working configuration and follow the installed Astro and Tailwind versions.
5. Follow the brand, design, architecture, and scope decisions in this document.
6. Avoid installing dependencies unless a concrete requirement justifies them.
7. Avoid inventing business facts, contact details, client work, testimonials, or metrics.
8. Implement only the task explicitly requested in the current work session.
9. Keep changes focused and explain important files changed.
10. Run relevant checks and report their actual results.
11. If a request conflicts with this plan, explain the conflict and ask for confirmation before changing an established project decision.
12. If a technical detail in this plan is outdated for the installed dependency version, verify the current official documentation and propose the smallest compatible adjustment.

### Task-level planning convention

Future task plans should:

- Reference the relevant section(s) of this document.
- State the task objective and scope.
- List files expected to be created or modified.
- Define acceptance criteria.
- Identify dependencies or prerequisites.
- Explicitly list out-of-scope work.
- Include verification steps.

Do not turn this project-level plan into a large implementation checklist. Keep task decomposition in separate task documents or focused Antigravity prompts.

---

## 16. Definition of a Successful Initial Website

The initial public release is considered ready when:

- The site clearly communicates RakitKata's services and positioning.
- Visitors can understand the three service groups.
- The homepage has a clear and working contact CTA.
- At least three high-quality illustrative documentation samples are available or clearly identified as planned content.
- Main navigation and all published links work.
- Core pages render correctly on mobile and desktop.
- SEO metadata and sitemap are configured.
- There are no known critical accessibility or build issues.
- No fabricated claims, testimonials, clients, or contact details are published.
- The site is deployed over HTTPS on the confirmed domain.

---

## 17. Decisions to Confirm Later

These are intentionally left open until the owner has the necessary information:

- Final domain name and canonical URL.
- Official business email and WhatsApp number.
- Official social media profiles.
- Whether to publish service prices.
- Contact form provider, if a form is needed.
- Final portfolio samples and publication permissions.
- Whether a blog is included in the first public release.
- Final logo and wordmark assets.
- Whether analytics are necessary.

Do not invent values for these items. Use clearly marked placeholders during development and replace them only after confirmation.

---

**End of project plan.**
