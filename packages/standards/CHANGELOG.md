# Changelog

## 1.28.0

- Accept Vitest 5 next to Vitest 3 and 4.
- Accept `@commitlint/cli` and `@commitlint/config-conventional` 20 and 21 next to 19.
- Keep Vitest's default exclusions in the Vitest presets, so tests inside any nested `node_modules` no longer run, and skip `dist`, `.infra` and agents' worktrees under `.claude` at any depth.
- Run `oxlint --type-aware` in the lint-staged preset; `oxlint-tsgolint` becomes a required peer dependency.
- Test the presets against oxlint 1.97, oxlint-tsgolint 7, oxfmt 0.82, Vitest 5.1 and commitlint 21.

## 1.27.2

- Publish the development presets from the NextNode Toolkit repository.
- Apply oxfmt to supported staged files outside the JavaScript and TypeScript lint glob, including Markdown and YAML.
- Report angle-bracket type assertions and preserve complete return statements in the early-return rule's autofix.
