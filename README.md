# VAASVA Jaipur

Contemporary Indian ethnic fashion storefront built with TanStack Start, TanStack Router, React 19, TypeScript, Vite 8, and Nitro.

## Tech Stack

- **Framework:** TanStack Start & TanStack Router
- **UI:** React 19, Tailwind CSS v4, Radix UI, Motion
- **Build & Server:** Vite 8 + Nitro 3 (Vercel preset)
- **Testing & Linting:** Vitest, ESLint, Oxlint

## Local Development

```sh
npm install
npm run dev
```

The development server runs at `http://localhost:8080`.

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production (`.vercel/output/`)
- `npm run lint` — Run ESLint and Oxlint
- `npm run test` — Run unit tests with Vitest

## Deployment

This repository is configured for **Vercel** (`vercel.json` with `framework: "tanstack-start"` and Nitro `vercel` preset).
Connect the GitHub repository in Vercel and deploy with the default build settings.
