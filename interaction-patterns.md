# PSVRAO Platform - Visual Hierarchy & Interaction Patterns

## Visual Hierarchy System

### Typography Hierarchy
```css
/* Hero Level - Maximum Impact */
.hero-headline {
  font-size: 4rem;
  font-weight: 200;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--gray-900);
  margin-bottom: 1.5rem;
}

/* Section Headers - Major Sections */
.section-header {
  font-size: 2.5rem;
  font-weight: 300;
  line-height: 1.2;
  color: var(--gray-800);
  margin-bottom: 1rem;
}

/* Feature Headers - Component Level */
.feature-header {
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--gray-700);
  margin-bottom: 0.75rem;
}

/* Body Content - Information */
.body-content {
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.6;
  color: var(--gray-600);
}

/* Supporting Text - Metadata */
.supporting-text {
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.5;
  color: var(--gray-500);
}
```

### Color Hierarchy
```css
/* Primary Actions */
.primary-action {
  background: linear-gradient(135deg, var(--primary-600), var(--primary-700));
  color: white;
  box-shadow: 0 4px 14px 0 rgba(59, 130, 246, 0.25);
}

/* Secondary Actions */
.secondary-action {
  background: transparent;
  color: var(--primary-600);
  border: 1px solid var(--primary-200);
}

/* Accent Elements */
.accent-element {
  color: var(--secondary-500);
  background: var(--secondary-50);
}

/* Trust Indicators */
.trust-indicator {
  color: var(--success-600);
  background: var(--success-50);
}
```

---

## Component Interaction Patterns

### 1. Navigation Interactions

#### Primary Navigation
```css
.nav-primary {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-item {
  position: relative;
  transition: all 0.2s ease;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--primary-500);
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-item:hover::after,
.nav-item.active::after {
  width: 80%;
}

.nav-item:hover {
  color: var(--primary-600);
  transform: translateY(-1px);
}
```

#### Mega Menu Interactions
```css
.mega-menu {
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.mega-menu.active {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.mega-menu-item {
  position: relative;
  padding-left: 0;
  transition: all 0.2s ease;
}

.mega-menu-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 3px;
  height: 0;
  background: var(--primary-500);
  transition: all 0.3s ease;
  transform: translateY(-50%);
}

.mega-menu-item:hover::before {
  height: 70%;
}

.mega-menu-item:hover {
  padding-left: 1rem;
  color: var(--primary-600);
}
```

### 2. Card Interaction Patterns

#### Feature Cards
```css
.card-feature {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.card-feature::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.6s ease;
}

.card-feature:hover::before {
  left: 100%;
}

.card-feature:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
}

.card-feature:hover .card-icon {
  transform: scale(1.1) rotate(5deg);
  background: linear-gradient(135deg, var(--primary-600), var(--secondary-600));
}
```

#### Technology Cards
```css
.card-tech {
  position: relative;
  transition: all 0.3s ease;
}

.card-tech::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 20px;
  padding: 2px;
  background: linear-gradient(135deg, var(--primary-500), var(--secondary-500));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card-tech:hover::after {
  opacity: 1;
}

.card-tech:hover {
  transform: translateY(-4px);
}
```

### 3. Button Interaction Patterns

#### Primary Button States
```css
.btn-primary {
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-primary::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.6s ease, height 0.6s ease;
}

.btn-primary:hover::before {
  width: 300px;
  height: 300px;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px 0 rgba(59, 130, 246, 0.35);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 4px 14px 0 rgba(59, 130, 246, 0.25);
}
```

#### Ghost Button Interactions
```css
.btn-ghost {
  position: relative;
  transition: all 0.3s ease;
}

.btn-ghost::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary-500);
  transition: width 0.3s ease;
}

.btn-ghost:hover::before {
  width: 100%;
}

.btn-ghost:hover {
  color: var(--primary-600);
  background: var(--primary-50);
}
```

### 4. Form Interaction Patterns

#### Input Field States
```css
.form-input {
  transition: all 0.3s ease;
  position: relative;
}

.form-input:focus {
  transform: translateY(-1px);
  box-shadow: 0 4px 20px -4px rgba(59, 130, 246, 0.2);
}

.form-input.error {
  animation: shake 0.5s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.form-label {
  transition: all 0.2s ease;
}

.form-input:focus + .form-label,
.form-input:not(:placeholder-shown) + .form-label {
  transform: translateY(-1.5rem) scale(0.85);
  color: var(--primary-600);
}
```

### 5. Accordion Interaction Patterns

```css
.accordion-header {
  position: relative;
  transition: all 0.3s ease;
}

.accordion-header::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 4px;
  height: 0;
  background: var(--primary-500);
  transition: all 0.3s ease;
  transform: translateY(-50%);
}

.accordion-header:hover::before,
.accordion-header.active::before {
  height: 70%;
}

.accordion-icon {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.accordion-header.active .accordion-icon {
  transform: rotate(180deg);
}

.accordion-content {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.accordion-content.active {
  max-height: 500px;
  opacity: 1;
  padding-top: 1rem;
}
```

### 6. Video Interaction Patterns

```css
.video-container {
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
}

.video-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.video-container:hover::before {
  opacity: 1;
}

.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.video-container:hover .play-button {
  transform: translate(-50%, -50%) scale(1.1);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
}

.play-button::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(2); opacity: 0; }
}
```

### 7. Gallery Interaction Patterns

```css
.gallery-item {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.gallery-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(20, 184, 166, 0.1));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-item:hover::before {
  opacity: 1;
}

.gallery-item:hover {
  transform: scale(1.03);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  z-index: 10;
}

.gallery-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
  padding: 2rem;
  transform: translateY(100%);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.gallery-item:hover .gallery-overlay {
  transform: translateY(0);
}
```

---

## Micro-Interactions

### Loading States
```css
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--gray-200);
  border-top: 3px solid var(--primary-500);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.skeleton-loader {
  background: linear-gradient(90deg, var(--gray-200) 25%, var(--gray-100) 50%, var(--gray-200) 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### Hover Effects
```css
.hover-lift {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-4px);
}

.hover-glow {
  transition: all 0.3s ease;
}

.hover-glow:hover {
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
}

.hover-scale {
  transition: transform 0.3s ease;
}

.hover-scale:hover {
  transform: scale(1.05);
}
```

### Focus States
```css
.focus-ring {
  transition: all 0.2s ease;
}

.focus-ring:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
}

.focus-ring:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}
```

---

## Scroll Animations

### Fade In Animations
```css
.fade-in-up {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-in-up.visible {
  opacity: 1;
  transform: translateY(0);
}

.fade-in-left {
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-in-left.visible {
  opacity: 1;
  transform: translateX(0);
}

.fade-in-right {
  opacity: 0;
  transform: translateX(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-in-right.visible {
  opacity: 1;
  transform: translateX(0);
}
```

### Stagger Animations
```css
.stagger-item {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.stagger-item.visible {
  opacity: 1;
  transform: translateY(0);
}

.stagger-item:nth-child(1) { transition-delay: 0.1s; }
.stagger-item:nth-child(2) { transition-delay: 0.2s; }
.stagger-item:nth-child(3) { transition-delay: 0.3s; }
.stagger-item:nth-child(4) { transition-delay: 0.4s; }
.stagger-item:nth-child(5) { transition-delay: 0.5s; }
.stagger-item:nth-child(6) { transition-delay: 0.6s; }
```

---

## Responsive Interaction Patterns

### Touch Interactions
```css
@media (hover: none) and (pointer: coarse) {
  .nav-item:hover::after {
    width: 0;
  }
  
  .nav-item:active::after {
    width: 80%;
  }
  
  .card-feature:hover {
    transform: none;
  }
  
  .card-feature:active {
    transform: scale(0.98);
  }
}
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Performance Optimizations

### Hardware Acceleration
```css
.gpu-accelerated {
  transform: translateZ(0);
  will-change: transform, opacity;
}
```

### Containment
```css
.contain-layout {
  contain: layout;
}

.contain-paint {
  contain: paint;
}

.contain-size {
  contain: size;
}
```

---

## Accessibility Enhancements

### Screen Reader Support
```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.focus-visible-only:focus:not(:focus-visible) {
  outline: none;
}
```

### High Contrast Mode
```css
@media (prefers-contrast: high) {
  .btn-primary {
    background: var(--primary-700);
    border: 2px solid var(--primary-900);
  }
  
  .card-feature {
    border: 2px solid var(--gray-400);
  }
}
```
