# @nextnode-solutions/standards

Centralized development standards for NextNode projects: oxlint, oxfmt, TypeScript, tsdown, Tailwind CSS, Vitest, commitlint, lint-staged, and EditorConfig presets.

## Installation

```sh
pnpm add -D @nextnode-solutions/standards oxlint oxlint-tsgolint oxfmt
```

Install optional peer dependencies (such as `tsdown`, `vitest`, `tailwindcss`, `@commitlint/cli`) as needed for the presets you extend. See `package.json` for exact peer dependency ranges.

## Exports

| Subpath                | Purpose                                         |
| ---------------------- | ----------------------------------------------- |
| `./oxlint`             | Base oxlint preset with NextNode custom rules   |
| `./oxfmt`              | Base oxfmt formatting and import-sorting preset |
| `./tsdown`             | Base tsdown library bundler config              |
| `./typescript/library` | Strict TypeScript config for libraries          |
| `./typescript/nextjs`  | TypeScript config for Next.js projects          |
| `./typescript/astro`   | TypeScript config for Astro projects            |
| `./tailwind`           | Shared Tailwind CSS v4 theme (`@import`)        |
| `./vitest/backend`     | Vitest Node environment preset                  |
| `./vitest/frontend`    | Vitest frontend environment preset              |
| `./vitest/astro`       | Vitest Astro environment preset                 |
| `./commitlint`         | Conventional Commits config                     |
| `./lint-staged`        | lint-staged preset                              |
| `./editorconfig`       | Base `.editorconfig`                            |
| `./npmrc`              | Base `.npmrc`                                   |
| `./semantic-release`   | Legacy semantic-release config                  |

## Usage

```ts
// oxlint.config.ts
import standardsConfig from '@nextnode-solutions/standards/oxlint'
import { defineConfig } from 'oxlint'

export default defineConfig({
	extends: [standardsConfig],
})
```

Run linting with `oxlint --type-aware` (matching the `./lint-staged` preset) so type-aware TypeScript rules execute.

```ts
// oxfmt.config.ts
export { default } from '@nextnode-solutions/standards/oxfmt'
```

```json
// tsconfig.json
{
	"extends": "@nextnode-solutions/standards/typescript/library"
}
```
