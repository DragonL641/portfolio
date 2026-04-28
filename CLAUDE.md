# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static personal resume/portfolio site built with Next.js 16 (App Router), statically exported via `output: "export"`. Single-page app with tab-based navigation, bilingual (zh-CN default, en) via next-intl. No server runtime, no API routes, no middleware.

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Build static export to `out/`
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint

## Architecture

### Routing & i18n

- Root `src/app/page.tsx` redirects to `/zh-CN`. The real app lives at `src/app/[locale]/page.tsx`.
- `src/app/layout.tsx` is a pass-through — the HTML shell (fonts, `<html lang>`, `NextIntlClientProvider`) is in `src/app/[locale]/layout.tsx`.
- i18n chain: `src/i18n/routing.ts` (locales: `zh-CN`, `en`) → `navigation.ts` (exports locale-aware `Link`, `useRouter`, etc.) → `request.ts` (server-side message loading).
- No middleware (incompatible with static export). Root `page.tsx` handles default locale redirect instead.
- `generateStaticParams` on `[locale]/page.tsx` enables full static export.

### Single-Page App Structure

`src/components/SinglePageApp.tsx` is the central client component. It manages tab state (`home` | `education` | `experience` | `projects` | `skills`) and conditionally renders one section at a time. All sections are `"use client"` components.

- `src/components/sections/` — `Hero`, `TabNav`, `AboutSection`, `ExperienceSection`, `SkillsSection`, `ProjectsSection`, `EducationSection`, `FooterSection`
- `src/components/layout/LanguageSwitcher.tsx` — Pill-style locale toggle

### Content Layer

All content (bio, experience entries, skills, projects, education, social links) is embedded directly in the i18n message JSON files (`src/messages/zh-CN.json`, `src/messages/en.json`) using structured keys. There is no separate data layer or `src/data/` directory. Components access content via `t()` for strings and `t.raw()` for structured data arrays.

### Styling

- Tailwind CSS v4 with `@tailwindcss/postcss` plugin (no `tailwind.config.js`)
- Design tokens in `src/app/globals.css` under `@theme inline` — custom blue palette (`--color-primary: #0E6BA8`, `--color-background: #EDF9FE`, etc.)
- Fonts loaded via `next/font`: Inter (body/heading/caption), Caveat (signature/cursive), Noto Sans SC (CJK fallback), Noto Sans KR (CJK fallback)
- Images unoptimized in `next.config.ts` for static export compatibility
- `framer-motion` used for section entry animations (fade-in, slide-up)
- `lucide-react` for UI icons + `@iconify/react` for brand logos (Logos icon family)

### Key Conventions

- Path alias `@/*` maps to `src/*`
- Translation keys use dot notation matching JSON structure (e.g., `hero.greeting.text`)
- ESLint uses flat config format (`eslint.config.mjs`) with Next.js core-web-vitals + TypeScript presets
