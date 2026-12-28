# Graph Report - terza-primeiro  (2026-12-28)

## Corpus Check
- 123 files · ~40,088 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 16, (none) 2, .ico 1)

## Summary
- 643 nodes · 1459 edges · 50 communities (32 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0e80d5c5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Button
- [locale]/layout.tsx
- lucide-react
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
- seo.ts
- Codex Browser Animation Profiling
- next-intl
- Optimize Web Animations
- interface
- interface
- interface
- scripts
- README.md
- package.json
- expected-output.md
- input.md
- next
- app/layout.tsx
- tailwind-merge
- motion
- @tailwindcss/line-clamp@^0.4.4
- buildMetadata
- postcss.config.mjs
- clsx
- firebase
- firebase-admin
- lenis
- moment@^2.30.1
- radix-ui
- react-dom@19.2.8
- react-dropzone
- react-router-dom@^7.18.2
- @vercel/analytics

## God Nodes (most connected - your core abstractions)
1. `Button()` - 45 edges
2. `next-intl` - 42 edges
3. `react` - 42 edges
4. `next` - 39 edges
5. `framer-motion` - 38 edges
6. `Link` - 31 edges
7. `lucide-react` - 31 edges
8. `Project` - 25 edges
9. `projectSlug()` - 24 edges
10. `WordsStagger()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `buildMetadata()`  [EXTRACTED]
  app/[locale]/about/page.tsx → app/lib/seo.ts
- `SobreMim()` --calls--> `AboutHero()`  [EXTRACTED]
  app/[locale]/about/page.tsx → app/components/about/AboutHero.tsx
- `SobreMim()` --calls--> `AboutTimeline()`  [EXTRACTED]
  app/[locale]/about/page.tsx → app/components/about/AboutTimeline.tsx
- `LocaleLayout()` --calls--> `Footer()`  [EXTRACTED]
  app/[locale]/layout.tsx → app/components/Footer/index.tsx
- `LocaleLayout()` --calls--> `Header()`  [EXTRACTED]
  app/[locale]/layout.tsx → app/components/Header/index.tsx

## Import Cycles
- None detected.

## Communities (50 total, 18 thin omitted)

### Community 0 - "react"
Cohesion: 0.11
Nodes (28): AdminProjectsPage(), AdminProjectList(), AdminProjectsContent(), ViewMode, AdminTopBar(), ease, Field(), Panel() (+20 more)

### Community 1 - "Button"
Cohesion: 0.09
Nodes (43): AdminLoginPage(), AboutHero(), AdminLoginForm(), AdminTopBarProps, ViewMode, Header(), DotGrid(), Rings() (+35 more)

### Community 2 - "[locale]/layout.tsx"
Cohesion: 0.24
Nodes (5): FooterReveal(), PageTransition(), SmoothScrollProvider(), SITE_NAME, LocaleLayout()

### Community 3 - "lucide-react"
Cohesion: 0.06
Nodes (41): BackToTopButton(), blobs, FooterAura(), blurIn, FooterEmail(), ease, FooterRise(), FooterWords() (+33 more)

### Community 4 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 5 - "devDependencies"
Cohesion: 0.10
Nodes (20): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/dompurify@^3.2.0, @types/node@^20 (+12 more)

### Community 6 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, dompurify@^3.4.13, framer-motion@^12.35.0, lucide-react@^1.74.0, next@16.3.0, next-intl@^4.13.6, react@19.2.8, react-icons@^5.7.0 (+11 more)

### Community 7 - "🔐 Guia do Painel Administrativo"
Cohesion: 0.10
Nodes (20): 📝 Adicionar Novo Projeto, Alterando a Senha, 🗃️ Arquivar Projetos, Campos Obrigatórios, Campos Opcionais, 🚀 Como Acessar, 🔒 Configurações de Segurança, ✍️ Editor Rich Text (+12 more)

### Community 8 - "Project"
Cohesion: 0.06
Nodes (54): AdminProjectListProps, disciplineLabel, ease, Tab, ease, ProjectsIndex(), ease, layout (+46 more)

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
Nodes (15): socialIcons, StatKey, AboutTimeline(), ease, getTimeline(), socials, stats, timelineEn (+7 more)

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

### Community 20 - "seo.ts"
Cohesion: 0.18
Nodes (13): absoluteUrl(), alternatesFor(), DEFAULT_LOCALE, DEFAULT_OG_IMAGE, HREFLANG, HTML_LANG, Locale, LOCALES (+5 more)

### Community 21 - "Codex Browser Animation Profiling"
Cohesion: 0.29
Nodes (6): Attach To Codex Browser, Codex Browser Animation Profiling, CSS Animation Profiler, Idle And Route-Cycle Checks, Memory And Leak Audit Sampler, Suggested Measurement Pass

### Community 22 - "next-intl"
Cohesion: 0.25
Nodes (7): routing, LEGACY_PROJECT_IDS, LOCALE_PREFIXES, nextConfig, withNextIntl, config, next-intl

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
Cohesion: 0.14
Nodes (13): class-variance-authority@^0.7.1, @headlessui/react@^2.2.10, @phosphor-icons/react@^2.1.10, @supabase/supabase-js@^2.112.3, @tiptap/react@^3.30.0, name, private, version (+5 more)

### Community 32 - "next"
Cohesion: 0.21
Nodes (6): metadata, Lightbox(), LightboxProps, ease, ProjectGallery(), next

### Community 33 - "app/layout.tsx"
Cohesion: 0.24
Nodes (7): HtmlLang(), bricolage, instrument, odasans, RootLayout(), htmlLang(), isLocale()

### Community 37 - "buildMetadata"
Cohesion: 0.28
Nodes (7): buildMetadata(), generateMetadata(), SobreMim(), generateMetadata(), generateMetadata(), ProjectsPage(), revalidate

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `react`, `Button`, `[locale]/layout.tsx`, `lucide-react`, `app/layout.tsx`, `buildMetadata`, `dependencies`, `Project`, `AboutHero.tsx`, `projects/route.ts`, `seo.ts`, `next-intl`, `package.json`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10668563300142248 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `next-intl` to `next`, `Button`, `app/layout.tsx`, `lucide-react`, `[locale]/layout.tsx`, `buildMetadata`, `dependencies`, `Project`, `AboutHero.tsx`, `package.json`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.09114183307731695 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lucide-react` to `react`, `Button`, `[locale]/layout.tsx`, `app/layout.tsx`, `next`, `dependencies`, `Project`, `AboutHero.tsx`, `package.json`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.0642243328810493 - nodes in this community are weakly interconnected._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._