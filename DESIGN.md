---
name: ICENV Identidade Visual 2026
colors:
  surface: '#f8fafb'
  surface-dim: '#edf3f5'
  surface-bright: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f8f9'
  surface-container: '#edf3f5'
  surface-container-high: '#e2ecf0'
  surface-container-highest: '#d6e3e8'
  on-surface: '#0c3945'
  on-surface-variant: '#515252'
  inverse-surface: '#0c3945'
  inverse-on-surface: '#f8fafb'
  outline: '#8da4a8'
  outline-variant: '#bbd2d0'
  surface-tint: '#e4edf0'
  primary: '#0c3945'
  on-primary: '#ffffff'
  primary-container: '#164f5e'
  on-primary-container: '#ffffff'
  inverse-primary: '#bbd2d0'
  secondary: '#2a8182'
  on-secondary: '#ffffff'
  secondary-container: '#3ba4a5'
  on-secondary-container: '#ffffff'
  accent: '#bbd2d0'
  accent-light: '#e4edf0'
  neutral-dark: '#515252'
  background: '#ffffff'
  on-background: '#0c3945'
  surface-variant: '#edf3f5'
  surface-alt: '#f0f4f5'
  text-muted: '#515252'
typography:
  display-lg:
    fontFamily: Quartens, Cormorant Garamond, Georgia, serif
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 80px
---

## Brand & Style

The design system is built for an institution that balances a century of theological tradition with a vibrant, modern community presence. The brand personality is **Solemn yet Welcoming**—it avoids the coldness of purely corporate design and the fleeting nature of trendy consumer apps.

The visual style is **Historical Reverence with Contemporary Clarity** ("Nossas raízes permanecem, nossa comunicação evolui"). It leverages generous whitespace and high-quality typography while introducing warmth and life through deep oceanic teal tones, balanced neutrals, and soft ice-blue accents. The aesthetic evokes a sense of permanence, reliability, and spiritual peace.

Key visual principles:
- **Refinement:** High contrast between Quartens serif headings and Century Gothic / Inter functional text.
- **Clarity:** Uncluttered layouts that allow for contemplation and reflection.
- **Trust & Reverence:** A dominant palette of deep teal-navy (#0C3945) and growth teal (#2A8182) that communicates institutional stability and renewal.

## Colors

The official palette is based on the 2026 ICENV Brand Identity manual:

- **Primary / Solidez, Confiança e Reverência (#0C3945):** Deep ocean teal / navy serving as the foundational brand color for headers, footers, prominent buttons, and deep backgrounds.
- **Secondary / Renovação, Vida e Crescimento (#2A8182):** Balanced vibrant teal for secondary actions, accents, active states, and sub-elements.
- **Neutral Dark / Sobriedade, Equilíbrio e Atemporalidade (#515252):** Sophisticated graphite grey for body text, muted labels, and borders.
- **Accent / Leveza e Suavidade (#BBD2D0):** Soft muted ice-teal used for highlights, badges, borders, and subtle backgrounds.

The background transitions between pure white (`#FFFFFF`) and warm soft surfaces (`#F8FAFB`, `#F0F4F5`) to delineate sections without heavy borders.

## Typography

This design system employs the official brand pairing:

- **Quartens** is used for main display titles, section headings, and hero headlines (with fallbacks to *Cormorant Garamond* and *Georgia*). It embodies the solemnity of a century-old institution (founded in 1912).
- **Century Gothic** & **Inter** are used for all functional UI text, subheaders, and body copy. Their geometric clarity ensures optimal readability and modern legibility across all screens.
- **Labels & Badges:** Uppercase font with subtle letter-spacing (0.05em) in Century Gothic or Inter.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop to maintain a dignified, "book-like" structure, centered on the screen. 

- **Grid:** 12-column system on desktop, 4-column on mobile.
- **Rhythm:** An 8px base unit drives all padding and margins. 
- **White Space:** Generous vertical spacing (**Section Gaps: 80px**) is encouraged to give content room to breathe.
- **Breakpoints:** Mobile (under 600px), Tablet (600px - 1024px), Desktop (1024px+). On mobile, horizontal margins shrink to 16px to maximize reading area.

## Elevation & Depth

To maintain a "Solemn" and "Institutional" feel, this design system avoids aggressive drop shadows. Depth is primarily communicated through **Tonal Layers**.

- **Surface Levels:** Use `#FFFFFF` for main cards and `#F8FAFB` / `#EDF3F5` for secondary wells or container sections.
- **Shadows:** Extremely diffused ambient shadow: `0px 8px 24px -4px rgba(12, 57, 69, 0.08)`.
- **Dividers:** Use subtle 1px strokes in `#E2ECF0` or `#BBD2D0` with opacity.

## Shapes

The shape language is **Soft (0.25rem - 0.75rem)**.

- **Buttons & Inputs:** 6px to 8px (0.375rem - 0.5rem) corner radius.
- **Cards & Modals:** 12px to 16px (0.75rem - 1rem) corner radius for an inviting, refined presence.

## Components

### Buttons
- **Primary:** Background `#0C3945`, Text `#FFFFFF`. Solid fill, smooth hover transition to `#2A8182`.
- **Secondary:** Background `Transparent`, Border 1px `#2A8182`, Text `#0C3945`.
- **Accent / Call-to-Action:** Background `#2A8182`, Text `#FFFFFF`.

### Input Fields
- Use a white or slate-50 background with a 1px border of `#D6E3E8`. 
- On focus, the border changes to `#2A8182` with a subtle ring in `#0C3945`/10%.

### Cards
- Clean card design with `#FFFFFF` background, subtle 1px border in `#E2ECF0`, and ambient shadow on hover.

### Badges & Tags
- Soft badges with `#BBD2D0`/20 background and `#0C3945` or `#2A8182` text.
