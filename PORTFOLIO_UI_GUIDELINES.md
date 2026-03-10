# Portfolio UI/UX Guidelines

This document defines the default UI/UX direction for this developer portfolio. Future code, components, and sections should follow these rules unless a newer design brief overrides them.

## Core Direction

- Style: clean, clear, modern, minimal
- Audience: recruiters, clients, engineering managers, and other developers
- Goal: communicate credibility, technical clarity, and product taste
- Overall feeling: calm, structured, premium, easy to scan

## Visual Rules

- Background color: white
- Primary text color: black
- Contrast: strong contrast, avoid washed-out gray-on-white combinations
- Layout: spacious, balanced whitespace, clear alignment, strong grid
- Density: avoid clutter, avoid decorative noise, prefer fewer stronger elements
- Borders: subtle and intentional, use light neutral strokes when needed
- Shadows: very light, only to separate cards or floating elements

## Typography

- Prioritize readability and hierarchy over visual novelty
- Use a clean modern type system
- Headings: bold or semibold, tight tracking, high contrast
- Body text: regular weight, comfortable line-height, easy scanning
- Limit decorative typography
- If serif is used, use it selectively and intentionally, not across every small UI label
- Keep small labels, nav items, metadata, and buttons highly legible

## Color System

- Base palette should remain monochrome-first
- Preferred base colors:
  - Background: `#FFFFFF`
  - Primary text: `#111111` to `#000000`
  - Secondary text: neutral gray with readable contrast
  - Border: light neutral gray
- Accent colors are allowed, but must be restrained
- Accent usage:
  - links
  - hover states
  - small highlights
  - section markers
- Do not let accent colors dominate the page

## Layout Principles

- Use clear section separation
- Prefer asymmetric but controlled compositions over generic centered blocks everywhere
- Keep content width comfortable for reading
- Maintain strong rhythm between sections
- Every section should have an obvious primary message
- Mobile layout must remain simple, vertical, and readable

## Recommended Sections

- Hero
  - Clear headline stating role/value
  - Short supporting statement
  - Primary CTA and secondary CTA
- About
  - Short, direct personal/professional summary
- Skills or Stack
  - Grouped and easy to scan
- Selected Projects
  - Focus on outcomes, role, stack, and impact
- Experience
  - Timeline or structured list
- Contact
  - Minimal friction, clear actions

## Component Guidance

- Navigation:
  - simple, sticky or semi-sticky if helpful
  - clear active/hover states
- Hero:
  - strongest visual hierarchy on the page
  - one focal message, not multiple competing blocks
- Project cards:
  - clean cards or divided rows
  - include title, short description, stack, role, result
- Buttons:
  - simple, modern, high contrast
  - no oversized rounded "template-looking" buttons unless intentionally justified
- Tags:
  - compact and readable
  - avoid excessive use

## Animation Principles

- Animation should support polish, clarity, and flow
- Motion should feel intentional and restrained
- Avoid flashy, bouncy, or overly playful motion
- Keep durations short to medium
- Use easing that feels smooth and professional

## Recommended Animations

- Page load:
  - soft fade and slight upward reveal for hero content
- Section reveal:
  - staggered fade-up on scroll
- Project cards:
  - subtle lift, border emphasis, or shadow shift on hover
- Navigation:
  - smooth underline or opacity transition
- Buttons:
  - light scale or background transition on hover
- Anchor scrolling:
  - smooth scrolling between sections

## Avoid

- large parallax effects
- heavy blur everywhere
- constant floating animations
- spinning icons
- dramatic motion that delays readability
- animation on every element

## UX Rules

- Important information must be visible quickly without effort
- Recruiters should understand profile, specialty, and quality of work within a few seconds
- Content must be scannable
- Keep copy concise and outcome-oriented
- Show technical ability through structure and execution, not visual overload
- Every CTA should be obvious and purposeful

## Accessibility

- Maintain strong text contrast
- Ensure keyboard focus is visible
- Use semantic headings and landmarks
- Hover interactions must not be the only way to access meaning
- Respect reduced motion preferences when adding animations
- Font sizes on mobile must remain readable

## Frontend Implementation Notes

- Prefer Tailwind utility composition with a small number of reusable patterns
- Keep spacing consistent using a defined scale
- Reuse section shells, container widths, and typographic rhythm
- Avoid random one-off styles unless they serve a clear purpose
- Use animation libraries only if they materially improve implementation quality
- If using custom animations, keep them lightweight and easy to maintain

## Quality Bar

Before shipping a section, check:

- Is it easy to understand in under 5 seconds?
- Does it look clean on both desktop and mobile?
- Is the hierarchy obvious?
- Is there enough whitespace?
- Are animations subtle and useful?
- Does it feel like a developer portfolio, not a generic startup template?
- Does it preserve the white background and black text-first system?
