# Central Public School (CPS)

Next.js 16 multi-tenant school website. The apex host shows the group landing page; each branch runs on its own subdomain.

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

## Hosts

### Local

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Group landing (all branches) |
| http://azamgarh.localhost:3000 | Azamgarh school site |
| http://bhiwandi.localhost:3000 | Bhiwandi school site |
| http://mubarakpur.localhost:3000 | Mubarakpur school site |
| http://phariha.localhost:3000 | Phariha school site |
| http://localhost:3000/admin | Admin placeholder |
| http://localhost:3000/api/health | API health check |

### Production (`gurukulgps.in`)

| URL | Purpose |
|-----|---------|
| https://www.gurukulgps.in | Group landing |
| https://azamgarh.gurukulgps.in | Azamgarh |
| https://bhiwandi.gurukulgps.in | Bhiwandi |
| https://mubarakpur.gurukulgps.in | Mubarakpur |
| https://phariha.gurukulgps.in | Phariha |

Branch pages (on each subdomain): `/`, `/about`, `/principal`, `/founder`, `/vision`, `/notices`, `/admission`, `/academics`

Modern browsers resolve `*.localhost` to `127.0.0.1` automatically.

## Environment

Local (`.env.local`):

```
NEXT_PUBLIC_ROOT_HOST=localhost:3000
NEXT_PUBLIC_SITE_PROTOCOL=http
```

Vercel Production:

```
NEXT_PUBLIC_ROOT_HOST=gurukulgps.in
NEXT_PUBLIC_SITE_PROTOCOL=https
```

## Project structure

```
src/
  middleware.ts            # Subdomain → /[branch]/... rewrite
  app/
    page.tsx               # Apex landing
    [branch]/             # Per-branch school site
    admin/
    api/
  components/
  data/
  lib/constants/branches.ts
```
