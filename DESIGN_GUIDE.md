# Design Guide

This document outlines the visual design system used in Tasnim Mahmud's portfolio website.

## 🎨 Color Palette

### Primary Colors

```css
Dark Tones:
--primary-dark: #0a0e27    /* Main background */
--primary-deep: #1a1f3a    /* Section backgrounds */
--primary-mid: #2d3561     /* Elevated surfaces */
```

### Accent Colors

```css
Vibrant Accents:
--accent-purple: #6366f1   /* Primary accent */
--accent-blue: #3b82f6     /* Secondary accent */
--accent-cyan: #06b6d4     /* Tertiary accent */
--accent-pink: #ec4899     /* Special highlights */
```

### Neon Variants

```css
Glowing Effects:
--neon-purple: #a855f7     /* Purple glow */
--neon-blue: #60a5fa       /* Blue glow */
--neon-cyan: #22d3ee       /* Cyan glow */
```

### Text Colors

```css
Typography:
--text-primary: #f8fafc    /* Main text - white */
--text-secondary: #cbd5e1  /* Secondary text - light gray */
--text-muted: #94a3b8      /* Muted text - gray */
```

### Glass Morphism

```css
Transparent Elements:
--glass-bg: rgba(255, 255, 255, 0.05)      /* Glass background */
--glass-border: rgba(255, 255, 255, 0.1)   /* Glass border */
```

---

## 📝 Typography

### Font Families

```css
--font-primary: 'Inter'        /* Body text, UI elements */
--font-display: 'Orbitron'     /* Headings, titles */
--font-mono: 'JetBrains Mono'  /* Code, technical content */
```

### Font Sizes

```
Hero Title: clamp(2.5rem, 8vw, 6rem)
Section Title: clamp(2rem, 5vw, 3.5rem)
Subsection: clamp(1.5rem, 3vw, 2rem)
Body Text: 1.125rem (18px)
Small Text: 0.9rem (14.4px)
```

### Font Weights

- **Light**: 300 - Subtle emphasis
- **Regular**: 400 - Body text
- **Semibold**: 600 - Subheadings, buttons
- **Bold**: 700 - Headings
- **Black**: 900 - Hero titles

---

## 🎭 Visual Effects

### Glass Morphism

Glass cards use:
- Semi-transparent background: `rgba(255, 255, 255, 0.05)`
- Backdrop blur: `blur(20px)`
- Subtle border: `rgba(255, 255, 255, 0.1)`
- Large shadow: `0 20px 50px rgba(0, 0, 0, 0.5)`

### Gradients

Common gradient patterns:

```css
/* Diagonal gradient */
linear-gradient(135deg, #6366f1, #06b6d4)

/* Vertical gradient */
linear-gradient(180deg, #a855f7, #60a5fa, #22d3ee)

/* Animated gradient (for text) */
background-size: 200% 200%
animation: gradient-shift 8s ease infinite
```

### Glow Effects

```css
--glow-purple: 0 0 20px rgba(168, 85, 247, 0.4)
--glow-blue: 0 0 20px rgba(96, 165, 250, 0.4)
--glow-cyan: 0 0 20px rgba(34, 211, 238, 0.4)
```

### Shadows

```css
--shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.5)  /* Cards */

Hover shadow (cyan):
0 20px 60px rgba(34, 211, 238, 0.3)

Button shadow:
0 10px 30px rgba(99, 102, 241, 0.5)
```

---

## 🎬 Animations

### Timing Functions

```css
--transition-fast: 0.2s ease
--transition-base: 0.3s ease
--transition-slow: 0.6s ease
--transition-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### Key Animations

**Fade In Up**
```css
from { opacity: 0; transform: translateY(30px); }
to { opacity: 1; transform: translateY(0); }
```

**Float**
```css
0%, 100% { transform: translateY(0); }
50% { transform: translateY(-20px); }
```

**Gradient Shift**
```css
0%, 100% { background-position: 0% 50%; }
50% { background-position: 100% 50%; }
```

**Glow Pulse**
```css
0%, 100% { box-shadow: 0 0 10px rgba(99, 102, 241, 0.5); }
50% { box-shadow: 0 0 20px rgba(34, 211, 238, 0.8); }
```

---

## 📐 Spacing System

```css
--space-xs: 0.5rem   (8px)
--space-sm: 1rem     (16px)
--space-md: 2rem     (32px)
--space-lg: 4rem     (64px)
--space-xl: 6rem     (96px)
```

### Usage Guidelines
- Use `xs` for tight spacing (badges, tags)
- Use `sm` for component padding
- Use `md` for gaps between elements
- Use `lg` for section padding
- Use `xl` for major section spacing

---

## 🔲 Component Styles

### Buttons

**Primary Button**
- Background: Purple to cyan gradient
- Padding: `1rem 2.5rem`
- Border radius: `50px` (pill shape)
- Hover: Lift effect + shadow
- Font: Orbitron, uppercase, 0.05em letter-spacing

**Outline Button**
- Transparent background
- 2px border with accent color
- Hover: Fill with accent color

### Cards

**Glass Card**
- Background: `rgba(255, 255, 255, 0.08)` to `0.02` gradient
- Border: `1px solid rgba(255, 255, 255, 0.1)`
- Border radius: `20px`
- Padding: `2rem`
- Hover: Lift by 10px + border glow

### Navigation

**Navbar**
- Fixed position, full width
- Transparent initially
- Scrolled: Blur background + shadow
- Links: Underline animation on hover

---

## 📱 Responsive Breakpoints

```css
Desktop: 1024px and above
Tablet: 768px to 1023px
Mobile: 767px and below
```

### Mobile Adjustments
- Reduce font sizes (clamp handles this)
- Stack grid layouts (1 column)
- Adjust spacing (smaller xl/lg values)
- Hamburger menu for navigation
- Simpler animations for performance

---

## ✨ Particle Effects

### Particle Types
- **Small**: 4px, cyan glow
- **Medium**: 8px, purple glow
- **Large**: 12px, blue glow

### Background Elements
- **Glow Orbs**: Large blurred circles, 20s float animation
- **Stars**: 2px white dots, 3s twinkle
- **Shooting Stars**: Diagonal trail animation
- **Grid**: Subtle animated grid pattern

---

## 🎯 Design Principles

1. **Contrast**: Dark backgrounds with vibrant accents
2. **Hierarchy**: Clear visual hierarchy through size, color, spacing
3. **Motion**: Purposeful animations that enhance UX
4. **Consistency**: Unified color palette and spacing system
5. **Accessibility**: WCAG AA compliant contrast ratios
6. **Performance**: Optimized animations, GPU acceleration

---

## 🖼️ Image Guidelines

### Aspect Ratios
- Project thumbnails: 4:3 (400x300px)
- Hero graphics: 16:9
- Profile/about: 1:1 (square)

### Optimization
- Format: WebP preferred, fallback to JPG/PNG
- Max file size: 200KB per image
- Use lazy loading for off-screen images

### Style
- Prefer images with purple/cyan tones
- Apply subtle overlays for text readability
- Consistent border radius: 15-20px

---

## 🔤 Icon System

### Social Media Icons
- Size: 24x24px
- Color: `--accent-cyan`
- Hover: Scale + glow effect

### UI Icons
- Consistent stroke width: 2px
- Round caps and joins
- Animate on interaction

---

## 🎨 Color Usage Guide

| Element | Color | Usage |
|---------|-------|-------|
| Headings | `--text-primary` or gradient | Main titles |
| Body Text | `--text-secondary` | Paragraphs |
| Links | `--accent-cyan` | Clickable elements |
| Buttons | Gradient or `--accent-cyan` | CTAs |
| Borders | `--glass-border` | Card outlines |
| Backgrounds | `--primary-dark/deep` | Sections |
| Accents | `--accent-purple` | Highlights |

---

## 📐 Layout Grid

### Desktop
- Max width: 1400px
- Padding: 2rem sides
- Columns: Auto-fit minmax grid

### Mobile
- Padding: 1rem sides
- Single column layouts
- Full-width cards

---

## 🎪 Special Effects

### Hover States
- **Cards**: Lift + border glow + scale
- **Buttons**: Lift + shadow intensity
- **Links**: Underline slide-in
- **Icons**: Scale + glow

### Loading States
- Shimmer effect on progress bars
- Fade in animations on scroll
- Typing indicator for AI chat

---

## ✅ Accessibility

- ✅ WCAG AA contrast ratios
- ✅ Focus indicators on interactive elements
- ✅ ARIA labels on buttons/icons
- ✅ Keyboard navigation support
- ✅ Reduced motion media query (optional enhancement)

---

This design system ensures consistency, visual excellence, and a premium user experience across the entire portfolio website.
