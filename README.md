# Central Public School (CPS)

Next.js 16 fullstack-ready website for Central Public School Azamgarh.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Path | Page |
|------|------|
| `/` | Multi-branch landing |
| `/home` | School home (Azamgarh) |
| `/about` | About |
| `/principal` | Principal's message |
| `/founder` | Founder's message |
| `/vision` | Vision |
| `/notices` | Notice & Circulars |
| `/admission` | Admission |
| `/academics` | Academics |
| `/admin` | Admin placeholder (later) |
| `/api/health` | API health check |

## Project structure

```
src/
  app/
    (school)/          # School pages with shared footer
    admin/             # Admin panel (placeholder)
    api/               # Route handlers
    layout.tsx
    page.tsx           # Landing
  components/
    layout/            # Header, footer, hero
    shared/            # Reusable UI
    landing|home|...   # Page content
  data/                # Static content
  lib/
    constants/
    types/
public/assets/         # Images and icons
```

Admin authentication, CMS, and backend APIs will be added in later phases.
