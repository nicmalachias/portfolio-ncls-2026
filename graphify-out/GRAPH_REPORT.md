# Graph Report - portfolio-ncls-2026  (2026-12-29)

## Corpus Check
- 128 files · ~42,472 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: .ttf 16, (none) 1, .ico 1)

## Summary
- 669 nodes · 1500 edges · 36 communities (31 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4ed23cf6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Button
- AboutHero.tsx
- Footer/index.tsx
- components.json
- devDependencies
- dependencies
- 🔐 Guia do Painel Administrativo
- Project
- Cinematic GSAP Lenis Motion System
- compilerOptions
- Scroll-Scrubbed Visual Sequence
- Scroll-Scrubbed Word Reveal
- RichTextEditor/index.tsx
- react
- projects/route.ts
- Masked Reveal
- Recreate the demo
- Recreate the demo
- Recreate the demo
- next
- Codex Browser Animation Profiling
- Texto (EN)
- Optimize Web Animations
- interface
- interface
- interface
- scripts
- README.md
- dependencies
- expected-output.md
- input.md
- postcss.config.mjs
- firebase.ts
- radix-ui

## God Nodes (most connected - your core abstractions)
1. `Button()` - 45 edges
2. `react` - 42 edges
3. `next-intl` - 42 edges
4. `next` - 39 edges
5. `framer-motion` - 38 edges
6. `lucide-react` - 37 edges
7. `Link` - 31 edges
8. `Project` - 25 edges
9. `projectSlug()` - 24 edges
10. `WordsStagger()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `RichTextEditor()` --calls--> `toggleColumns()`  [EXTRACTED]
  app/components/RichTextEditor/index.tsx → app/components/RichTextEditor/Columns.ts
- `ProjectFormFieldsProps` --references--> `Project`  [EXTRACTED]
  app/components/admin/ProjectFormFields.tsx → app/types/projects.ts
- `ProjectFormFields()` --calls--> `Button()`  [EXTRACTED]
  app/components/admin/ProjectFormFields.tsx → app/components/ui/button.tsx
- `ProjectFormFields()` --calls--> `slugify()`  [EXTRACTED]
  app/components/admin/ProjectFormFields.tsx → app/lib/slug.ts
- `HomeHero()` --indirect_call--> `getIntroDelay()`  [INFERRED]
  app/components/home/HomeHero.tsx → app/components/home/Preloader.tsx

## Import Cycles
- None detected.

## Communities (36 total, 5 thin omitted)

### Community 0 - "react"
Cohesion: 0.13
Nodes (26): AdminProjectsPage(), AdminProjectList(), AdminProjectsContent(), ViewMode, AdminTopBar(), ease, Field(), Panel() (+18 more)

### Community 1 - "Button"
Cohesion: 0.09
Nodes (42): AdminLoginPage(), AdminLoginForm(), AdminTopBarProps, ViewMode, Header(), DotGrid(), Rings(), HomeIntro() (+34 more)

### Community 2 - "AboutHero.tsx"
Cohesion: 0.17
Nodes (16): AboutHero(), socialIcons, StatKey, AboutTimeline(), ease, getTimeline(), socials, stats (+8 more)

### Community 3 - "Footer/index.tsx"
Cohesion: 0.13
Nodes (19): BackToTopButton(), blobs, FooterAura(), blurIn, FooterEmail(), ease, FooterRise(), FooterWords() (+11 more)

### Community 4 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 5 - "devDependencies"
Cohesion: 0.10
Nodes (20): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/dompurify@^3.2.0, @types/node@^20 (+12 more)

### Community 6 - "dependencies"
Cohesion: 0.10
Nodes (19): clsx@^2.1.1, dompurify@^3.4.13, firebase-admin@^13.10.0, moment@^2.30.1, react-dropzone@^15.0.0, react-router-dom@^7.18.2, swiper@^14.4.0, @tailwindcss/line-clamp@^0.4.4 (+11 more)

### Community 7 - "🔐 Guia do Painel Administrativo"
Cohesion: 0.10
Nodes (20): 📝 Adicionar Novo Projeto, Alterando a Senha, 🗃️ Arquivar Projetos, Campos Obrigatórios, Campos Opcionais, 🚀 Como Acessar, 🔒 Configurações de Segurança, ✍️ Editor Rich Text (+12 more)

### Community 8 - "Project"
Cohesion: 0.07
Nodes (52): AdminProjectListProps, disciplineLabel, ease, Tab, ease, ProjectsIndex(), ease, layout (+44 more)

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

### Community 13 - "RichTextEditor/index.tsx"
Cohesion: 0.13
Nodes (15): Column, Columns, toggleColumns(), RichTextEditorProps, ResizableImage, Video, @tiptap/extension-image@^3.30.0, @tiptap/extension-link@^3.30.0 (+7 more)

### Community 14 - "react"
Cohesion: 0.08
Nodes (27): BrandIcon(), Client(), HomeClients(), ease, HomeHero(), NameLines(), ease, HomeHeroStatement() (+19 more)

### Community 15 - "projects/route.ts"
Cohesion: 0.19
Nodes (22): DELETE(), failure(), GET(), isAuthorized(), POST(), PUT(), settleSlug(), unauthorized() (+14 more)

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

### Community 20 - "next"
Cohesion: 0.05
Nodes (41): metadata, FooterReveal(), HtmlLang(), PageTransition(), ProjectsContent(), SmoothScrollProvider(), routing, bricolage (+33 more)

### Community 21 - "Codex Browser Animation Profiling"
Cohesion: 0.29
Nodes (6): Attach To Codex Browser, Codex Browser Animation Profiling, CSS Animation Profiler, Idle And Route-Cycle Checks, Memory And Leak Audit Sampler, Suggested Measurement Pass

### Community 22 - "Texto (EN)"
Cohesion: 0.11
Nodes (18): A marca como ponto de partida, Campos do admin, Case Terza: texto e mídias, Como foi o processo, Decisões de design, Design decisions, How the process went, Meu papel (+10 more)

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

### Community 29 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, class-variance-authority@^0.7.1, framer-motion@^12.35.0, @headlessui/react@^2.2.10, lenis@^1.3.26, lucide-react@^1.74.0, motion@^12.35.0, next@16.3.0 (+17 more)

### Community 41 - "firebase.ts"
Cohesion: 0.33
Nodes (5): db, firebaseConfig, storage, firebase@^12.17.1, firebase

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `react`, `Button`, `AboutHero.tsx`, `Footer/index.tsx`, `dependencies`, `Project`, `react`, `projects/route.ts`, `dependencies`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.1310483870967742 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `react`, `Button`, `AboutHero.tsx`, `Footer/index.tsx`, `dependencies`, `Project`, `RichTextEditor/index.tsx`, `next`, `dependencies`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.08514013749338974 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `next` to `Button`, `AboutHero.tsx`, `Footer/index.tsx`, `dependencies`, `Project`, `react`, `dependencies`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Footer/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._