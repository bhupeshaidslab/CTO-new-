# Next.js 14 + TypeScript Starter

This project bootstraps a Next.js 14 App Router application with TypeScript, Tailwind CSS, ESLint, Prettier, Husky, lint-staged, Vitest, and absolute import aliases.

## Available Scripts

- `npm run dev` – Start the development server.
- `npm run build` – Build the production bundle.
- `npm run start` – Start the production server.
- `npm run lint` – Run ESLint using Next.js built-in configuration.
- `npm run typecheck` – Run TypeScript in type-check only mode.
- `npm run test` – Execute Vitest in run mode.
- `npm run lint-staged` – Run lint-staged tasks against staged files.

## Tooling Highlights

- **Tailwind CSS** for styling with a dark-themed base layout and font loading via `next/font`.
- **Prettier** for consistent formatting.
- **ESLint** (with Tailwind plugin) for linting.
- **Husky** + **lint-staged** to keep staged files clean before committing.
- **Vitest** with Testing Library for component testing.
- **Absolute imports** configured via `@/*` alias.

## Environment Variables

Copy `.env.example` to `.env.local` and adjust values as needed before running the app locally.
