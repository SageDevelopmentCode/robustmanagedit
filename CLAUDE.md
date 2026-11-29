@AGENTS.md

# Robust Managed IT website

- Static Next.js site (App Router, `output: "export"`), Tailwind CSS 4. Build: `npm run build` → `out/`.
- **Before any UI, page, component or copy work, use the `robust-design-system` skill** (`.claude/skills/robust-design-system/SKILL.md`). It defines the brand, tokens, components, page recipes, truth rules and definition of done.
- Copy lives in `src/content/` (`site.ts`, `services.ts`, `nav.ts`), never inline in components.
- Never invent statistics, clients or certifications; use `TBD(...)` placeholders.
