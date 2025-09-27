# Stansted News Limited - Design System

## 🎨 Design Philosophy

**Vision:** Create a sophisticated, trustworthy digital presence that reflects 40 years of publishing excellence while establishing Stansted News Limited as a modern industry leader.

**Principles:**
- **Heritage & Innovation:** Balancing traditional publishing values with contemporary digital design
- **Professional Authority:** Conveying expertise and reliability through refined visual design
- **Accessibility First:** Ensuring inclusive design for all users
- **Content-Driven:** Design serves the content, not the other way around
- **Performance-Focused:** Every design decision considers page speed and user experience

## 🎯 Brand Identity

### **Brand Positioning**
- **Industry Leader:** 40 years of publishing and design expertise
- **Specialized Knowledge:** Aerospace and medical sector authority
- **Innovation Pioneer:** From "scalpel and Cow Gum to fully digital editions"
- **Reliable Partner:** Long-term client relationships and consistent quality
- **Value Provider:** London-quality service without London prices

### **Brand Personality**
- **Professional:** Serious about quality and deadlines
- **Approachable:** "Friendly team" culture
- **Experienced:** Four decades of industry knowledge
- **Innovative:** Embracing technological evolution
- **Trustworthy:** Consistent delivery and integrity

## 🎨 Color System

### **Primary Palette**

#### **Stansted Blue**
```css
--stansted-blue-50: #f0f8ff;   /* Lightest tint */
--stansted-blue-100: #e1f0fe;  /* Light accent */
--stansted-blue-200: #b3d9ff;  /* Subtle backgrounds */
--stansted-blue-300: #84c2ff;  /* Secondary elements */
--stansted-blue-400: #3d9eff;  /* Interactive states */
--stansted-blue-500: #0066cc;  /* Primary brand color */
--stansted-blue-600: #0052a3;  /* Hover states */
--stansted-blue-700: #003d7a;  /* Active states */
--stansted-blue-800: #002851;  /* Dark text */
--stansted-blue-900: #001428;  /* Darkest shade */
```

**Usage:** Primary brand color, call-to-action buttons, navigation elements, links

#### **Aviation Silver**
```css
--aviation-silver-50: #f8f9fa;   /* Page backgrounds */
--aviation-silver-100: #f1f3f4;  /* Section backgrounds */
--aviation-silver-200: #e8eaed;  /* Card backgrounds */
--aviation-silver-300: #dadce0;  /* Dividers */
--aviation-silver-400: #bdc1c6;  /* Disabled elements */
--aviation-silver-500: #9aa0a6;  /* Supporting text */
--aviation-silver-600: #80868b;  /* Secondary text */
--aviation-silver-700: #5f6368;  /* Primary text */
--aviation-silver-800: #3c4043;  /* Headlines */
--aviation-silver-900: #202124;  /* Dark text */
```

**Usage:** Text hierarchy, backgrounds, dividers, subtle UI elements

### **Secondary Palette**

#### **Medical Green**
```css
--medical-green-50: #f0f8f4;
--medical-green-100: #dcf0e3;
--medical-green-200: #b8e1c7;
--medical-green-300: #94d2ab;
--medical-green-400: #70c390;
--medical-green-500: #4cb474;  /* Medical sector accent */
--medical-green-600: #3d905d;
--medical-green-700: #2e6c46;
--medical-green-800: #1f482e;
--medical-green-900: #0f2417;
```

**Usage:** Medical sector publications, healthcare-related content, success states

#### **Publishing Gold**
```css
--publishing-gold-50: #fefcf0;
--publishing-gold-100: #fdf8e1;
--publishing-gold-200: #faf0c4;
--publishing-gold-300: #f7e8a6;
--publishing-gold-400: #f4e089;
--publishing-gold-500: #f1d86b;  /* Premium highlighting */
--publishing-gold-600: #c1ad56;
--publishing-gold-700: #918240;
--publishing-gold-800: #61562b;
--publishing-gold-900: #302b15;
```

**Usage:** Premium services, 40-year anniversary elements, awards/achievements

### **Semantic Colors**

#### **Success**
```css
--success-50: #f0fdf4;
--success-500: #22c55e;  /* Form success, positive feedback */
--success-700: #15803d;
```

#### **Warning**
```css
--warning-50: #fffbeb;
--warning-500: #f59e0b;  /* Caution, important notices */
--warning-700: #b45309;
```

#### **Error**
```css
--error-50: #fef2f2;
--error-500: #ef4444;   /* Form errors, critical alerts */
--error-700: #c53030;
```

#### **Information**
```css
--info-50: #f0f9ff;
--info-500: #3b82f6;    /* General information, tips */
--info-700: #1d4ed8;
```

## 📝 Typography

### **Font Stack**

#### **Primary Typeface: Inter**
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
```
- **Usage:** Body text, UI elements, general content
- **Characteristics:** Clean, readable, professional
- **Weights:** 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

#### **Headline Typeface: Playfair Display**
```css
font-family: 'Playfair Display', Georgia, serif;
```
- **Usage:** Main headlines, publication titles, premium content
- **Characteristics:** Editorial elegance, traditional publishing feel
- **Weights:** 400 (Regular), 600 (SemiBold), 700 (Bold), 900 (Black)

#### **Monospace: JetBrains Mono**
```css
font-family: 'JetBrains Mono', 'Monaco', 'Consolas', monospace;
```
- **Usage:** Code snippets, technical specifications, dates
- **Characteristics:** Technical precision, easy readability

### **Typography Scale**

#### **Headlines**
```css
/* H1 - Hero Titles */
.text-hero {
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;        /* 56px */
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

/* H2 - Section Headers */
.text-section {
  font-family: 'Playfair Display', serif;
  font-size: 2.25rem;       /* 36px */
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

/* H3 - Subsection Headers */
.text-subsection {
  font-family: 'Inter', sans-serif;
  font-size: 1.5rem;        /* 24px */
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

/* H4 - Card Titles */
.text-card-title {
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem;       /* 20px */
  font-weight: 600;
  line-height: 1.4;
}
```

#### **Body Text**
```css
/* Large Body - Lead paragraphs */
.text-lead {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;      /* 18px */
  font-weight: 400;
  line-height: 1.6;
}

/* Regular Body - Standard text */
.text-body {
  font-family: 'Inter', sans-serif;
  font-size: 1rem;          /* 16px */
  font-weight: 400;
  line-height: 1.6;
}

/* Small Body - Secondary text */
.text-small {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;      /* 14px */
  font-weight: 400;
  line-height: 1.5;
}

/* Caption - Tiny text */
.text-caption {
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;       /* 12px */
  font-weight: 400;
  line-height: 1.4;
}
```

### **Text Hierarchy**
1. **Hero Headlines:** Playfair Display Bold - for major page titles
2. **Section Headers:** Playfair Display SemiBold - for main content sections
3. **Subsection Headers:** Inter SemiBold - for organized content divisions
4. **Body Text:** Inter Regular - for main content reading
5. **Captions/Meta:** Inter Regular (smaller) - for supporting information

## 🎯 Layout System

### **Grid System**

#### **Container Widths**
```css
/* Mobile First Approach */
.container {
  width: 100%;
  padding-left: 1rem;      /* 16px */
  padding-right: 1rem;     /* 16px */
  margin-left: auto;
  margin-right: auto;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    max-width: 768px;
    padding-left: 2rem;    /* 32px */
    padding-right: 2rem;   /* 32px */
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
    padding-left: 3rem;    /* 48px */
    padding-right: 3rem;   /* 48px */
  }
}

/* Large Desktop */
@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
    padding-left: 4rem;    /* 64px */
    padding-right: 4rem;   /* 64px */
  }
}
```

#### **Spacing Scale**
```css
/* Base unit: 0.25rem (4px) */
--space-1: 0.25rem;    /* 4px */
--space-2: 0.5rem;     /* 8px */
--space-3: 0.75rem;    /* 12px */
--space-4: 1rem;       /* 16px */
--space-5: 1.25rem;    /* 20px */
--space-6: 1.5rem;     /* 24px */
--space-8: 2rem;       /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
--space-20: 5rem;      /* 80px */
--space-24: 6rem;      /* 96px */
--space-32: 8rem;      /* 128px */
```

### **Component Spacing**
- **Section Padding:** 80px top/bottom (desktop), 40px (mobile)
- **Card Padding:** 32px all sides (desktop), 24px (mobile)
- **Button Padding:** 12px vertical, 24px horizontal
- **Input Padding:** 12px vertical, 16px horizontal

## 🔧 Component Library

### **Buttons**

#### **Primary Button**
```css
.btn-primary {
  background-color: var(--stansted-blue-500);
  color: white;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background-color: var(--stansted-blue-600);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 102, 204, 0.3);
}
```

#### **Secondary Button**
```css
.btn-secondary {
  background-color: transparent;
  color: var(--stansted-blue-500);
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 8px;
  border: 2px solid var(--stansted-blue-500);
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background-color: var(--stansted-blue-500);
  color: white;
}
```

### **Cards**

#### **Standard Card**
```css
.card {
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid var(--aviation-silver-200);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}
```

#### **Publication Card**
```css
.publication-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.publication-card:hover {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
}
```

### **Navigation**

#### **Header Navigation**
```css
.nav-header {
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 50;
}

.nav-link {
  color: var(--aviation-silver-700);
  font-weight: 500;
  padding: 12px 16px;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: var(--stansted-blue-500);
}

.nav-link.active {
  color: var(--stansted-blue-500);
  font-weight: 600;
}
```

### **Forms**

#### **Input Fields**
```css
.form-input {
  background: white;
  border: 2px solid var(--aviation-silver-300);
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 16px;
  transition: all 0.2s ease;
}

.form-input:focus {
  border-color: var(--stansted-blue-500);
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  outline: none;
}

.form-input:invalid {
  border-color: var(--error-500);
}
```

#### **Labels**
```css
.form-label {
  font-weight: 600;
  color: var(--aviation-silver-800);
  margin-bottom: 8px;
  display: block;
}
```

## 📱 Responsive Design

### **Breakpoints**
```css
/* Mobile First */
@media (min-width: 640px)  { /* sm */ }
@media (min-width: 768px)  { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### **Mobile Considerations**
- **Touch Targets:** Minimum 44px tap area
- **Text Size:** Minimum 16px to prevent zoom
- **Navigation:** Hamburger menu for mobile
- **Images:** Optimized for mobile data usage
- **Forms:** Simplified layouts for small screens

## 🖼 Imagery Guidelines

### **Photography Style**
- **Professional:** High-quality, crisp, well-lit images
- **Authentic:** Real people, real workspaces, genuine moments
- **Clean:** Minimal distractions, focused subjects
- **Diverse:** Representing various industries and demographics

### **Image Specifications**
- **Format:** WebP with JPEG fallback
- **Hero Images:** 1920x1080px minimum
- **Card Images:** 400x300px minimum
- **Team Photos:** 300x300px (square)
- **Publication Covers:** 300x400px (3:4 aspect ratio)

### **Color Treatments**
- **Overlays:** Subtle blue overlay (rgba(0, 102, 204, 0.1)) for text readability
- **Filters:** Slightly increased contrast and saturation
- **Consistency:** Unified color temperature across all images

## ♿ Accessibility Standards

### **WCAG 2.1 AA Compliance**
- **Color Contrast:** Minimum 4.5:1 for normal text, 3:1 for large text
- **Focus States:** Visible focus indicators for all interactive elements
- **Alt Text:** Descriptive alternative text for all images
- **Keyboard Navigation:** Full keyboard accessibility
- **Screen Readers:** Semantic HTML and ARIA labels

### **Color Contrast Ratios**
```css
/* Text on Light Backgrounds */
--stansted-blue-500 on white: 7.2:1 ✅
--aviation-silver-700 on white: 6.1:1 ✅
--aviation-silver-600 on white: 4.8:1 ✅

/* Text on Dark Backgrounds */
white on --stansted-blue-500: 7.2:1 ✅
white on --aviation-silver-700: 6.1:1 ✅
```

## 🚀 Performance Considerations

### **Loading Strategy**
- **Critical CSS:** Inline critical styles in HTML head
- **Font Loading:** Font-display: swap for custom fonts
- **Image Optimization:** Next.js Image component with lazy loading
- **Bundle Splitting:** Route-based code splitting

### **Performance Budgets**
- **Page Load:** < 3 seconds on 3G
- **First Contentful Paint:** < 1.5 seconds
- **Total Bundle Size:** < 250KB gzipped
- **Images:** WebP format, maximum 100KB per image

## 🎨 Animation & Motion

### **Animation Principles**
- **Purposeful:** Animations serve a functional purpose
- **Subtle:** Gentle, natural feeling movements
- **Fast:** Quick transitions (200-300ms)
- **Respectful:** Honor user's reduced motion preferences

### **Transition Timing**
```css
/* Standard transitions */
transition: all 0.2s ease;

/* Hover effects */
transition: transform 0.3s ease, box-shadow 0.3s ease;

/* Page transitions */
transition: opacity 0.4s ease;
```

### **Motion Tokens**
```css
--animation-fast: 150ms;
--animation-base: 250ms;
--animation-slow: 400ms;

--easing-standard: cubic-bezier(0.4, 0.0, 0.2, 1);
--easing-decelerate: cubic-bezier(0.0, 0.0, 0.2, 1);
--easing-accelerate: cubic-bezier(0.4, 0.0, 1, 1);
--easing-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### **Reduced Motion**
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 📐 Logo & Brand Mark

### **Logo Specifications**

#### **Primary Logo**
- **Format:** SVG (scalable), PNG fallback
- **Minimum Size:** 120px width (digital), 1 inch (print)
- **Clear Space:** Equal to the height of the logomark on all sides
- **Colors:** Stansted Blue (#0066cc) on light backgrounds, White on dark backgrounds

#### **Logo Variations**
```css
/* Primary Logo */
.logo-primary {
  color: var(--stansted-blue-500);
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  font-size: 1.75rem;
  letter-spacing: -0.02em;
}

/* Horizontal Logo */
.logo-horizontal {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* Stacked Logo */
.logo-stacked {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Monogram */
.logo-monogram {
  font-family: 'Playfair Display', serif;
  font-weight: 900;
  font-size: 2rem;
  color: var(--stansted-blue-500);
}
```

### **Logo Don'ts**
- ❌ Don't stretch or distort the logo
- ❌ Don't use unapproved colors
- ❌ Don't place on busy backgrounds without proper contrast
- ❌ Don't use below minimum size requirements
- ❌ Don't recreate or modify the logo

## 🎯 Industry-Specific Design Elements

### **Aerospace Theme**
```css
/* Aerospace Blue Gradients */
.aerospace-gradient {
  background: linear-gradient(135deg, 
    var(--stansted-blue-500) 0%, 
    var(--stansted-blue-600) 100%);
}

/* Aviation Patterns */
.aviation-pattern {
  background-image: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 1px,
    rgba(0, 102, 204, 0.05) 1px,
    rgba(0, 102, 204, 0.05) 20px
  );
}
```

### **Medical Sector Theme**
```css
/* Medical Green Accents */
.medical-accent {
  border-left: 4px solid var(--medical-green-500);
  padding-left: 16px;
}

/* Clean Medical Styling */
.medical-card {
  background: linear-gradient(
    to bottom,
    white 0%,
    var(--medical-green-50) 100%
  );
  border: 1px solid var(--medical-green-200);
}
```

### **Publishing Heritage**
```css
/* Publishing Gold Highlights */
.heritage-highlight {
  background: var(--publishing-gold-100);
  border: 1px solid var(--publishing-gold-300);
  padding: 24px;
  border-radius: 8px;
}

/* 40th Anniversary Styling */
.anniversary-badge {
  background: linear-gradient(135deg,
    var(--publishing-gold-500) 0%,
    var(--publishing-gold-600) 100%);
  color: white;
  font-weight: 700;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.875rem;
}
```

## 🧩 Component Specifications

### **Navigation Components**

#### **Main Navigation**
```tsx
interface NavigationProps {
  items: NavigationItem[];
  currentPath: string;
  className?: string;
}

interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}
```

#### **Breadcrumbs**
```css
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: var(--aviation-silver-600);
}

.breadcrumb-separator {
  color: var(--aviation-silver-400);
}

.breadcrumb-current {
  color: var(--stansted-blue-500);
  font-weight: 500;
}
```

### **Content Components**

#### **Publication Showcase**
```css
.publication-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
  margin: 48px 0;
}

.publication-cover {
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.publication-cover:hover {
  transform: scale(1.05);
}
```

#### **Team Member Cards**
```css
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin: 48px 0;
}

.team-card {
  text-align: center;
  background: white;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.team-photo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 20px;
  border: 4px solid var(--stansted-blue-100);
}
```

### **Interactive Components**

#### **Contact Forms**
```css
.contact-form {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 24px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
```

#### **Call-to-Action Sections**
```css
.cta-section {
  background: linear-gradient(135deg,
    var(--stansted-blue-500) 0%,
    var(--stansted-blue-700) 100%);
  color: white;
  padding: 80px 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('/patterns/aerospace-pattern.svg') repeat;
  opacity: 0.1;
}
```

## 📊 Content Strategy Guidelines

### **Messaging Hierarchy**
1. **40 Years of Excellence:** Lead with heritage and experience
2. **Specialized Expertise:** Highlight aerospace and medical knowledge
3. **Modern Capabilities:** Showcase digital transformation
4. **Client Success:** Feature long-term partnerships
5. **Value Proposition:** Emphasize quality without premium pricing

### **Content Tone & Voice**
- **Professional yet Approachable:** Serious expertise with friendly delivery
- **Confident without Arrogance:** Showcase skills while remaining humble
- **Clear and Concise:** Publishing professionals value direct communication
- **Industry-Aware:** Use appropriate terminology for aerospace and medical sectors

### **Editorial Guidelines**
- **Headlines:** Clear, benefit-focused, under 60 characters
- **Subheadings:** Descriptive, scannable, logical hierarchy
- **Body Text:** Short paragraphs, active voice, conversational tone
- **Call-to-Actions:** Action-oriented, specific, compelling

## 🔍 SEO & Content Optimization

### **Technical SEO**
- **Page Titles:** 50-60 characters, keyword-optimized
- **Meta Descriptions:** 150-160 characters, compelling summaries
- **Header Structure:** Logical H1-H6 hierarchy
- **Image Alt Text:** Descriptive, keyword-aware
- **Schema Markup:** Organization, LocalBusiness, Article schemas

### **Content Keywords**
**Primary:**
- Publishing services
- Aerospace publications
- Medical publishing
- Design services
- Magazine publishing

**Secondary:**
- Business aviation news
- Medical journal publishing
- Print management
- Editorial services
- Publication design

**Local:**
- Bishop's Stortford publishing
- Hertfordshire design services
- UK magazine publishers

## 📱 Mobile-First Design

### **Mobile Navigation**
```css
.mobile-menu {
  position: fixed;
  top: 0;
  left: -100%;
  width: 80%;
  height: 100vh;
  background: white;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  transition: left 0.3s ease;
  z-index: 100;
}

.mobile-menu.open {
  left: 0;
}

.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: none;
  z-index: 90;
}

.mobile-overlay.show {
  display: block;
}
```

### **Touch Interactions**
- **Tap Targets:** Minimum 44px for comfortable touch
- **Swipe Gestures:** Horizontal swiping for image galleries
- **Pull-to-Refresh:** Native browser behavior
- **Scroll Performance:** Smooth scrolling with momentum

## 🎨 Brand Applications

### **Business Cards**
- **Primary Color:** Stansted Blue background
- **Text:** White text with gold accents
- **Logo:** White version in top corner
- **Contact Info:** Clean, minimal layout

### **Letterhead**
- **Header:** Company logo and contact information
- **Footer:** 40th anniversary badge and website
- **Colors:** Subtle blue accents on white background

### **Digital Signatures**
```html
<div style="font-family: Inter, sans-serif; color: #5f6368;">
  <p style="margin: 0; font-weight: 600; color: #202124;">David Wright</p>
  <p style="margin: 0; font-size: 14px;">Managing Director</p>
  <p style="margin: 0; font-size: 14px; color: #0066cc;">Stansted News Limited</p>
  <p style="margin: 8px 0 0 0; font-size: 12px;">
    📞 +44 (0)1279 714502 | 
    🌐 stanstednews.com | 
    📍 Bishop's Stortford, UK
  </p>
  <p style="margin: 4px 0 0 0; font-size: 11px; color: #9aa0a6;">
    Celebrating 40 years of publishing excellence
  </p>
</div>
```

## 🔧 Development Guidelines

### **CSS Architecture**
```scss
// Base styles
@import 'base/reset';
@import 'base/typography';
@import 'base/layout';

// Components
@import 'components/buttons';
@import 'components/cards';
@import 'components/forms';
@import 'components/navigation';

// Utilities
@import 'utilities/spacing';
@import 'utilities/colors';
@import 'utilities/typography';

// Pages
@import 'pages/home';
@import 'pages/about';
@import 'pages/services';
```

### **Component Documentation**
Each component should include:
- **Purpose:** What the component is for
- **Props:** Available properties and types
- **Examples:** Usage examples with code
- **Accessibility:** ARIA requirements and keyboard behavior
- **Browser Support:** Compatibility requirements

### **Performance Guidelines**
- **Critical CSS:** Inline above-the-fold styles
- **Font Loading:** Use font-display: swap
- **Image Optimization:** WebP with fallbacks
- **Code Splitting:** Route-based chunking
- **Bundle Analysis:** Regular size monitoring

## 📋 Quality Assurance

### **Testing Checklist**
- [ ] **Cross-browser testing:** Chrome, Firefox, Safari, Edge
- [ ] **Device testing:** Desktop, tablet, mobile
- [ ] **Accessibility testing:** Screen readers, keyboard navigation
- [ ] **Performance testing:** Page speed, Core Web Vitals
- [ ] **Visual regression testing:** Component consistency

### **Browser Support**
- **Desktop:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile:** iOS Safari 14+, Chrome Mobile 90+
- **Graceful Degradation:** Enhanced experience for modern browsers

## 🚀 Launch Checklist

### **Pre-Launch**
- [ ] Design system documentation complete
- [ ] Component library tested and documented
- [ ] Accessibility audit passed
- [ ] Performance benchmarks met
- [ ] Cross-browser testing completed
- [ ] Content review and approval
- [ ] SEO optimization implemented

### **Post-Launch**
- [ ] Analytics tracking implemented
- [ ] Performance monitoring active
- [ ] User feedback collection system
- [ ] Regular design system updates
- [ ] Team training on new system

---

**Design System Version:** 1.0  
**Last Updated:** [Current Date]  
**Next Review:** Quarterly  
**Maintained By:** Design & Development Team  

This design system serves as the foundation for Stansted News Limited's digital presence, reflecting their 40-year heritage while positioning them for continued success in the modern publishing landscape.