# Chinese Font Design — Noto Sans SC Integration

## Problem

All current fonts (Poppins, Inter, Geist, Caveat) are loaded with `subsets: ["latin"]` only. Chinese content falls back to system fonts (PingFang SC on macOS, Microsoft YaHei on Windows), which visually mismatch the carefully chosen English fonts.

## Decision

Use **Noto Sans SC** as the unified Chinese fallback for all font roles, loaded via `next/font/google`.

## Font Role Mapping

| Role     | Primary     | Chinese fallback | Weights              |
|----------|-------------|------------------|----------------------|
| Heading  | Poppins     | Noto Sans SC     | 400, 500, 600, 700   |
| Body     | Inter       | Noto Sans SC     | variable 100–900     |
| Caption  | Geist       | Noto Sans SC     | variable 100–900     |
| Signature| Caveat      | Noto Sans SC     | 400                  |

## Implementation

### 1. Load Noto Sans SC in `[locale]/layout.tsx`

```ts
import { Noto_Sans_SC } from "next/font/google";

const notoSansSC = Noto_Sans_SC({
  subsets: ["chinese-simplified"],
  variable: "--font-zh",
  display: "swap",
});
```

Add `notoSansSC.variable` to the `<html>` className.

### 2. Update CSS variables in `globals.css`

Replace each single-font variable with a font stack:

```css
--font-heading: "Poppins", "Noto Sans SC", sans-serif;
--font-body: "Inter", "Noto Sans SC", sans-serif;
--font-caption: "Geist", "Noto Sans SC", sans-serif;
--font-signature: "Caveat", "Noto Sans SC", cursive;
```

### 3. No component changes needed

All components reference CSS variables (`font-body`, `font-heading`, etc.) via Tailwind classes. The font stack propagates automatically.

## Performance

- Google Fonts serves Noto Sans SC as 101 unicode-range subsets (woff2, ~5–35KB each)
- Typical Chinese page transmits 200–500KB total for used glyphs
- `display: "swap"` ensures text is visible immediately, font swaps in on load
- Variable font allows precise weight matching without loading multiple font files

## Files Modified

- `src/app/[locale]/layout.tsx` — add Noto_Sans_SC import and variable
- `src/app/globals.css` — update font CSS variables to include Noto Sans SC fallback
