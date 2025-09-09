# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Structure

This is a Turbo monorepo using pnpm workspaces with the following structure:

- **apps/** - Applications
  - `web/` - Next.js app using workspace UI package
  - `tweakcn/` - Next.js app with extensive features (Drizzle ORM, AI integration, auth, etc.)
- **packages/** - Shared packages
  - `ui/` - Shared UI components library with Radix UI, Tailwind CSS, and Storybook
  - `eslint-config/` - Shared ESLint configurations
  - `typescript-config/` - Shared TypeScript configurations

## Development Commands

### Root Level (uses Turbo)
- `pnpm dev` - Start all dev servers concurrently
- `pnpm build` - Build all packages and apps
- `pnpm lint` - Lint all packages and apps

### Individual Apps/Packages
Navigate to specific directories and use:

**web app:**
- `pnpm dev` - Next.js dev server with Turbopack
- `pnpm build` - Production build
- `pnpm lint` / `pnpm lint:fix` - ESLint
- `pnpm typecheck` - TypeScript type checking

**tweakcn app:**
- `pnpm dev` - Next.js dev server with Turbopack  
- `pnpm build` - Production build (includes theme registry generation)
- `pnpm db:generate` - Generate Drizzle schema
- `pnpm db:migrate` - Run database migrations
- `pnpm generate-theme-registry` - Generate theme and component registry

**ui package:**
- `pnpm lint` - ESLint
- `pnpm storybook` - Start Storybook dev server on port 6006
- `pnpm build-storybook` - Build Storybook for production

## Architecture Notes

### Package Dependencies
- Apps depend on `@workspace/ui` for shared components
- All packages use shared `@workspace/eslint-config` and `@workspace/typescript-config`
- The UI package exports components, styles, and utilities via package.json exports field

### Key Technologies
- **Build System:** Turbo for monorepo orchestration, Next.js with Turbopack
- **Styling:** Tailwind CSS v4, Radix UI components
- **Database:** Drizzle ORM (tweakcn app)
- **UI Development:** Storybook for component development
- **Package Manager:** pnpm with workspace protocol for internal dependencies

### Important Files
- `turbo.json` - Defines build pipeline and task dependencies
- `pnpm-workspace.yaml` - Workspace configuration
- Root `package.json` - Contains global dev commands
- `packages/ui/src/components/` - Reusable UI components
- `apps/tweakcn/drizzle.config.ts` - Database configuration

### Development Workflow
1. Install dependencies: `pnpm install` (from root)
2. Start development: `pnpm dev` (starts all apps/packages)
3. UI components are developed in Storybook: `cd packages/ui && pnpm storybook`
4. Database operations use Drizzle Kit in tweakcn app