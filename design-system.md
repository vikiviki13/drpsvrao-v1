# PSVRAO Surgical Innovation Platform - Design System

## Brand Identity
**Positioning**: Advanced surgical innovation ecosystem combining futuristic technology with medical authority
**Visual Philosophy**: Apple + TED + Mayo Clinic + futuristic surgical technology
**Core Attributes**: Premium, Trustworthy, Innovative, Educational, Human-centered

---

## 1. Typography System

### Primary Typeface
- **Display**: Inter Display (Apple SF Pro Display alternative)
- **Body**: Inter (Apple SF Pro alternative)
- **Monospace**: JetBrains Mono

### Font Scale
```css
/* Display Typography */
.text-display-1 { font-size: 4rem; font-weight: 200; line-height: 1.1; letter-spacing: -0.02em; }
.text-display-2 { font-size: 3.5rem; font-weight: 200; line-height: 1.1; letter-spacing: -0.015em; }
.text-display-3 { font-size: 3rem; font-weight: 300; line-height: 1.2; letter-spacing: -0.01em; }

/* Heading Typography */
.text-h1 { font-size: 2.5rem; font-weight: 300; line-height: 1.2; letter-spacing: -0.005em; }
.text-h2 { font-size: 2rem; font-weight: 400; line-height: 1.3; }
.text-h3 { font-size: 1.5rem; font-weight: 500; line-height: 1.4; }
.text-h4 { font-size: 1.25rem; font-weight: 500; line-height: 1.4; }
.text-h5 { font-size: 1.125rem; font-weight: 500; line-height: 1.5; }
.text-h6 { font-size: 1rem; font-weight: 600; line-height: 1.5; }

/* Body Typography */
.text-body-large { font-size: 1.125rem; font-weight: 400; line-height: 1.6; }
.text-body { font-size: 1rem; font-weight: 400; line-height: 1.6; }
.text-body-small { font-size: 0.875rem; font-weight: 400; line-height: 1.5; }
.text-caption { font-size: 0.75rem; font-weight: 400; line-height: 1.4; }
```

---

## 2. Color Palette

### Primary Colors
```css
/* Medical Blue - Trust & Authority */
--primary-50: #eff6ff;
--primary-100: #dbeafe;
--primary-200: #bfdbfe;
--primary-300: #93c5fd;
--primary-400: #60a5fa;
--primary-500: #3b82f6; /* Primary */
--primary-600: #2563eb;
--primary-700: #1d4ed8;
--primary-800: #1e40af;
--primary-900: #1e3a8a;

/* Surgical Teal - Innovation */
--secondary-50: #f0fdfa;
--secondary-100: #ccfbf1;
--secondary-200: #99f6e4;
--secondary-300: #5eead4;
--secondary-400: #2dd4bf;
--secondary-500: #14b8a6; /* Secondary */
--secondary-600: #0d9488;
--secondary-700: #0f766e;
--secondary-800: #115e59;
--secondary-900: #134e4a;
```

### Neutral Colors
```css
/* Premium Grays */
--gray-50: #fafafa;
--gray-100: #f5f5f5;
--gray-200: #e5e5e5;
--gray-300: #d4d4d4;
--gray-400: #a3a3a3;
--gray-500: #737373;
--gray-600: #525252;
--gray-700: #404040;
--gray-800: #262626;
--gray-900: #171717;

/* Medical Whites */
--white: #ffffff;
--white-95: rgba(255, 255, 255, 0.95);
--white-90: rgba(255, 255, 255, 0.9);
--white-10: rgba(255, 255, 255, 0.1);
```

### Accent Colors
```css
/* Success - Medical Green */
--success-50: #f0fdf4;
--success-500: #22c55e;
--success-600: #16a34a;

/* Warning - Medical Amber */
--warning-50: #fffbeb;
--warning-500: #f59e0b;
--warning-600: #d97706;

/* Error - Medical Red */
--error-50: #fef2f2;
--error-500: #ef4444;
--error-600: #dc2626;

/* Info - Medical Purple */
--info-50: #faf5ff;
--info-500: #a855f7;
--info-600: #9333ea;
```

### Dark Mode Colors
```css
/* Dark Mode Backgrounds */
--dark-bg-primary: #0a0a0a;
--dark-bg-secondary: #171717;
--dark-bg-tertiary: #262626;
--dark-bg-card: rgba(255, 255, 255, 0.03);
--dark-bg-glass: rgba(255, 255, 255, 0.05);

/* Dark Mode Text */
--dark-text-primary: #fafafa;
--dark-text-secondary: #d4d4d4;
--dark-text-tertiary: #a3a3a3;
```

---

## 3. Spacing System

### 8-Point Grid System
```css
/* Base Spacing Unit: 8px */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
--space-32: 8rem;     /* 128px */
--space-40: 10rem;    /* 160px */
--space-48: 12rem;    /* 192px */
--space-64: 16rem;    /* 256px */
```

### Component Spacing
```css
/* Section Spacing */
--section-padding-y: var(--space-20); /* 80px */
--section-padding-x: var(--space-6);  /* 24px */

/* Card Spacing */
--card-padding: var(--space-6);        /* 24px */
--card-gap: var(--space-4);            /* 16px */

/* Form Spacing */
--form-gap: var(--space-4);            /* 16px */
--form-label-margin: var(--space-2);   /* 8px */

/* Navigation Spacing */
--nav-item-padding: var(--space-3);    /* 12px */
--nav-gap: var(--space-6);             /* 24px */
```

---

## 4. Grid System

### Container Max Widths
```css
.container-xs { max-width: 475px; }
.container-sm { max-width: 640px; }
.container-md { max-width: 768px; }
.container-lg { max-width: 1024px; }
.container-xl { max-width: 1280px; }
.container-2xl { max-width: 1536px; }
.container-3xl { max-width: 1920px; }
```

### 12-Column Grid
```css
.grid {
  display: grid;
  gap: var(--space-6);
  grid-template-columns: repeat(12, 1fr);
}

.col-span-1 { grid-column: span 1; }
.col-span-2 { grid-column: span 2; }
.col-span-3 { grid-column: span 3; }
.col-span-4 { grid-column: span 4; }
.col-span-5 { grid-column: span 5; }
.col-span-6 { grid-column: span 6; }
.col-span-7 { grid-column: span 7; }
.col-span-8 { grid-column: span 8; }
.col-span-9 { grid-column: span 9; }
.col-span-10 { grid-column: span 10; }
.col-span-11 { grid-column: span 11; }
.col-span-12 { grid-column: span 12; }
```

---

## 5. Button System

### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, var(--primary-600), var(--primary-700));
  color: white;
  padding: var(--space-3) var(--space-6);
  border-radius: 8px;
  font-weight: 500;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 14px 0 rgba(59, 130, 246, 0.25);
}

.btn-primary:hover {
  background: linear-gradient(135deg, var(--primary-700), var(--primary-800));
  transform: translateY(-2px);
  box-shadow: 0 8px 25px 0 rgba(59, 130, 246, 0.35);
}
```

### Secondary Button
```css
.btn-secondary {
  background: transparent;
  color: var(--primary-600);
  padding: var(--space-3) var(--space-6);
  border-radius: 8px;
  font-weight: 500;
  font-size: 1rem;
  border: 1px solid var(--primary-200);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-secondary:hover {
  background: var(--primary-50);
  border-color: var(--primary-300);
  transform: translateY(-1px);
}
```

### Ghost Button
```css
.btn-ghost {
  background: transparent;
  color: var(--gray-700);
  padding: var(--space-3) var(--space-6);
  border-radius: 8px;
  font-weight: 500;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-ghost:hover {
  background: var(--gray-100);
  color: var(--gray-900);
}
```

### Button Sizes
```css
.btn-sm { padding: var(--space-2) var(--space-4); font-size: 0.875rem; }
.btn-md { padding: var(--space-3) var(--space-6); font-size: 1rem; }
.btn-lg { padding: var(--space-4) var(--space-8); font-size: 1.125rem; }
.btn-xl { padding: var(--space-5) var(--space-10); font-size: 1.25rem; }
```

---

## 6. Card Components

### Base Card
```css
.card {
  background: white;
  border-radius: 16px;
  padding: var(--card-padding);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid var(--gray-100);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

### Glass Card
```css
.card-glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: var(--card-padding);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
}
```

### Feature Card
```css
.card-feature {
  background: linear-gradient(135deg, var(--white), var(--gray-50));
  border-radius: 20px;
  padding: var(--space-8);
  position: relative;
  overflow: hidden;
}

.card-feature::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-500), var(--secondary-500));
}
```

---

## 7. Navigation Styles

### Primary Navigation
```css
.nav-primary {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--gray-100);
  padding: var(--space-4) 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-item {
  color: var(--gray-700);
  text-decoration: none;
  padding: var(--space-2) var(--space-4);
  border-radius: 8px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav-item:hover {
  color: var(--primary-600);
  background: var(--primary-50);
}

.nav-item.active {
  color: var(--primary-600);
  background: var(--primary-100);
}
```

### Mega Menu
```css
.mega-menu {
  background: white;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  padding: var(--space-8);
  min-width: 600px;
  border: 1px solid var(--gray-100);
}

.mega-menu-section {
  margin-bottom: var(--space-6);
}

.mega-menu-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-3);
}

.mega-menu-item {
  display: block;
  color: var(--gray-700);
  text-decoration: none;
  padding: var(--space-2) 0;
  transition: color 0.2s ease;
}

.mega-menu-item:hover {
  color: var(--primary-600);
}
```

---

## 8. Form Styles

### Input Fields
```css
.form-input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--gray-300);
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input.error {
  border-color: var(--error-500);
}

.form-input.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}
```

### Form Labels
```css
.form-label {
  display: block;
  font-weight: 500;
  color: var(--gray-700);
  margin-bottom: var(--space-2);
  font-size: 0.875rem;
}

.form-label.required::after {
  content: ' *';
  color: var(--error-500);
}
```

---

## 9. FAQ Accordion Styles

```css
.accordion-item {
  border-bottom: 1px solid var(--gray-200);
  margin-bottom: var(--space-4);
}

.accordion-header {
  background: transparent;
  border: none;
  padding: var(--space-4) 0;
  width: 100%;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: var(--gray-800);
  transition: color 0.3s ease;
}

.accordion-header:hover {
  color: var(--primary-600);
}

.accordion-content {
  padding: 0 0 var(--space-4) 0;
  color: var(--gray-600);
  line-height: 1.6;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.accordion-content.open {
  max-height: 500px;
}

.accordion-icon {
  transition: transform 0.3s ease;
}

.accordion-icon.open {
  transform: rotate(180deg);
}
```

---

## 10. Video Section Styles

```css
.video-container {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  background: var(--gray-900);
}

.video-player {
  width: 100%;
  height: auto;
  display: block;
}

.video-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.video-container:hover .video-overlay {
  opacity: 1;
}

.play-button {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.play-button:hover {
  transform: scale(1.1);
  background: white;
}
```

---

## 11. Gallery Styles

```css
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-4);
  padding: var(--space-4);
}

.gallery-item {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 16/9;
  cursor: pointer;
  transition: all 0.3s ease;
}

.gallery-item:hover {
  transform: scale(1.02);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  padding: var(--space-4);
  color: white;
  transform: translateY(100%);
  transition: transform 0.3s ease;
}

.gallery-item:hover .gallery-overlay {
  transform: translateY(0);
}
```

---

## 12. Medical Technology Section Styles

```css
.tech-section {
  background: linear-gradient(135deg, var(--gray-50), var(--primary-50));
  padding: var(--section-padding-y) 0;
  position: relative;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: var(--space-8);
  margin-top: var(--space-12);
}

.tech-card {
  background: white;
  border-radius: 20px;
  padding: var(--space-8);
  text-align: center;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.tech-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, var(--primary-100), transparent);
  transform: rotate(45deg);
  transition: all 0.6s ease;
  opacity: 0;
}

.tech-card:hover::before {
  animation: shimmer 0.6s ease;
}

@keyframes shimmer {
  0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
  100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
}

.tech-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--space-4);
  background: linear-gradient(135deg, var(--primary-500), var(--secondary-500));
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
}
```

---

## 13. Footer System

```css
.footer {
  background: linear-gradient(135deg, var(--gray-900), var(--gray-800));
  color: var(--gray-300);
  padding: var(--space-16) 0 var(--space-8);
  position: relative;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--primary-500), transparent);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--space-8);
  margin-bottom: var(--space-12);
}

.footer-brand {
  max-width: 400px;
}

.footer-title {
  color: white;
  font-weight: 600;
  margin-bottom: var(--space-4);
  font-size: 1.125rem;
}

.footer-link {
  color: var(--gray-400);
  text-decoration: none;
  display: block;
  padding: var(--space-2) 0;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: var(--primary-400);
}

.footer-bottom {
  border-top: 1px solid var(--gray-700);
  padding-top: var(--space-8);
  text-align: center;
  color: var(--gray-500);
  font-size: 0.875rem;
}
```

---

## 14. Iconography Direction

### Icon Style Guidelines
- **Style**: Minimal, linear, 2px stroke
- **Size System**: 16px, 20px, 24px, 32px, 48px
- **Color**: Monochromatic with primary accent
- **Weight**: 2px stroke weight for consistency
- **Rounded Corners**: 2px radius for modern feel

### Icon Categories
- **Medical**: Surgical tools, medical symbols, anatomy
- **Technology**: Circuit patterns, data visualization, innovation
- **Navigation**: Arrows, menu icons, interface elements
- **Social**: Platform-specific icons with consistent style

---

## 15. Motion Design Direction

### Animation Principles
- **Duration**: Fast (0.15s), Standard (0.3s), Slow (0.5s)
- **Easing**: Cubic-bezier(0.4, 0, 0.2, 1) for natural movement
- **Stagger**: 0.1s delays for sequential animations
- **Spring**: Subtle spring physics for micro-interactions

### Key Animations
```css
/* Fade In Up */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Scale In */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Slide In Right */
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

---

## 16. Responsive Behavior

### Breakpoints
```css
/* Mobile First Approach */
@media (max-width: 640px) { /* Mobile */ }
@media (min-width: 641px) and (max-width: 768px) { /* Tablet */ }
@media (min-width: 769px) and (max-width: 1024px) { /* Small Desktop */ }
@media (min-width: 1025px) and (max-width: 1280px) { /* Desktop */ }
@media (min-width: 1281px) { /* Large Desktop */ }
```

### Responsive Spacing
```css
/* Mobile */
.section-padding-y-mobile { padding: var(--space-12) 0; }

/* Tablet */
.section-padding-y-tablet { padding: var(--space-16) 0; }

/* Desktop */
.section-padding-y-desktop { padding: var(--space-20) 0; }

/* Large Desktop */
.section-padding-y-large { padding: var(--space-24) 0; }
```

---

## 17. Dark/Light Visual Balancing

### Light Mode (Primary)
- **Background**: White with subtle gradients
- **Text**: High contrast gray hierarchy
- **Accent**: Primary blue with secondary teal
- **Shadows**: Subtle, multi-layered for depth

### Dark Mode (Secondary)
- **Background**: Deep charcoal with glass effects
- **Text**: Reduced contrast for comfort
- **Accent**: Brighter primary colors
- **Shadows**: Glowing effects with reduced opacity

### Theme Transition
```css
.theme-transition {
  transition: background-color 0.3s ease, 
              color 0.3s ease, 
              border-color 0.3s ease,
              box-shadow 0.3s ease;
}
```

---

## 18. Premium Healthcare Visual Language

### Visual Hierarchy
1. **Trust Signals**: Certifications, awards, institutional affiliations
2. **Professional Imagery**: High-quality surgical photography
3. **Data Visualization**: Clean medical charts and statistics
4. **Human Elements**: Patient stories, team photos

### Content Principles
- **Authority**: Evidence-based information
- **Clarity**: Simple explanations of complex procedures
- **Empathy**: Patient-centered language
- **Innovation**: Forward-thinking technology showcase

### Interaction Patterns
- **Progressive Disclosure**: Information revealed on demand
- **Contextual Help**: Tooltips and guided tours
- **Smooth Transitions**: Professional animations
- **Accessibility**: WCAG 2.1 AA compliance

---

## Implementation Notes

### CSS Custom Properties
All design tokens use CSS custom properties for easy theming and maintenance.

### Component Library
Build components with consistent props and styling patterns following the design system.

### Performance
- Optimize images with WebP format
- Use lazy loading for below-the-fold content
- Implement critical CSS for fast initial render
- Minimize animation complexity for smooth performance

### Accessibility
- Minimum 4.5:1 contrast ratio for normal text
- 3:1 for large text (18px+)
- Focus states for all interactive elements
- Semantic HTML structure
- ARIA labels where needed
