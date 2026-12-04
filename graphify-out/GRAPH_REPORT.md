# Graph Report - portfolio-ncls-2026  (2026-12-04)

## Corpus Check
- 106 files · ~33,239 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: .ttf 16, (none) 1, .ico 1)

## Summary
- 555 nodes · 1151 edges · 45 communities (28 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10791808`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- react
- next
- AboutTimeline.tsx
- components.json
- devDependencies
- dependencies
- 🔐 Guia do Painel Administrativo
- lucide-react
- Cinematic GSAP Lenis Motion System
- compilerOptions
- Scroll-Scrubbed Visual Sequence
- Scroll-Scrubbed Word Reveal
- package.json
- @tiptap/extension-image
- projects/route.ts
- Masked Reveal
- Recreate the demo
- Recreate the demo
- Recreate the demo
- cn
- Codex Browser Animation Profiling
- eslint.config.mjs
- Optimize Web Animations
- interface
- interface
- interface
- scripts
- README.md
- lenis
- expected-output.md
- input.md
- clsx
- firebase-admin
- motion
- react-router-dom@^7.18.2
- @supabase/supabase-js@^2.112.3
- swiper@^14.4.0
- postcss.config.mjs
- @tiptap/extension-link
- @tiptap/extension-placeholder
- @tiptap/react
- @tiptap/starter-kit
- @vercel/analytics

## God Nodes (most connected - your core abstractions)
1. `react` - 37 edges
2. `Button()` - 35 edges
3. `framer-motion` - 29 edges
4. `next` - 27 edges
5. `next-intl` - 27 edges
6. `cn()` - 25 edges
7. `lucide-react` - 22 edges
8. `Link` - 21 edges
9. `Project` - 20 edges
10. `Cinematic GSAP Lenis Motion System` - 19 edges

## Surprising Connections (you probably didn't know these)
- `AdminProjectListProps` --references--> `Project`  [EXTRACTED]
  app/components/admin/AdminProjectList.tsx → app/types/projects.ts
- `Home()` --calls--> `HomeClients()`  [EXTRACTED]
  app/[locale]/page.tsx → app/components/home/HomeClients.tsx
- `Home()` --calls--> `getProjects()`  [EXTRACTED]
  app/[locale]/page.tsx → app/lib/getProjects.ts
- `ProjectDetailsPage()` --calls--> `ProjectDetailContent()`  [EXTRACTED]
  app/[locale]/projects/[id]/page.tsx → app/components/projects/ProjectDetailContent.tsx
- `ProjectsPage()` --calls--> `ProjectsContent()`  [EXTRACTED]
  app/[locale]/projects/page.tsx → app/components/projects/ProjectsContent.tsx

## Import Cycles
- None detected.

## Communities (45 total, 17 thin omitted)

### Community 0 - "react"
Cohesion: 0.09
Nodes (30): AdminProjectsPage(), AdminProjectList(), AdminProjectsContent(), ViewMode, ease, Field(), Panel(), ProjectFormFields() (+22 more)

### Community 1 - "react"
Cohesion: 0.08
Nodes (39): AdminLoginPage(), AboutHero(), socialIcons, StatKey, AdminLoginForm(), AdminTopBar(), AdminTopBarProps, ViewMode (+31 more)

### Community 2 - "next"
Cohesion: 0.09
Nodes (23): FooterDecoration(), Footer(), FooterReveal(), Header(), EMAIL, RESUME_URL, HtmlLang(), MenuModal() (+15 more)

### Community 3 - "AboutTimeline.tsx"
Cohesion: 0.23
Nodes (12): AboutTimeline(), ease, getTimeline(), socials, stats, timelineEn, timelinePt, Accordion() (+4 more)

### Community 4 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 5 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, tailwindcss@^4, @tailwindcss/postcss@^4, @types/dompurify@^3.2.0, @types/node@^20, @types/react@^19, @types/react-dom@^19, typescript@^5 (+7 more)

### Community 6 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, dompurify@^3.4.13, framer-motion@^12.35.0, @headlessui/react@^2.2.10, lucide-react@^1.74.0, moment@^2.30.1, next@16.3.0, next-intl@^4.13.6 (+11 more)

### Community 7 - "🔐 Guia do Painel Administrativo"
Cohesion: 0.10
Nodes (20): 📝 Adicionar Novo Projeto, Alterando a Senha, 🗃️ Arquivar Projetos, Campos Obrigatórios, Campos Opcionais, 🚀 Como Acessar, 🔒 Configurações de Segurança, ✍️ Editor Rich Text (+12 more)

### Community 8 - "lucide-react"
Cohesion: 0.09
Nodes (35): ProjectsStack(), StackCard(), summary(), NextProject(), ease, ProjectDescription(), ProjectDetailContent(), ProjectsList() (+27 more)

### Community 9 - "Cinematic GSAP Lenis Motion System"
Cohesion: 0.10
Nodes (19): Base Tokens, Choreography Rules, Cinematic GSAP Lenis Motion System, Clip Image Reveals, CSS Foundation, Custom Cursor, Init Order, Markup API (+11 more)

### Community 10 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 11 - "Scroll-Scrubbed Visual Sequence"
Cohesion: 0.11
Nodes (15): Experience, Implementation contract, Minimal prompt, Recreate the demo, Remix prompt, Scroll-Scrubbed Visual Sequence Demo Prompts, References, Build the scroll stage (+7 more)

### Community 12 - "Scroll-Scrubbed Word Reveal"
Cohesion: 0.11
Nodes (15): Experience, Implementation contract, Minimal prompt, Recreate the demo, Remix prompt, Scroll-Scrubbed Word Reveal Demo Prompts, References, Clean up (+7 more)

### Community 13 - "package.json"
Cohesion: 0.14
Nodes (13): class-variance-authority@^0.7.1, firebase@^12.17.1, radix-ui@^1.8.1, react-dropzone@^15.0.0, simple-icons@^16.38.0, name, private, version (+5 more)

### Community 15 - "projects/route.ts"
Cohesion: 0.15
Nodes (24): DELETE(), failure(), GET(), isAuthorized(), POST(), PUT(), unauthorized(), isAuthorized() (+16 more)

### Community 16 - "Masked Reveal"
Cohesion: 0.20
Nodes (9): CSS Mask, GSAP ScrollTrigger, HTML, Masked Reveal, Motion Defaults, Quick Checks, React Cleanup Pattern, Taste Rules (+1 more)

### Community 17 - "Recreate the demo"
Cohesion: 0.22
Nodes (8): Acceptance checks, Canonical example, Cinematic GSAP Lenis Motion System Demo Prompts, Deliverable, Direction, Minimal prompt, Recreate the demo, Remix prompt

### Community 18 - "Recreate the demo"
Cohesion: 0.22
Nodes (8): Fidelity target, Masked Reveal Demo Prompts, Minimal prompt, Product brief, Recreate the demo, Reference snapshot, Remix prompt, Skill direction

### Community 19 - "Recreate the demo"
Cohesion: 0.22
Nodes (8): Acceptance checks, Canonical example, Deliverable, Direction, Minimal prompt, Optimize Web Animations Demo Prompts, Recreate the demo, Remix prompt

### Community 20 - "cn"
Cohesion: 0.12
Nodes (21): AdminProjectListProps, disciplineLabel, ease, Tab, BrandIcon(), Client(), HomeClients(), Lightbox() (+13 more)

### Community 21 - "Codex Browser Animation Profiling"
Cohesion: 0.29
Nodes (6): Attach To Codex Browser, Codex Browser Animation Profiling, CSS Animation Profiler, Idle And Route-Cycle Checks, Memory And Leak Audit Sampler, Suggested Measurement Pass

### Community 22 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.0, eslint, eslint-config-next

### Community 23 - "Optimize Web Animations"
Cohesion: 0.33
Nodes (5): Avoid, Core Rule, Good Fix Patterns, Optimize Web Animations, Workflow

### Community 24 - "interface"
Cohesion: 0.40
Nodes (4): interface, default_prompt, display_name, short_description

### Community 25 - "interface"
Cohesion: 0.40
Nodes (4): interface, default_prompt, display_name, short_description

### Community 26 - "interface"
Cohesion: 0.40
Nodes (4): interface, default_prompt, display_name, short_description

### Community 27 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 28 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `react`, `react`, `dependencies`, `lucide-react`, `package.json`, `projects/route.ts`, `cn`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.08748615725359911 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `react`, `next`, `AboutTimeline.tsx`, `dependencies`, `lucide-react`, `package.json`, `cn`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.08294930875576037 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `react` to `react`, `next`, `AboutTimeline.tsx`, `dependencies`, `lucide-react`, `package.json`, `cn`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.08985200845665962 - nodes in this community are weakly interconnected._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._