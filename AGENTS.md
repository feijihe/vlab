# AGENTS.md

## Commands

```shell
pnpm install           # package manager is pnpm, not npm
pnpm run typecheck     # vue-tsc --noEmit
pnpm run build         # typecheck → vite build (ESM + UMD library)
pnpm run test          # vitest run (jsdom)
pnpm run test:watch    # vitest (watch mode)
pnpm run lint          # oxlint --fix
pnpm run format        # oxfmt --write "src"
pnpm run format:check  # oxfmt --check "src"
pnpm run docs:dev      # vitepress dev docs
```

## Architecture

- **Library mode build** with Vite: entry `src/index.ts`, outputs `dist/cm-front.js` (ESM) + `dist/cm-front.umd.cjs` (UMD).
- **CSS is extracted** to `dist/cm-front.css`. Consumers must import it manually: `import 'cm-front/style.css'`.
- **Scoped CSS hash** is derived from the file path. Renaming a `.vue` file changes the scope ID — always do a full `pnpm run build` after moves.
- **Component convention:** each component is a directory with `index.vue` (`<script setup lang="ts">`); `src/components/index.ts` re-exports via `export { default as X } from './X/index.vue'`.
- **`@/` alias** resolves to `src/`.

## Tools (non-standard)

- **oxlint** in place of ESLint. Config in `.oxlintrc.json`. Must add `docs/.vitepress/cache` to `ignorePatterns`.
- **oxfmt** in place of Prettier. Matches `src/**` automatically when given a directory.
- **vite-plugin-dts** generates `.d.ts` in `dist/`. Tests (`src/__tests__/`) are excluded.

## Testing

- Environment: `jsdom`.
- Import components from `@/components` (goes through `src/components/index.ts`).
- `<script setup>` SFCs have only a **default export** — tests that import directly from `.vue` must use `import X from './X.vue'`, not named imports.

## yalc / local consumption

- After `pnpm run build`, run `yalc push`.
- The consumer project uses **pnpm virtual store** (`.pnpm/`). yalc push only updates `.yalc/cm-front/`. If the consumer's `node_modules/cm-front/package.json` is stale, manually copy it from `.yalc/cm-front/` or run `pnpm install` in the consumer to refresh the link.
