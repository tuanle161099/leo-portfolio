---
name: generate-ui
description: >
  Auto-generate beautiful, production-ready UI components and pages following a strict design standard.
  Use this skill whenever the user asks to: build a UI, create a screen/page/component, design a dashboard,
  landing page, form, card, modal, navigation, or any visual interface. Also trigger when user says
  "tạo giao diện", "làm UI", "design màn hình", "generate layout", "viết component", or asks to
  "make it look good / đẹp hơn". Always apply this skill even if the request seems simple — a single button,
  a color palette, or a spacing system all benefit from this standard. Never skip this skill for any UI task.
---

# Generate UI Skill

Skill này giúp AI tạo ra UI đẹp, nhất quán, production-ready theo một bộ chuẩn thiết kế rõ ràng.

---

## Quy trình 4 bước (LUÔN THỰC HIỆN ĐỦ)

### Bước 1 — Phân tích Context

Trước khi viết bất kỳ code nào, trả lời 4 câu hỏi này:

- **Mục đích**: UI này dùng để làm gì? Ai dùng?
- **Tone**: Chọn 1 trong các hướng: `minimal` / `bold` / `editorial` / `playful` / `luxury` / `technical`
- **Platform**: Web app, landing page, mobile, hay component?
- **Output**: HTML/CSS/JS, React/JSX, hay Tailwind?

### Bước 2 — Chọn Design Token

Áp dụng bộ token chuẩn từ phần **Design System** bên dưới, điều chỉnh theo tone đã chọn.

### Bước 3 — Xây dựng Layout

Tuân theo **Layout Rules** và chọn đúng pattern từ **Component Patterns**.

### Bước 4 — Polish & Deliver

Kiểm tra checklist **Quality Gate** trước khi xuất code.

---

## Design System

### Typography Scale

```css
/* Display — Headlines lớn, hero sections */
--font-display: "Playfair Display", "Fraunces", "DM Serif Display", serif;
--text-display-xl: clamp(3rem, 8vw, 7rem);
--text-display-lg: clamp(2.25rem, 5vw, 4.5rem);
--text-display-md: clamp(1.75rem, 3.5vw, 3rem);

/* UI — Body, labels, interface text */
--font-ui: "Geist", "DM Sans", "Plus Jakarta Sans", sans-serif;
--text-xl: 1.25rem; /* Section titles */
--text-lg: 1.125rem; /* Card titles */
--text-base: 1rem; /* Body */
--text-sm: 0.875rem; /* Labels, captions */
--text-xs: 0.75rem; /* Metadata, tags */

/* Mono — Code, data, numbers */
--font-mono: "JetBrains Mono", "Fira Code", monospace;

/* Font weights */
--weight-light: 300;
--weight-regular: 400;
--weight-medium: 500;
--weight-semibold: 600;
--weight-bold: 700;
--weight-black: 900;

/* Line heights */
--leading-tight: 1.1; /* Headlines */
--leading-snug: 1.3; /* Subheadings */
--leading-normal: 1.5; /* Body */
--leading-relaxed: 1.7; /* Long-form text */
```

### Color Palette

```css
/* Neutral Scale (base của mọi theme) */
--color-0: #ffffff;
--color-50: #f8f8f7;
--color-100: #f0efed;
--color-200: #e4e2de;
--color-300: #ccc9c3;
--color-400: #a8a49c;
--color-500: #7a756c;
--color-600: #5a5650;
--color-700: #3e3b36;
--color-800: #252320;
--color-900: #111110;

/* Accent — Chọn 1 trong 3 tone */
/* WARM  */
--accent: #e8520a;
--accent-light: #fce8dc;
--accent-dark: #a33600;
/* COOL  */
--accent: #2563eb;
--accent-light: #dbeafe;
--accent-dark: #1e3a8a;
/* FRESH */
--accent: #059669;
--accent-light: #d1fae5;
--accent-dark: #064e3b;

/* Semantic */
--color-success: #16a34a;
--color-warning: #d97706;
--color-error: #dc2626;
--color-info: #0891b2;

/* Surface tokens */
--surface-bg: var(--color-0);
--surface-base: var(--color-50);
--surface-raised: var(--color-0);
--surface-overlay: rgba(17, 17, 16, 0.6);
--border-default: var(--color-200);
--border-strong: var(--color-400);
```

### Spacing System (8px base)

```css
--space-1: 0.25rem; /* 4px  */
--space-2: 0.5rem; /* 8px  */
--space-3: 0.75rem; /* 12px */
--space-4: 1rem; /* 16px */
--space-5: 1.25rem; /* 20px */
--space-6: 1.5rem; /* 24px */
--space-8: 2rem; /* 32px */
--space-10: 2.5rem; /* 40px */
--space-12: 3rem; /* 48px */
--space-16: 4rem; /* 64px */
--space-20: 5rem; /* 80px */
--space-24: 6rem; /* 96px */
--space-32: 8rem; /* 128px */
```

### Border Radius

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-2xl: 24px;
--radius-full: 9999px;
```

### Shadow Elevation

```css
--shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.06);
--shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.08);
```

### Motion

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* subtle bounce */

--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 400ms;
--duration-slower: 600ms;
```

---

## Layout Rules

### Grid & Container

```css
/* Container widths */
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1536px;

/* Standard padding */
.container {
  width: 100%;
  max-width: var(--container-xl);
  margin: 0 auto;
  padding: 0 var(--space-6);
}

/* Responsive grid */
.grid-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-6);
}
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
}
.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-6);
}
```

### Vertical Rhythm

- Section gap: `--space-16` đến `--space-24`
- Component gap: `--space-8` đến `--space-12`
- Element gap bên trong component: `--space-3` đến `--space-6`
- Text block: margin-bottom `--space-4`

### Visual Hierarchy Headlines (quan trọng nhất)

Mỗi màn hình PHẢI có đủ 5 cấp sau, theo thứ tự từ lớn nhất đến nhỏ nhất:

| Cấp  | Tên           | Font                              | Weight  | Dùng cho                  |
| ---- | ------------- | --------------------------------- | ------- | ------------------------- |
| H1   | Display       | `--font-display`                  | 700–900 | Hero title, page name     |
| H2   | Section Title | `--font-display` hoặc `--font-ui` | 600–700 | Tên section               |
| H3   | Card Title    | `--font-ui`                       | 600     | Tiêu đề card, feature     |
| H4   | Label         | `--font-ui`                       | 500     | Group label, form section |
| Body | Content       | `--font-ui`                       | 400     | Nội dung, mô tả           |

**RULE**: Không được skip cấp bậc. Không được dùng 2 element cùng visual weight liền nhau.

---

## Component Patterns

### Button System

```css
/* Primary */
.btn-primary {
  background: var(--color-900);
  color: var(--color-0);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-md);
  font-weight: var(--weight-medium);
  font-size: var(--text-sm);
  letter-spacing: 0.01em;
  transition: all var(--duration-fast) var(--ease-out);
}
.btn-primary:hover {
  background: var(--color-700);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

/* Secondary */
.btn-secondary {
  background: transparent;
  border: 1.5px solid var(--border-strong);
  color: var(--color-800);
}

/* Ghost */
.btn-ghost {
  background: transparent;
  color: var(--color-600);
}
.btn-ghost:hover {
  background: var(--color-100);
  color: var(--color-900);
}

/* Accent CTA */
.btn-accent {
  background: var(--accent);
  color: white;
}
```

### Card Pattern

```css
.card {
  background: var(--surface-raised);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  transition:
    box-shadow var(--duration-normal) var(--ease-out),
    transform var(--duration-normal) var(--ease-out);
}
.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Form Elements

```css
.input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1.5px solid var(--border-default);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  background: var(--surface-base);
  transition: border-color var(--duration-fast);
}
.input:focus {
  border-color: var(--accent);
  outline: none;
  box-shadow: 0 0 0 3px var(--accent-light);
}
```

### Navigation

```css
.nav {
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 var(--space-6);
  border-bottom: 1px solid var(--border-default);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 100;
}
```

---

## Section Patterns (Dùng cho Landing Page / Marketing)

### Hero Section

```
[Eyebrow Tag / Category Label]           ← --text-sm, --accent, uppercase, letter-spacing
[H1 Display — 2-4 từ mạnh]              ← --font-display, --text-display-xl, bold
[H2 Subheadline — 1 câu giải thích]     ← --font-ui, --text-xl, --color-500, --leading-snug
[Social proof / Metric line]             ← --text-sm, --color-400
[CTA Button Primary] [CTA Link/Ghost]    ← gap --space-4
[Hero Visual / Illustration / Screenshot]
```

### Feature Section

```
[Section Label] — centered, --accent
[Section H2]   — centered, --font-display
[Section Sub]  — centered, max-width 540px, --color-500
[Feature Grid 3-col]
  Card: [Icon] [H3 Feature Name] [Body description]
```

### Stats / Social Proof

```
[Metric 1]    [Metric 2]    [Metric 3]    [Metric 4]
  --text-display-lg         --text-display-lg
  --weight-black            --weight-black
  [label text]              [label text]
```

### Testimonial

```
[Quote Mark — decorative, --accent, large]
[Quote text — --font-display, italic, --text-xl]
[Avatar] [Name — --weight-semibold] [Title — --color-500]
```

### CTA Banner

```
[H2 — punchy, 5-8 words]
[Sub — 1 sentence benefit]
[Primary CTA Button]
Background: solid --accent hoặc --color-900
```

---

## Anti-patterns (KHÔNG làm)

- ❌ Dùng `Inter`, `Roboto`, `Arial`, `system-ui` làm display font
- ❌ Purple gradient trên nền trắng (cliché AI aesthetic)
- ❌ Tất cả text cùng size, cùng weight
- ❌ Border radius đồng đều trên mọi element
- ❌ Padding không nhất quán (mix px tuỳ tiện)
- ❌ Màu sắc không có contrast đủ (WCAG AA minimum 4.5:1)
- ❌ Animation liên tục, không dừng (gây mất tập trung)
- ❌ Empty state không được thiết kế
- ❌ Mobile layout là afterthought
- ❌ Không có visual focal point rõ ràng

---

## Tone Presets

### `minimal` (SaaS, tools, productivity)

```
--font-display: 'Geist', sans-serif;
Accent: COOL (#2563eb)
Background: --color-0 (white)
Border: subtle, --color-200
Motion: fast, no bounce
Radius: --radius-md (8px) cho hầu hết
```

### `bold` (startup, consumer app)

```
--font-display: 'Fraunces', serif;
Accent: WARM (#e8520a)
Background: --color-900 (dark) hoặc trắng + dark hero
Motion: spring ease, stagger animations
Radius: mix --radius-2xl và sharp 0
```

### `editorial` (media, blog, magazine)

```
--font-display: 'Playfair Display', serif;
Accent: neutral hoặc muted
Background: --color-50 (off-white)
Typography-led, ít decoration
Grid: asymmetric, editorial columns
```

### `luxury` (e-commerce, fashion, premium)

```
--font-display: 'DM Serif Display', serif;
Accent: gold (#b8860b) hoặc muted --color-600
Background: --color-50 hoặc --color-900
Letter-spacing rộng, generous whitespace
Motion: slow, elegant (--duration-slow)
```

### `playful` (consumer, kids, gaming, social)

```
--font-display: 'Plus Jakarta Sans', sans-serif; font-weight: 800
Accent: FRESH hoặc multi-color
Background: pastel hoặc vibrant
Radius: --radius-2xl và --radius-full
Motion: spring, bounce, fun hover states
```

### `technical` (developer tools, data, fintech)

```
--font-display: 'JetBrains Mono', monospace;
Accent: COOL hoặc green (#10b981)
Background: dark mode preferred
Dense information layout
Motion: minimal, functional only
```

---

## Quality Gate (Checklist trước khi deliver)

### Visual Hierarchy

- [ ] Có đúng 5 cấp text theo bảng hierarchy
- [ ] H1 nổi bật rõ ràng, không bị "cạnh tranh"
- [ ] CTA button có 1 element dominant, rõ ràng

### Spacing & Layout

- [ ] Dùng spacing tokens, không hardcode px lẻ
- [ ] Vertical rhythm nhất quán giữa các section
- [ ] Mobile layout hoạt động (test ở 375px)

### Color & Contrast

- [ ] Text trên background đạt WCAG AA (4.5:1)
- [ ] Accent được dùng nhất quán, không quá 2 màu highlight
- [ ] Dark/light mode không bị vỡ (nếu có)

### Typography

- [ ] Không dùng font bị cấm (Inter, Arial, Roboto làm display)
- [ ] Font pairing: display font + UI font
- [ ] Line-height phù hợp từng cấp

### Animation

- [ ] Motion có purpose, không decorative thuần tuý
- [ ] Prefers-reduced-motion được respect
- [ ] Không có animation loop vô tận gây distraction

### Code Quality

- [ ] CSS variables được dùng cho tất cả token
- [ ] Không có magic numbers
- [ ] Component có thể reuse (không hardcode content)

---

## Quick Reference: Import Google Fonts

```html
<!-- Playfair Display + DM Sans (Editorial / Luxury) -->
<link
  href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap"
  rel="stylesheet"
/>

<!-- Fraunces + Plus Jakarta Sans (Bold / Playful) -->
<link
  href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;800&display=swap"
  rel="stylesheet"
/>

<!-- DM Serif Display + Geist (Minimal / SaaS) -->
<link
  href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Geist:wght@300;400;500;600&display=swap"
  rel="stylesheet"
/>
```

---

## Example Prompt Triggers

Skill này cần được áp dụng khi user nói:

- "tạo UI cho trang dashboard"
- "làm landing page cho sản phẩm X"
- "design form đăng ký"
- "build component card hiển thị sản phẩm"
- "làm đẹp hơn cái UI này"
- "generate a settings page"
- "create a pricing section"
- "thiết kế navigation bar"
- bất kỳ yêu cầu nào có từ: UI, giao diện, screen, page, component, layout, design
