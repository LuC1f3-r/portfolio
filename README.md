# Niyaz Ahamad Herkal | Engineering Portfolio

[Live portfolio](https://niyaz.runs-on.dev)

My portfolio contains my work history, case studies, public repositories, technical skills and contact details. It uses Next.js with scroll animations and a reduced-motion option.

## Stack

- Next.js 15, React 19, and TypeScript
- Tailwind CSS for layout and responsive styling
- GSAP and ScrollTrigger for timeline and section animation
- Lenis for smooth scrolling
- Lucide React for icons

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Changes to the application are reflected in the development server.

To check TypeScript and build the production application:

```bash
npx tsc --noEmit
npm run build
npm run start
```

## Project layout

- `app/page.tsx`: home page and sections
- `app/experience/page.tsx`: work history
- `app/projects/page.tsx`: case studies and repositories
- `app/components/Impact.tsx`: key metrics
- `app/techstack/page.tsx`: skills
- `app/contacts/page.tsx`: contact form
- `app/components/`: shared UI and animations

## Before publishing

- Run the TypeScript check and production build.
- Check the home page and navigation at desktop and mobile widths.
- Enable the operating system's reduced-motion preference and verify the content stays readable.
- Confirm that external project links open the intended repositories.
- Keep professional experience dates and portfolio claims consistent with the current résumé.

The repository contains the portfolio site, not the proprietary systems featured in its case studies.

## Portfolio content and verification

The current case studies and confirmed booking scale live in `app/content/portfolio.ts`. The public portfolio uses **5,500+ franchisees served by the booking platform**, not a daily completed-bookings claim. Requests, transactions and completed bookings are different units. Only publish a daily count after its definition and measurement period are verified.

Visitors can skip the animated intro. Case studies and repository cards animate in once as they enter the viewport. A thin progress bar tracks reading position. Both respect reduced-motion preferences, and the content stays readable without the animations. Cloud & DevOps identifies tools used in personal projects separately from commercial work.

Regenerate the public light/dark CVs (one page each) with:

```bash
python -m pip install reportlab
python scripts/generate-public-cv.py
```

Keep the CVs and site in sync when updating role dates or booking metrics.
