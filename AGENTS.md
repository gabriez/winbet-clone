<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:frontend-engineering-rules -->

## Frontend Engineering Rules (from Engram)

### Stack & Tooling
- **Framework**: Next.js (App Router in `src/app/`) with `reactStrictMode: true`
- **UI Library**: React 19
- **Language**: TypeScript 5 (`strict: true`) — zero shortcut `any` types
- **Styling**: Tailwind CSS v4 (`@theme inline` in `src/app/globals.css`)
- **Package Manager**: `pnpm`
- **Linter & Formatter**: Biome (`pnpm lint`, `pnpm format`) — no ESLint or Prettier

### Architecture & Patterns
- **Atomic Design**: Organize UI components under `src/components/atoms/`, `src/components/molecules/`, and `src/components/organisms/`
- **Container-Presentational Pattern**: Separate stateful hooks/containers (`src/hooks/`) from pure presentational components
- **Source Layout**: `src/app/`, `src/components/`, `src/constants/`, `src/hooks/`, `src/types/` with path alias `@/*` → `./src/*`

### Quality, Commits & Skill Constraints
- **Language**: Technical artifacts (code, identifiers, comments, docs, commit messages) default to English; UI copy matches the target product language
- **Commits**: Conventional Commits only — never add `Co-Authored-By` or AI attribution
- **Testing**: Deterministic tests only — never use arbitrary `sleep` timers
- **Skills**: Strict ban on `frontend-design` skill unless explicitly requested by the user

<!-- END:frontend-engineering-rules -->
