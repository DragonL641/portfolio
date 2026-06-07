# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static personal resume/portfolio site built with Next.js 16 (App Router), statically exported via `output: "export"`. Deployed with `basePath: "/portfolio"`. Single-page app with tab-based navigation, bilingual (zh-CN default, en) via next-intl v4. No server runtime, no API routes, no middleware.

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Run `prebuild` (zips `public/resume/` → `public/resume.zip`) then static export to `out/`
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint

## Architecture

### Routing & i18n

- Root `src/app/page.tsx` redirects to `/zh-CN`. The real app lives at `src/app/[locale]/page.tsx`.
- `src/app/layout.tsx` holds the HTML shell (fonts, `<html>`, `<body>`, `<Providers>`) — it is NOT a pass-through.
- i18n chain: `src/i18n/routing.ts` (uses `defineRouting` from next-intl v4, locales: `zh-CN`, `en`) → `navigation.ts` (exports locale-aware `Link`, `useRouter`, etc. via `createNavigation`) → `request.ts` (server-side message loading with `hasLocale`).
- No middleware (incompatible with static export). Root `page.tsx` handles default locale redirect instead.
- `generateStaticParams` on `[locale]/page.tsx` enables full static export.

### Single-Page App Structure

`src/components/SinglePageApp.tsx` is the central client component. It manages tab state (`home` | `education` | `experience` | `projects` | `skills`) and conditionally renders one section at a time. All sections are `"use client"` components.

- `src/components/sections/` — `Hero`, `TabNav`, `AboutSection`, `ShowcaseSection`, `ExperienceSection`, `SkillsSection`, `ProjectsSection`, `EducationSection`, `FooterSection`
- `src/components/ui/` — Reusable UI cards (`CardWithLogo`, `ProjectCard`)
- `src/components/layout/LanguageSwitcher.tsx` — Pill-style locale toggle
- `src/components/LangUpdater.tsx` — Syncs `document.documentElement.lang` with current locale via `useEffect`
- `src/components/Providers.tsx` — Client wrapper placeholder (currently a pass-through, ready for future providers)

### Content Layer

All content (bio, experience entries, skills, projects, education, social links) is embedded directly in the i18n message JSON files (`src/messages/zh-CN.json`, `src/messages/en.json`) using structured keys. Components access content via `t()` for strings and `t.raw()` for structured data arrays.

### Styling

- Tailwind CSS v4 with `@tailwindcss/postcss` plugin (no `tailwind.config.js`)
- **Design system reference**: `DESIGN.md` in project root — Notion-inspired design system with full color palette, typography rules, component specs, shadow system, and spacing. Follow it for all UI work.
- Design tokens in `src/app/globals.css` under `@theme` block — Notion-inspired warm neutral palette: `#ffffff`/`#f6f5f4` backgrounds, Notion Blue (`#0075de`), near-black text (`rgba(0,0,0,0.95)`), whisper borders (`rgba(0,0,0,0.1)`)
- shadcn/ui using `base-nova` style with `@base-ui/react` primitives (not Radix)
- Notion-style shadows: `var(--shadow-card)` (4-layer) and `var(--shadow-deep)` (5-layer)
- Fonts loaded via `next/font`: Inter (body/heading/caption), Caveat (signature/cursive), Noto Sans SC/KR (CJK fallback)
- Images unoptimized in `next.config.ts` for static export compatibility
- `motion` (v12, formerly framer-motion) used for section entry animations (fade-in, slide-up, alternating x-axis)
- `lucide-react` for UI icons + `@iconify/react` for brand logos

### Key Conventions

- Path alias `@/*` maps to `src/*`
- Translation keys use dot notation matching JSON structure (e.g., `hero.greeting.text`)
- ESLint uses flat config format (`eslint.config.mjs`) with Next.js core-web-vitals + TypeScript presets

## Deployment

Push to `main` triggers GitHub Actions (`.github/workflows/deploy.yml`): lint → build → deploy to GitHub Pages. No manual deployment steps needed.
