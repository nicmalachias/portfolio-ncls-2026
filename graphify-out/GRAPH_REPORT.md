# Graph Report - portfolio-ncls-2026  (2026-12-28)

## Corpus Check
- 125 files · ~40,223 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: .ttf 16, (none) 1, .ico 1)

## Summary
- 642 nodes · 1465 edges · 47 communities (30 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `80f60ca6`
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
- @tiptap/extension-placeholder
- AboutHero.tsx
- projects/route.ts
- Masked Reveal
- Recreate the demo
- Recreate the demo
- Recreate the demo
- next
- Codex Browser Animation Profiling
- eslint.config.mjs
- Optimize Web Animations
- interface
- interface
- interface
- scripts
- README.md
- class-variance-authority
- expected-output.md
- input.md
- @headlessui/react@^2.2.10
- simple-icons
- tailwind-merge
- motion
- @supabase/supabase-js@^2.112.3
- @tiptap/extension-link
- postcss.config.mjs
- @tiptap/starter-kit
- Animations/index.ts
- lenis
- moment@^2.30.1
- radix-ui
- react-dom@19.2.8
- @vercel/analytics

## God Nodes (most connected - your core abstractions)
1. `Button()` - 45 edges
2. `next-intl` - 42 edges
3. `react` - 42 edges
4. `next` - 39 edges
5. `framer-motion` - 38 edges
6. `lucide-react` - 37 edges
7. `Link` - 31 edges
8. `Project` - 25 edges
9. `projectSlug()` - 24 edges
10. `WordsStagger()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Footer()` --calls--> `LinkedinIcon`  [EXTRACTED]
  app/components/Footer/index.tsx → app/components/ui/brand-icons.tsx
- `LocaleLayout()` --calls--> `Footer()`  [EXTRACTED]
  app/[locale]/layout.tsx → app/components/Footer/index.tsx
- `Header()` --calls--> `Button()`  [EXTRACTED]
  app/components/Header/index.tsx → app/components/ui/button.tsx
- `Header()` --calls--> `useTheme()`  [EXTRACTED]
  app/components/Header/index.tsx → app/hooks/useTheme.ts
- `Header()` --calls--> `Link`  [EXTRACTED]
  app/components/Header/index.tsx → app/i18n/navigation.ts

## Import Cycles
- None detected.

## Communities (47 total, 17 thin omitted)

### Community 0 - "react"
Cohesion: 0.11
Nodes (28): AdminProjectsPage(), AdminProjectList(), AdminProjectsContent(), ViewMode, ease, Field(), Panel(), ProjectFormFields() (+20 more)

### Community 1 - "Button"
Cohesion: 0.06
Nodes (51): AdminLoginPage(), AboutHero(), AdminLoginForm(), AdminTopBar(), AdminTopBarProps, ViewMode, DotGrid(), Rings() (+43 more)

### Community 2 - "AboutHero.tsx"
Cohesion: 0.15
Nodes (16): socialIcons, StatKey, ease, socials, stats, timelineEn, timelinePt, Header() (+8 more)

### Community 3 - "Footer/index.tsx"
Cohesion: 0.17
Nodes (15): BackToTopButton(), blobs, FooterAura(), blurIn, FooterEmail(), ease, FooterRise(), FooterWords() (+7 more)

### Community 4 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 5 - "devDependencies"
Cohesion: 0.15
Nodes (18): devDependencies, tailwindcss@^4, @tailwindcss/postcss@^4, @types/dompurify@^3.2.0, @types/node@^20, @types/react@^19, @types/react-dom@^19, typescript@^5 (+10 more)

### Community 6 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, clsx@^2.1.1, dompurify@^3.4.13, firebase-admin@^13.10.0, framer-motion@^12.35.0, lucide-react@^1.74.0, next@16.3.0, next-intl@^4.13.6 (+14 more)

### Community 7 - "🔐 Guia do Painel Administrativo"
Cohesion: 0.10
Nodes (20): 📝 Adicionar Novo Projeto, Alterando a Senha, 🗃️ Arquivar Projetos, Campos Obrigatórios, Campos Opcionais, 🚀 Como Acessar, 🔒 Configurações de Segurança, ✍️ Editor Rich Text (+12 more)

### Community 8 - "Project"
Cohesion: 0.09
Nodes (45): AdminProjectListProps, disciplineLabel, ease, Tab, HomeProjects(), ease, ProjectsIndex(), ease (+37 more)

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

### Community 14 - "AboutHero.tsx"
Cohesion: 0.17
Nodes (17): AboutTimeline(), getTimeline(), BrandIcon(), Client(), HomeClients(), Preloader(), ReadingProgress(), Accordion() (+9 more)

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
Cohesion: 0.06
Nodes (38): metadata, FooterReveal(), HtmlLang(), PageTransition(), SmoothScrollProvider(), bricolage, instrument, odasans (+30 more)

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

### Community 29 - "class-variance-authority"
Cohesion: 0.33
Nodes (4): class-variance-authority@^0.7.1, @tiptap/extension-image@^3.30.0, class-variance-authority, @tiptap/extension-image

### Community 41 - "Animations/index.ts"
Cohesion: 0.11
Nodes (19): db, firebaseConfig, storage, fadeIn, fadeInDown, fadeInLeft, fadeInLeftBlur, fadeInRightBlur (+11 more)

## Knowledge Gaps
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `react`, `Button`, `AboutHero.tsx`, `Footer/index.tsx`, `devDependencies`, `dependencies`, `Project`, `AboutHero.tsx`, `projects/route.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10960960960960961 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `Project` to `Button`, `AboutHero.tsx`, `Footer/index.tsx`, `devDependencies`, `dependencies`, `Animations/index.ts`, `AboutHero.tsx`, `next`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.06464883925947693 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Button` to `react`, `AboutHero.tsx`, `Footer/index.tsx`, `devDependencies`, `dependencies`, `Project`, `Animations/index.ts`, `AboutHero.tsx`, `next`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._