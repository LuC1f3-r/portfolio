# Niyaz Ahamad Herkal | Engineering Portfolio

A personal portfolio showcasing software engineering experience, selected projects, technical skills, and contact information. The single-page experience combines a Next.js App Router application with scroll-driven animations and a reduced-motion mode.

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

| Location | Purpose |
| --- | --- |
| `app/page.tsx` | Composes the home page and its sections |
| `app/experience/page.tsx` | Professional experience timeline |
| `app/projects/page.tsx` | Engineering case studies and project links |
| `app/components/Impact.tsx` | Engineering impact and metrics |
| `app/techstack/page.tsx` | Technical skills |
| `app/contacts/page.tsx` | Contact section |
| `app/components/` | Shared navigation, layout and animation components |

## Before publishing

- Run the TypeScript check and production build.
- Check the home page and navigation at desktop and mobile widths.
- Enable the operating system's reduced-motion preference and verify the content stays readable.
- Confirm that external project links open the intended repositories.
- Keep professional experience dates and portfolio claims consistent with the current résumé.

The repository contains the portfolio site, not the proprietary systems featured in its case studies.
