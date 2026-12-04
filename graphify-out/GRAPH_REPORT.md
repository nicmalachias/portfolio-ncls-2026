# Graph Report - portfolio-ncls-2026  (2026-12-04)

## Corpus Check
- 116 files · ~36,327 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: .ttf 16, (none) 1, .ico 1)

## Summary
- 592 nodes · 1271 edges · 41 communities (31 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6f3fdfa4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Button
- next
- lucide-react
- components.json
- devDependencies
- dependencies
- 🔐 Guia do Painel Administrativo
- ProjectDescription.tsx
- Cinematic GSAP Lenis Motion System
- compilerOptions
- Scroll-Scrubbed Visual Sequence
- Scroll-Scrubbed Word Reveal
- RichTextEditor/index.tsx
- AboutHero.tsx
- projects/route.ts
- Masked Reveal
- Recreate the demo
- Recreate the demo
- Recreate the demo
- ProjectsStack.tsx
- Codex Browser Animation Profiling
- dompurify
- Optimize Web Animations
- interface
- interface
- interface
- scripts
- README.md
- package.json
- expected-output.md
- input.md
- @supabase/supabase-js@^2.112.3
- swiper@^14.4.0
- tailwind-merge
- motion
- @tailwindcss/line-clamp@^0.4.4
- eslint.config.mjs
- postcss.config.mjs
- react

## God Nodes (most connected - your core abstractions)
1. `react` - 41 edges
2. `Button()` - 39 edges
3. `framer-motion` - 37 edges
4. `next-intl` - 34 edges
5. `Link` - 29 edges
6. `lucide-react` - 29 edges
7. `next` - 29 edges
8. `Project` - 22 edges
9. `cn()` - 21 edges
10. `WordsStagger()` - 20 edges

## Surprising Connections (you probably didn't know these)
- `HomeHeroStatement()` --indirect_call--> `getIntroDelay()`  [INFERRED]
  app/components/home/HomeHeroStatement.tsx → app/components/home/Preloader.tsx
- `LocaleLayout()` --calls--> `Footer()`  [EXTRACTED]
  app/[locale]/layout.tsx → app/components/Footer/index.tsx
- `ProjectFormFieldsProps` --references--> `Project`  [EXTRACTED]
  app/components/admin/ProjectFormFields.tsx → app/types/projects.ts
- `AdminProjectListProps` --references--> `Project`  [EXTRACTED]
  app/components/admin/AdminProjectList.tsx → app/types/projects.ts
- `ProjectCardProps` --references--> `Project`  [EXTRACTED]
  app/components/ProjectsList/ProjectCard.tsx → app/types/projects.ts

## Import Cycles
- None detected.

## Communities (41 total, 10 thin omitted)

### Community 0 - "react"
Cohesion: 0.11
Nodes (27): AdminProjectsPage(), AdminProjectsContent(), ViewMode, ease, Field(), Panel(), ProjectFormFields(), ProjectFormFieldsProps (+19 more)

### Community 1 - "Button"
Cohesion: 0.10
Nodes (35): AdminLoginPage(), AboutHero(), AdminLoginForm(), AdminTopBar(), AdminTopBarProps, ViewMode, DotGrid(), Rings() (+27 more)

### Community 2 - "next"
Cohesion: 0.11
Nodes (18): FooterReveal(), Header(), HtmlLang(), MenuModal(), MenuModalProps, PageTransition(), SmoothScrollProvider(), ProgressiveBlur() (+10 more)

### Community 3 - "lucide-react"
Cohesion: 0.10
Nodes (25): BackToTopButton(), blobs, FooterAura(), blurIn, FooterEmail(), ease, FooterRise(), FooterWords() (+17 more)

### Community 4 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 5 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, tailwindcss@^4, @tailwindcss/postcss@^4, @types/dompurify@^3.2.0, @types/node@^20, @types/react@^19, @types/react-dom@^19, typescript@^5 (+7 more)

### Community 6 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, clsx@^2.1.1, firebase-admin@^13.10.0, framer-motion@^12.35.0, lucide-react@^1.74.0, moment@^2.30.1, next@16.3.0, next-intl@^4.13.6 (+13 more)

### Community 7 - "🔐 Guia do Painel Administrativo"
Cohesion: 0.10
Nodes (20): 📝 Adicionar Novo Projeto, Alterando a Senha, 🗃️ Arquivar Projetos, Campos Obrigatórios, Campos Opcionais, 🚀 Como Acessar, 🔒 Configurações de Segurança, ✍️ Editor Rich Text (+12 more)

### Community 8 - "ProjectDescription.tsx"
Cohesion: 0.08
Nodes (32): AdminProjectListProps, ease, ProjectDescription(), ReadingProgress(), ProjectsList(), CardSize, ProjectCard(), ProjectCardProps (+24 more)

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
Cohesion: 0.14
Nodes (12): RichTextEditorProps, ResizableImage, @tiptap/extension-image@^3.30.0, @tiptap/extension-link@^3.30.0, @tiptap/extension-placeholder@^3.30.0, @tiptap/react@^3.30.0, @tiptap/starter-kit@^3.30.0, @tiptap/extension-image (+4 more)

### Community 14 - "AboutHero.tsx"
Cohesion: 0.19
Nodes (14): socialIcons, StatKey, AboutTimeline(), ease, getTimeline(), socials, stats, timelineEn (+6 more)

### Community 15 - "projects/route.ts"
Cohesion: 0.17
Nodes (22): DELETE(), failure(), GET(), isAuthorized(), POST(), PUT(), unauthorized(), isAuthorized() (+14 more)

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

### Community 20 - "ProjectsStack.tsx"
Cohesion: 0.23
Nodes (12): BrandIcon(), Client(), HomeClients(), HomeProjects(), Preloader(), ProjectsStack(), StackCard(), summary() (+4 more)

### Community 21 - "Codex Browser Animation Profiling"
Cohesion: 0.29
Nodes (6): Attach To Codex Browser, Codex Browser Animation Profiling, CSS Animation Profiler, Idle And Route-Cycle Checks, Memory And Leak Audit Sampler, Suggested Measurement Pass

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

### Community 29 - "package.json"
Cohesion: 0.12
Nodes (15): class-variance-authority@^0.7.1, @headlessui/react@^2.2.10, lenis@^1.3.26, @phosphor-icons/react@^2.1.10, react-dropzone@^15.0.0, @vercel/analytics@^1.6.1, name, private (+7 more)

### Community 37 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.0, eslint, eslint-config-next

### Community 40 - "react"
Cohesion: 0.10
Nodes (21): AdminProjectList(), disciplineLabel, ease, Tab, ease, ProjectsIndex(), ease, layout (+13 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `react` to `react`, `Button`, `next`, `lucide-react`, `dependencies`, `ProjectDescription.tsx`, `AboutHero.tsx`, `projects/route.ts`, `ProjectsStack.tsx`, `package.json`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10634920634920635 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `react`, `Button`, `next`, `lucide-react`, `dependencies`, `ProjectDescription.tsx`, `RichTextEditor/index.tsx`, `AboutHero.tsx`, `ProjectsStack.tsx`, `package.json`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.10431372549019607 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `react` to `react`, `Button`, `next`, `lucide-react`, `dependencies`, `ProjectDescription.tsx`, `AboutHero.tsx`, `ProjectsStack.tsx`, `package.json`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.11229946524064172 - nodes in this community are weakly interconnected._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.10256410256410256 - nodes in this community are weakly interconnected._