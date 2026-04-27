# Chinese Fonts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Noto Sans SC as Chinese fallback font for all text roles so Chinese content matches the modern, geometric style of the English fonts.

**Architecture:** Load Noto Sans SC via `next/font/google` in the locale layout, register a CSS variable, and update each font CSS variable to include Noto Sans SC in the fallback stack. No component changes required.

**Tech Stack:** Next.js 16, next/font/google, Tailwind CSS v4

---

### Task 1: Add Noto Sans SC to locale layout

**Files:**
- Modify: `src/app/[locale]/layout.tsx` (lines 6, 9-13, 58)

- [ ] **Step 1: Add Noto_Sans_SC import**

Add import at the top of `src/app/[locale]/layout.tsx` alongside the existing font imports:

```ts
import { Poppins, Inter, Caveat, Noto_Sans_SC } from "next/font/google";
```

- [ ] **Step 2: Add Noto_Sans_SC font configuration**

After the existing `geist` local font definition (around line 33), add:

```ts
const notoSansSC = Noto_Sans_SC({
  subsets: ["chinese-simplified"],
  variable: "--font-zh",
  display: "swap",
});
```

- [ ] **Step 3: Add CSS variable to html element**

In the `<html>` className, add `notoSansSC.variable`:

```tsx
className={`${poppins.variable} ${inter.variable} ${geist.variable} ${caveat.variable} ${notoSansSC.variable} antialiased`}
```

- [ ] **Step 4: Verify dev server starts**

Run: `npm run dev`
Expected: Server starts without errors. Visit `http://localhost:3000` — no visual change yet (CSS not updated).

- [ ] **Step 5: Commit**

```bash
git add src/app/[locale]/layout.tsx
git commit -m "feat: load Noto Sans SC font via next/font/google"
```

---

### Task 2: Update CSS font variables to include Noto Sans SC fallback

**Files:**
- Modify: `src/app/globals.css` (lines 24-27)

- [ ] **Step 1: Update font CSS variables in `@theme inline` block**

Replace the four font variables in `src/app/globals.css`:

```css
--font-heading: "Poppins", "Noto Sans SC", sans-serif;
--font-body: "Inter", "Noto Sans SC", sans-serif;
--font-caption: "Geist", "Noto Sans SC", sans-serif;
--font-signature: "Caveat", "Noto Sans SC", cursive;
```

- [ ] **Step 2: Verify Chinese content renders with Noto Sans SC**

Run: `npm run dev`
Expected: Visit `http://localhost:3000/zh-CN`. Chinese text should now render in Noto Sans SC instead of system font. Open browser DevTools → Elements → Computed → look for "Noto Sans SC" in the rendered font.

- [ ] **Step 3: Verify English content still uses original fonts**

Expected: English text (e.g., in `/en` route) still uses Poppins/Inter/Geist. Noto Sans SC only activates as fallback for Chinese characters.

- [ ] **Step 4: Verify static build succeeds**

Run: `npm run build`
Expected: Build completes successfully, `out/` directory generated without errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css
git commit -m "feat: add Noto Sans SC as Chinese fallback in font stack"
```
