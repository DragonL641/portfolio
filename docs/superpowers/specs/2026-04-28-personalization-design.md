# Personalization Design Spec

Date: 2026-04-28

## Goal

Replace all placeholder data with real personal information and upgrade UI components using shadcn/ui, keeping the existing blue theme and framer-motion animations.

## Personal Data

- **Name:** Liu Ziyi
- **Email:** zachary.liu.ziyi@outlook.com
- **Phone:** +86-182-7928-2183
- **Location:** China
- **LinkedIn:** https://www.linkedin.com/in/dragon-liu-182462373/
- **GitHub:** DragonL641

## Section-by-Section Design

### 1. Hero

- Profile photo: keep existing `/portfolio/images/hero.png`
- Name: "Liu Ziyi" (signature font preserved)
- Subtitle: "软件开发工程师 · 后端开发 & 研究者"
- Social buttons: GitHub, Email, LinkedIn — shadcn `Button` outline variant
- Resume download: shadcn `Button` primary variant

### 2. About

- Bio rewritten to highlight: backend development + reliability engineering research background
- Contact card: shadcn `Card` component with email, phone, location
- Social links removed from About (already in Hero)

### 2.5 Personal Showcase (new section, replaces Interests)

- Layout: masterPortfolio-style alternating left-image-right-text rows
- Each item: image + title + tags (shadcn `Badge`) + description lines
- 4 placeholder items: 登山徒步, 摄影, 开源项目, 旅行探索
- Images: gradient + emoji placeholder, to be replaced with real photos
- Responsive: side-by-side on desktop, stacked on mobile
- Data in i18n JSON: image path + title + tags + description lines

### 3. Experience

Keep `CardWithLogo` component (circular logo + card body). Replace data:

1. **华为** (2024-present) — Developer / CIE / SRE / MDE
   - Large carrier network maintenance platform, 50k+ lines contributed
   - System reliability, CI/CD pipeline, security vulnerability response

2. **深信服** (2023) — Sales Manager
   - Cybersecurity product marketing, customer needs analysis

### 4. Education

Keep `CardWithLogo`. Replace data:

1. **西北工业大学** (2020-2023) — MS, Mechanical Engineering
   - Research: reliability engineering & optimization
   - Published 1 SCI paper

2. **陕西科技大学** (2016-2020) — BS

### 5. Skills

Three grouped card sections:

1. **Technical Skills** — Badges grouped by category:
   - Backend: Spring Boot, Maven, ORM (MyBatis/JPA)
   - Infrastructure: Linux, Prometheus, CI/CD Pipeline
   - Security: SBOM management, CVE response

2. **Language Ability** — replacing Certifications:
   - English: IELTS 7.5 | TOEIC 900 | CET-6
   - Chinese: Native

### 6. Projects

- Only SkillPanel for now (other projects can be added later)
- Keep `ProjectCard` style, migrate to shadcn `Card`

### 7. Footer

- Copyright + social link icons (GitHub, Email, LinkedIn)
- Keep existing simple style

## Technical Approach

- **UI Library:** shadcn/ui (Button, Badge, Card, Separator)
- **Components to migrate:** social links → shadcn Button, contact card → shadcn Card, skill tags → shadcn Badge
- **Keep unchanged:** CardWithLogo circular logo layout, ProjectCard structure, framer-motion animations, blue theme tokens
- **Data:** all content in i18n JSON (`src/messages/zh-CN.json`, `src/messages/en.json`)

## Files to Modify

- `src/messages/zh-CN.json` — replace all placeholder data with real info
- `src/messages/en.json` — English translations of real info
- `src/components/sections/Hero.tsx` — shadcn Button for social links
- `src/components/sections/AboutSection.tsx` — shadcn Card for contact, rewrite bio
- `src/components/sections/SkillsSection.tsx` — grouped badges + language ability section
- `src/components/sections/ExperienceSection.tsx` — update data rendering
- `src/components/sections/EducationSection.tsx` — update data rendering
- `src/components/sections/ProjectsSection.tsx` — update data
- `src/components/sections/FooterSection.tsx` — update social links
- `src/components/SinglePageApp.tsx` — add new showcase section tab or placement
- New: `src/components/sections/ShowcaseSection.tsx` — personal showcase component

## Assets Needed (user to provide)

- Huawei logo
- Sangfor logo
- NWPU logo
- SUST logo
- Personal showcase photos (4+ images)
