# AGENTS.md

## CSS instructions

1. Prefer Bootstrap classes for browser UI layout, spacing, typography, color, borders, forms, buttons, and responsive behavior whenever Bootstrap meets the requirement. Open Graph `ImageResponse` artwork may use inline styles because it is rendered as an image.
2. Add custom CSS only when Bootstrap cannot meet a required design or behavior. Use unique `cg-*` names for custom classes, and keep component-specific styles in a co-located CSS Module.
3. Keep authored theme tokens in exactly two blocks: `:root` for default/light values and `.dark` for dark-mode overrides. Do not add `.light` or `[data-bs-theme]` selectors to authored token blocks; Bootstrap's generated selectors are framework output.
4. Use CSS variables for values in authored custom CSS. Store shared tokens in the shared Sass source and component-specific values in that component's CSS Module. Token declarations may contain concrete values.
5. Write default custom styles without a theme wrapper and scope dark-specific overrides under `.dark`.
6. Do not use CSS priority modifiers; resolve conflicts with appropriate specificity.
7. Use `backdrop-filter` only; do not add `-webkit-backdrop-filter` declarations.

## Git and publishing instructions

- Never run `git push` or otherwise publish code to a remote without the user's explicit permission for that specific push. This rule applies in every scenario; preparing or committing local changes does not grant permission to push.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
