# SU·EN Studio

Architecture and interiors portfolio for SU·EN Studio, Kerala & Bangalore.

[Live website](https://suen-studio.vercel.app/)

## Experience

- Six-panel architectural entrance with a Skip intro action and reduced-motion alternative.
- Studio story, services, and an interactive plan/elevation study.
- Featured work and a searchable, filterable, sortable project archive.
- Individual project pages with a full-screen photo viewer: keyboard arrows, Previous/Next, Escape, and focus restoration.
- Visible desktop navigation and a native modal mobile menu.
- Light/dark themes, labeled utility controls, and keyboard focus states.
- Contact via a prefilled email brief, phone, and studio details. The contact page opens the visitor’s email app; it does not imply a message was sent.

## Development

Next.js App Router, React, TypeScript, CSS Modules, GSAP/ScrollTrigger, and Motion. Fonts use `next/font`: Syne, Inter, Space Mono, and Fraunces. Existing white/graphite surfaces and restrained red brand details are preserved.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

Use a Node.js release supported by the installed Next.js version. A webpack build is available with `npm run build -- --webpack`.

## Content

- `lib/projects-data.ts`: project titles, slugs, details, and imagery.
- `lib/contact.ts`: studio contacts and prefilled email draft.
- `components/hero/`: architectural entrance and proposition.
- `components/projects-archive/`: archive search/filter/sort.
- `components/project-gallery.tsx`: photographs and full-screen viewer.
- `components/project-image-sizes.json`: image dimensions.
- `app/globals.css`: brand palette and shared foundations.
- `.design/review-report.md`: hierarchy review and verification notes.

To add a project, place images under `public/images/projects/<slug>/`, add its data, and update the image-dimensions manifest when needed. Keep original photography quality and descriptive alternative text.

## Ownership

© SU·EN Studio. Studio identity, project photography, and project content remain the property of their respective owners.
