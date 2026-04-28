# Personalization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace all placeholder data with real personal info and upgrade UI components using shadcn/ui.

**Architecture:** Keep existing single-page tab structure. Add shadcn/ui for Button/Badge/Card components. Create new ShowcaseSection. All content in i18n JSON files.

**Tech Stack:** Next.js 16, shadcn/ui, Tailwind CSS v4, framer-motion, next-intl

---

### Task 1: Initialize shadcn/ui

**Files:**
- Create: `components.json`
- Modify: `package.json`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Run shadcn init**

Run:
```bash
npx shadcn@latest init -d
```

If prompted for style/color, choose defaults. This creates `components.json` and installs `@radix-ui` primitives, `class-variance-authority`, `clsx`, `tailwind-merge`.

- [ ] **Step 2: Install needed shadcn components**

Run:
```bash
npx shadcn@latest add button badge card separator
```

This creates:
- `src/components/ui/button.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/separator.tsx`

- [ ] **Step 3: Verify shadcn CSS variables don't conflict**

After init, `globals.css` will have CSS variables added by shadcn (like `--background`, `--foreground`, `--primary`, etc. under `:root`). These use a different naming convention (no `--color-` prefix). Keep both — our custom `--color-*` tokens are used via Tailwind `text-text`, `bg-primary` etc. The shadcn variables are used by shadcn components internally.

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: Build succeeds with no errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: initialize shadcn/ui with button, badge, card, separator"
```

---

### Task 2: Update zh-CN.json with real data

**Files:**
- Modify: `src/messages/zh-CN.json` (full rewrite of all placeholder values)

- [ ] **Step 1: Replace entire zh-CN.json content**

Replace the full file content of `src/messages/zh-CN.json` with:

```json
{
  "metadata": {
    "title": "Liu Ziyi - 个人简历",
    "description": "软件开发工程师个人简历网站"
  },
  "tabs": {
    "home": "首页",
    "education": "教育",
    "experience": "经历",
    "projects": "项目",
    "skills": "技能"
  },
  "hero": {
    "greeting": "你好，我是",
    "name": "Liu Ziyi",
    "subtitle": "软件开发工程师 · 后端开发 & 研究者",
    "resumeLink": "/resume.zip",
    "resumeLabel": "下载简历"
  },
  "about": {
    "eyebrow": "关于我",
    "title": "关于",
    "bioParagraphs": [
      "软件开发工程师，专注于后端开发和系统可靠性工程。在华为大型运营商网络维护平台中担任多个核心角色，贡献超过 5 万行代码。",
      "拥有可靠性工程与优化研究背景，发表 SCI 论文一篇。擅长将工程实践与研究方法相结合，解决复杂系统问题。"
    ],
    "contact": {
      "email": { "label": "邮箱", "value": "zachary.liu.ziyi@outlook.com" },
      "phone": { "label": "电话", "value": "+86-182-7928-2183" },
      "location": { "label": "地址", "value": "中国" }
    },
    "contactTitle": "联系方式"
  },
  "showcase": {
    "title": "What I Do?",
    "items": [
      {
        "title": "登山徒步",
        "tags": ["户外", "探险"],
        "description": "⚡ 热爱挑战自然，在山间寻找灵感与宁静\n⚡ 用脚步丈量世界，用镜头记录沿途风景",
        "image": "/portfolio/images/showcase/hiking.jpg"
      },
      {
        "title": "摄影",
        "tags": ["风光", "人文"],
        "description": "⚡ 记录生活中的光影瞬间\n⚡ 用镜头捕捉世界的美与真实",
        "image": "/portfolio/images/showcase/photography.jpg"
      },
      {
        "title": "开源项目",
        "tags": ["GitHub", "创造"],
        "description": "⚡ 用代码解决实际问题，享受创造的乐趣\n⚡ 在开源社区中学习与分享",
        "image": "/portfolio/images/showcase/opensource.jpg"
      },
      {
        "title": "旅行探索",
        "tags": ["探索", "体验"],
        "description": "⚡ 去看看更大的世界，体验不同的文化\n⚡ 在旅途中成长，在探索中发现自我",
        "image": "/portfolio/images/showcase/travel.jpg"
      }
    ]
  },
  "experience": {
    "title": "工作经历",
    "sections": [
      {
        "title": "工作",
        "items": [
          {
            "company": "华为",
            "role": "开发工程师 · CIE / SRE / MDE",
            "period": "2024 — 至今",
            "location": "",
            "description": "大型运营商网络维护平台核心开发者，累计贡献超过 5 万行代码。负责系统可靠性保障、CI/CD 流水线建设与安全漏洞响应。",
            "logo": "/images/company/huawei.png"
          },
          {
            "company": "深信服",
            "role": "销售经理",
            "period": "2023 — 2024",
            "location": "",
            "description": "网络安全产品市场推广与客户需求分析。",
            "logo": "/images/company/sangfor.png"
          }
        ]
      }
    ]
  },
  "skills": {
    "title": "技能",
    "techSkills": [
      {
        "title": "后端开发",
        "items": [
          { "name": "Spring Boot", "icon": "logos:spring-icon" },
          { "name": "Maven", "icon": "logos:maven-icon" },
          { "name": "MyBatis / JPA", "icon": "logos:hibernate-icon" },
          { "name": "消息队列", "icon": "logos:rabbitmq-icon" }
        ]
      },
      {
        "title": "基础设施",
        "items": [
          { "name": "Linux", "icon": "logos:linux-tux" },
          { "name": "Prometheus", "icon": "logos:prometheus" },
          { "name": "CI/CD Pipeline", "icon": "logos:jenkins" },
          { "name": "Git", "icon": "logos:git-icon" }
        ]
      },
      {
        "title": "安全工程",
        "items": [
          { "name": "SBOM 管理", "icon": "lucide:shield-check" },
          { "name": "CVE 漏洞响应", "icon": "lucide:bug" }
        ]
      }
    ],
    "languagesTitle": "语言能力",
    "languages": [
      { "name": "英语", "level": "雅思 7.5 · 托业 900 · CET-6" },
      { "name": "中文", "level": "母语" }
    ],
    "languageScores": {
      "title": "英语能力",
      "items": [
        { "name": "IELTS", "score": "7.5" },
        { "name": "TOEIC", "score": "900" },
        { "name": "CET-6", "score": "通过" }
      ]
    }
  },
  "projects": {
    "title": "项目",
    "viewProject": "查看项目",
    "items": [
      {
        "title": "SkillPanel",
        "description": "Claude Code Skills 管理工具，提供自定义技能的目录浏览与一键启停、插件技能查看、AI 智能分析以及批量操作功能。",
        "tags": ["TypeScript", "React", "Express", "Vite", "Tailwind CSS"],
        "link": "https://github.com/DragonL641/SkillPanel"
      }
    ]
  },
  "education": {
    "title": "教育经历",
    "degrees": [
      {
        "university": "西北工业大学",
        "major": "机械工程（硕士）",
        "period": "2020 — 2023",
        "courses": "研究方向：可靠性工程与优化 | 发表 SCI 论文 1 篇",
        "honor": "SCI 论文",
        "logo": "/images/university/nwpu.png"
      },
      {
        "university": "陕西科技大学",
        "major": "本科",
        "period": "2016 — 2020",
        "courses": "",
        "honor": "",
        "logo": "/images/university/sust.png"
      }
    ]
  },
  "socialLinks": [
    { "name": "GitHub", "url": "https://github.com/DragonL641", "icon": "lucide:github" },
    { "name": "LinkedIn", "url": "https://www.linkedin.com/in/dragon-liu-182462373/", "icon": "lucide:linkedin" },
    { "name": "Email", "url": "mailto:zachary.liu.ziyi@outlook.com", "icon": "lucide:mail" }
  ],
  "footer": {
    "copyright": "© 2024 Liu Ziyi. All rights reserved."
  },
  "languageSwitcher": {
    "zh": "中文",
    "en": "EN"
  }
}
```

Key changes from placeholder data:
- Removed `about.interestsTitle` and `about.interests` (moved to showcase section)
- Added `showcase` section with 4 items
- All names/companies/education replaced with real info
- Social links: GitHub (DragonL641), LinkedIn (real URL), Email (real)
- Removed Twitter social link
- Skills: replaced frontend/backend/devops with backend/infra/security categories
- Added `skills.languageScores` for grouped English test scores
- Removed `skills.certifications` (replaced by languageScores)

- [ ] **Step 2: Commit**

```bash
git add src/messages/zh-CN.json
git commit -m "feat: replace zh-CN placeholder data with real personal info"
```

---

### Task 3: Update en.json with real data (English)

**Files:**
- Modify: `src/messages/en.json` (full rewrite)

- [ ] **Step 1: Replace entire en.json content**

Replace the full file content of `src/messages/en.json` with:

```json
{
  "metadata": {
    "title": "Liu Ziyi - Personal Resume",
    "description": "Software developer personal resume website"
  },
  "tabs": {
    "home": "Home",
    "education": "Education",
    "experience": "Experience",
    "projects": "Projects",
    "skills": "Skills"
  },
  "hero": {
    "greeting": "Hi all, I am",
    "name": "Liu Ziyi",
    "subtitle": "Software Developer · Backend Engineering & Research",
    "resumeLink": "/resume.zip",
    "resumeLabel": "Download Resume"
  },
  "about": {
    "eyebrow": "About Me",
    "title": "About",
    "bioParagraphs": [
      "Software developer focused on backend engineering and system reliability. Contributed 50k+ lines of code as a core developer on Huawei's large-scale carrier network maintenance platform.",
      "Background in reliability engineering and optimization research with one SCI publication. Skilled at combining engineering practice with research methodology to solve complex system problems."
    ],
    "contact": {
      "email": { "label": "EMAIL", "value": "zachary.liu.ziyi@outlook.com" },
      "phone": { "label": "PHONE", "value": "+86-182-7928-2183" },
      "location": { "label": "LOCATION", "value": "China" }
    },
    "contactTitle": "Get in Touch"
  },
  "showcase": {
    "title": "What I Do?",
    "items": [
      {
        "title": "Hiking & Trekking",
        "tags": ["Outdoor", "Adventure"],
        "description": "⚡ Embracing challenges in nature, finding inspiration in the mountains\n⚡ Measuring the world with footsteps, capturing scenery along the way",
        "image": "/portfolio/images/showcase/hiking.jpg"
      },
      {
        "title": "Photography",
        "tags": ["Landscape", "Culture"],
        "description": "⚡ Capturing moments of light and shadow in daily life\n⚡ Using the lens to catch the beauty and truth of the world",
        "image": "/portfolio/images/showcase/photography.jpg"
      },
      {
        "title": "Open Source",
        "tags": ["GitHub", "Creation"],
        "description": "⚡ Solving real problems with code, enjoying the joy of creation\n⚡ Learning and sharing in the open source community",
        "image": "/portfolio/images/showcase/opensource.jpg"
      },
      {
        "title": "Travel & Explore",
        "tags": ["Explore", "Experience"],
        "description": "⚡ Seeing the bigger world, experiencing different cultures\n⚡ Growing through journeys, discovering oneself through exploration",
        "image": "/portfolio/images/showcase/travel.jpg"
      }
    ]
  },
  "experience": {
    "title": "Experience",
    "sections": [
      {
        "title": "Work",
        "items": [
          {
            "company": "Huawei",
            "role": "Developer · CIE / SRE / MDE",
            "period": "2024 — Present",
            "location": "",
            "description": "Core developer on a large-scale carrier network maintenance platform, contributing 50k+ lines of code. Responsible for system reliability assurance, CI/CD pipeline development, and security vulnerability response.",
            "logo": "/images/company/huawei.png"
          },
          {
            "company": "Sangfor",
            "role": "Sales Manager",
            "period": "2023 — 2024",
            "location": "",
            "description": "Cybersecurity product marketing and customer needs analysis.",
            "logo": "/images/company/sangfor.png"
          }
        ]
      }
    ]
  },
  "skills": {
    "title": "Skills",
    "techSkills": [
      {
        "title": "Backend Development",
        "items": [
          { "name": "Spring Boot", "icon": "logos:spring-icon" },
          { "name": "Maven", "icon": "logos:maven-icon" },
          { "name": "MyBatis / JPA", "icon": "logos:hibernate-icon" },
          { "name": "Message Queue", "icon": "logos:rabbitmq-icon" }
        ]
      },
      {
        "title": "Infrastructure",
        "items": [
          { "name": "Linux", "icon": "logos:linux-tux" },
          { "name": "Prometheus", "icon": "logos:prometheus" },
          { "name": "CI/CD Pipeline", "icon": "logos:jenkins" },
          { "name": "Git", "icon": "logos:git-icon" }
        ]
      },
      {
        "title": "Security Engineering",
        "items": [
          { "name": "SBOM Management", "icon": "lucide:shield-check" },
          { "name": "CVE Response", "icon": "lucide:bug" }
        ]
      }
    ],
    "languagesTitle": "Languages",
    "languages": [
      { "name": "English", "level": "IELTS 7.5 · TOEIC 900 · CET-6" },
      { "name": "Chinese", "level": "Native" }
    ],
    "languageScores": {
      "title": "English Proficiency",
      "items": [
        { "name": "IELTS", "score": "7.5" },
        { "name": "TOEIC", "score": "900" },
        { "name": "CET-6", "score": "Passed" }
      ]
    }
  },
  "projects": {
    "title": "Projects",
    "viewProject": "View Project",
    "items": [
      {
        "title": "SkillPanel",
        "description": "A lightweight Web UI for managing Claude Code skills. Browse custom skills with enable/disable toggle, view plugin skills, and trigger AI-powered skill analysis.",
        "tags": ["TypeScript", "React", "Express", "Vite", "Tailwind CSS"],
        "link": "https://github.com/DragonL641/SkillPanel"
      }
    ]
  },
  "education": {
    "title": "Education",
    "degrees": [
      {
        "university": "Northwestern Polytechnical University",
        "major": "M.S. in Mechanical Engineering",
        "period": "2020 — 2023",
        "courses": "Research: Reliability Engineering & Optimization | Published 1 SCI paper",
        "honor": "SCI Publication",
        "logo": "/images/university/nwpu.png"
      },
      {
        "university": "Shaanxi University of Science and Technology",
        "major": "Bachelor's Degree",
        "period": "2016 — 2020",
        "courses": "",
        "honor": "",
        "logo": "/images/university/sust.png"
      }
    ]
  },
  "socialLinks": [
    { "name": "GitHub", "url": "https://github.com/DragonL641", "icon": "lucide:github" },
    { "name": "LinkedIn", "url": "https://www.linkedin.com/in/dragon-liu-182462373/", "icon": "lucide:linkedin" },
    { "name": "Email", "url": "mailto:zachary.liu.ziyi@outlook.com", "icon": "lucide:mail" }
  ],
  "footer": {
    "copyright": "© 2024 Liu Ziyi. All rights reserved."
  },
  "languageSwitcher": {
    "zh": "中文",
    "en": "EN"
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/messages/en.json
git commit -m "feat: replace en placeholder data with real personal info"
```

---

### Task 4: Update Hero.tsx with shadcn Button

**Files:**
- Modify: `src/components/sections/Hero.tsx`

- [ ] **Step 1: Update Hero.tsx**

The social links section currently uses plain `<a>` tags with manual Tailwind classes. Replace with shadcn `Button` component. Keep all framer-motion animations and layout unchanged.

Replace the social links `<div>` (lines 56-69) with:

```tsx
import { Button } from "@/components/ui/button";

// Inside the component, replace the social links section:
          <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
            {socialLinks.map((link) => (
              <Button
                key={link.name}
                variant="outline"
                size="sm"
                asChild
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Icon icon={link.icon} width={18} />
                  {link.name}
                </a>
              </Button>
            ))}
          </div>
```

For the resume download button (lines 72-81), replace with:

```tsx
          <div className="mt-5">
            <Button asChild>
              <a
                href={t("hero.resumeLink")}
                download
                className="flex items-center gap-2"
              >
                <Download size={16} />
                {t("hero.resumeLabel")}
              </a>
            </Button>
          </div>
```

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`
Expected: Hero section shows social links as shadcn outline buttons and resume as primary button.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Hero.tsx
git commit -m "feat: migrate Hero social links to shadcn Button"
```

---

### Task 5: Update AboutSection.tsx (remove interests, keep contact)

**Files:**
- Modify: `src/components/sections/AboutSection.tsx`

- [ ] **Step 1: Simplify AboutSection**

Remove the interests section entirely (it's replaced by ShowcaseSection). Keep the bio + contact card layout. Remove unused imports (`Mountain`, `ChefHat`, `Camera`, `BookOpen`, `interestIconMap`).

The updated file should be:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const contactIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "lucide:mail": Mail,
  "lucide:phone": Phone,
  "lucide:map-pin": MapPin,
};

export default function AboutSection() {
  const t = useTranslations("about");
  const bioParagraphs = t.raw("bioParagraphs") as string[];
  const contact = t.raw("contact") as {
    email: { label: string; value: string };
    phone: { label: string; value: string };
    location: { label: string; value: string };
  };

  const contactItems = [
    { value: contact.email.value, label: contact.email.label, icon: "lucide:mail", href: `mailto:${contact.email.value}` },
    { value: contact.phone.value, label: contact.phone.label, icon: "lucide:phone", href: `tel:${contact.phone.value}` },
    { value: contact.location.value, label: contact.location.label, icon: "lucide:map-pin", href: "#" },
  ];

  return (
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-heading text-[56px] font-normal leading-tight text-text">
          {t("title")}
        </p>
        <p className="mt-2 text-xl font-medium text-primary">{t("eyebrow")}</p>
      </motion.div>

      <div className="mt-8 flex flex-col gap-10 md:flex-row">
        {/* Bio */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {bioParagraphs.map((p, i) => (
            <p key={i} className="mb-4 text-base leading-relaxed text-text-light">
              {p}
            </p>
          ))}
        </motion.div>

        {/* Contact card */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="shadow-[5px_5px_5px_var(--color-card-shadow)] rounded-[7px] border border-border p-5">
            <div className="rounded-t-[7px] bg-primary px-3 py-2.5">
              <span className="text-sm font-medium text-white">{t("contactTitle")}</span>
            </div>
            <div className="mt-4 space-y-4">
              {contactItems.map((item) => {
                const IconComp = contactIconMap[item.icon];
                const inner = (
                  <>
                    {IconComp && <IconComp size={18} className="text-text-light" />}
                    <div>
                      <span className="text-xs text-text-light">{item.label}: </span>
                      <span className="text-sm font-medium">{item.value}</span>
                    </div>
                  </>
                );
                return item.href === "#" ? (
                  <div key={item.label} className="flex items-center gap-3">{inner}</div>
                ) : (
                  <a key={item.label} href={item.href} className="flex items-center gap-3 transition-colors hover:text-primary">{inner}</a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`
Expected: About section shows bio + contact card, no interests section.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/AboutSection.tsx
git commit -m "feat: simplify AboutSection, remove interests (moved to showcase)"
```

---

### Task 6: Create ShowcaseSection component

**Files:**
- Create: `src/components/sections/ShowcaseSection.tsx`

- [ ] **Step 1: Create ShowcaseSection.tsx**

Create `src/components/sections/ShowcaseSection.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function ShowcaseSection() {
  const t = useTranslations("showcase");
  const items = t.raw("items") as {
    title: string;
    tags: string[];
    description: string;
    image: string;
  }[];

  return (
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center font-heading text-[40px] font-normal leading-tight text-text">
          {t("title")}
        </p>
      </motion.div>

      {items.map((item, i) => (
        <motion.div
          key={i}
          className={`mt-10 flex flex-col items-center gap-8 md:flex-row ${
            i % 2 === 1 ? "md:flex-row-reverse" : ""
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
        >
          {/* Image side */}
          <div className="flex flex-1 items-center justify-center">
            <div className="flex h-[200px] w-[260px] items-center justify-center rounded-2xl border-2 border-border bg-gradient-to-br from-primary-light to-background-alt">
              <div className="text-center">
                <div className="text-[48px]">
                  {i === 0 ? "🏔️" : i === 1 ? "📸" : i === 2 ? "💻" : "✈️"}
                </div>
                <p className="mt-1 text-xs text-primary">图片占位</p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-text">{item.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text-light">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
```

Design notes:
- Alternating layout: odd items are left-image-right-text, even items are reversed
- Image placeholder: gradient + emoji (to be replaced with real photos later)
- Tags use shadcn `Badge` component
- Description uses `whitespace-pre-line` to render `\n` as line breaks
- Responsive: flex-col on mobile, flex-row on desktop

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/ShowcaseSection.tsx
git commit -m "feat: add ShowcaseSection with alternating layout"
```

---

### Task 7: Update SkillsSection.tsx (replace certs with language scores)

**Files:**
- Modify: `src/components/sections/SkillsSection.tsx`

- [ ] **Step 1: Update SkillsSection**

Replace the certifications section (lines 88-118) with a language scores section using shadcn `Badge`. Keep the tech skills and languages sections as-is (data changes come from i18n JSON).

The certifications block reads from `t.raw("certifications")` which no longer exists in the JSON. Replace it with `languageScores`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Monitor, Server, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SkillsSection() {
  const t = useTranslations("skills");
  const techSkills = t.raw("techSkills") as {
    title: string;
    items: { name: string; icon: string }[];
  }[];
  const languages = t.raw("languages") as { name: string; level: string }[];
  const languageScores = t.raw("languageScores") as {
    title: string;
    items: { name: string; score: string }[];
  };

  return (
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center font-heading text-[60px] font-normal leading-tight">
          {t("title")}
        </p>
      </motion.div>

      {/* Skill sections - alternating layout */}
      {techSkills.map((category, ci) => (
        <motion.div
          key={ci}
          className="mt-10 flex flex-col items-center gap-4 md:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: ci * 0.15 }}
        >
          {/* Icon/illustration side */}
          <div className={`flex-1 ${ci % 2 === 1 ? "md:order-2" : ""}`}>
            <div className="flex items-center justify-center">
              <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-primary/10">
                {ci === 0 ? <Monitor size={56} className="text-primary" /> :
                 ci === 1 ? <Server size={56} className="text-primary" /> :
                 <Wrench size={56} className="text-primary" />}
              </div>
            </div>
          </div>

          {/* Skills list side */}
          <div className={`ml-0 flex-1 md:ml-[50px] ${ci % 2 === 1 ? "md:order-1 md:ml-0 md:mr-[50px]" : ""}`}>
            <p className="font-heading text-[30px] font-medium">{category.title}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {category.items.map((skill, si) => (
                <span
                  key={si}
                  className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon icon={skill.icon} width={16} />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Languages */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="mb-4 text-lg font-medium text-primary">+ {t("languagesTitle")}</p>
        <div className="flex flex-wrap gap-4">
          {languages.map((lang, i) => (
            <div key={i} className="flex items-center gap-2 rounded border border-border px-4 py-2">
              <span className="font-heading text-sm font-medium">{lang.name}</span>
              <span className="text-xs text-text-light">{lang.level}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Language Scores (replaces Certifications) */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <p className="mb-4 text-lg font-medium text-primary">+ {languageScores.title}</p>
        <div className="flex flex-wrap gap-3">
          {languageScores.items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 shadow-[3px_3px_3px_var(--color-card-shadow)]"
            >
              <span className="text-sm font-medium">{item.name}</span>
              <Badge>{item.score}</Badge>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`
Expected: Skills section shows tech skills + languages + language score badges. No certifications section.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/SkillsSection.tsx
git commit -m "feat: replace certifications with language score badges"
```

---

### Task 8: Update SinglePageApp to include ShowcaseSection

**Files:**
- Modify: `src/components/SinglePageApp.tsx`

- [ ] **Step 1: Add ShowcaseSection to SinglePageApp**

Add the import and render `ShowcaseSection` in the home tab, below `AboutSection`.

Update `SinglePageApp.tsx`:

```tsx
"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import Hero from "@/components/sections/Hero";
import TabNav from "@/components/sections/TabNav";
import AboutSection from "@/components/sections/AboutSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import FooterSection from "@/components/sections/FooterSection";

type TabKey = "home" | "education" | "experience" | "projects" | "skills";

export default function SinglePageApp() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const contentRef = useRef<HTMLDivElement>(null);
  const t = useTranslations();

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: "home", label: t("tabs.home") },
    { key: "education", label: t("tabs.education") },
    { key: "experience", label: t("tabs.experience") },
    { key: "projects", label: t("tabs.projects") },
    { key: "skills", label: t("tabs.skills") },
  ];

  return (
    <>
      <TabNav tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      <Hero />
      <div ref={contentRef} className="min-h-[60vh]">
        {activeTab === "home" && (
          <>
            <AboutSection />
            <ShowcaseSection />
          </>
        )}
        {activeTab === "experience" && <ExperienceSection />}
        {activeTab === "skills" && <SkillsSection />}
        {activeTab === "projects" && <ProjectsSection />}
        {activeTab === "education" && <EducationSection />}
      </div>
      <FooterSection />
    </>
  );
}
```

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`
Expected: Home tab shows About section followed by Showcase section.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/SinglePageApp.tsx
git commit -m "feat: add ShowcaseSection to home tab"
```

---

### Task 9: Create placeholder logo directories

**Files:**
- Create: `public/images/company/huawei.png` (placeholder)
- Create: `public/images/company/sangfor.png` (placeholder)
- Create: `public/images/university/nwpu.png` (placeholder)
- Create: `public/images/university/sust.png` (placeholder)
- Create: `public/images/showcase/` directory (empty, for future photos)

- [ ] **Step 1: Create directories**

Run:
```bash
mkdir -p public/images/company public/images/university public/images/showcase
```

- [ ] **Step 2: Create SVG placeholder logos**

Create minimal SVG placeholder files so the build doesn't break. These will be replaced with real logos later.

Create `public/images/company/huawei.png` as a 1x1 transparent PNG placeholder (the CardWithLogo component has a fallback icon, so missing images are handled).

Actually, since `CardWithLogo` has a `logoReactNode` fallback (`Building2` icon), missing image files won't crash — they just won't render. So no placeholder files are strictly needed. Just ensure the directory exists.

- [ ] **Step 3: Commit**

```bash
git add public/images/
git commit -m "chore: create placeholder image directories"
```

---

### Task 10: Build verification & final polish

**Files:**
- Potentially fix any issues found during build

- [ ] **Step 1: Run dev server and verify all sections**

Run: `npm run dev`

Manually check:
1. Home tab: About + Showcase render correctly
2. Experience tab: Huawei + Sangfor cards display
3. Education tab: NWPU + SUST cards display
4. Skills tab: Tech skills + languages + language scores display
5. Projects tab: SkillPanel card displays
6. Hero: Social buttons (GitHub, LinkedIn, Email) work, resume download works
7. Footer: Copyright shows "Liu Ziyi"
8. Language switch: Toggle to English, verify all sections render

- [ ] **Step 2: Run production build**

Run: `npm run build`
Expected: Build completes with no errors. Static export to `out/` succeeds.

- [ ] **Step 3: Fix any issues found**

Address any build errors or visual issues discovered during verification.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete personalization - real data + shadcn/ui components"
```
