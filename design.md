# WikiCapital Homepage Redesign — Design Specification

## 1. Project Overview

WikiCapital needs a complete homepage redesign into a premium, modern, animated investment marketplace website.

The current homepage should not be treated as the visual baseline. It only provides context about the platform and available routes. The new homepage should be designed from scratch as a high-quality fintech/investment landing page.

The final UI should communicate that WikiCapital is a serious platform for:

- Companies raising capital
- Investors discovering opportunities
- Business buyers exploring acquisitions
- Business owners listing opportunities
- Deal makers managing private-market connections

---

## 2. Core Brand Direction

### Brand Concept

**Where Capital Meets Opportunity**

### Primary Message

WikiCapital connects investors, companies, founders, business sellers, and buyers through a structured investment and opportunity marketplace.

### Desired Perception

The homepage should feel:

- Premium
- Clean
- Professional
- Investor-grade
- Trustworthy
- Animated
- High-converting
- Corporate fintech
- Modern SaaS
- Private market focused
- Spacious and polished

The UI should not feel like a basic directory, admin panel, dashboard clone, or generic template.

---

## 3. Theme Direction

Use a **light professional fintech theme**.

The design should feel like a clean enterprise-grade investment platform with premium visual details, animated graphics, soft gradients, financial dashboard previews, and investor/company matching visuals.

### Visual Keywords

- Light fintech
- Enterprise SaaS
- Investment marketplace
- Capital network
- Clean dashboard
- Soft blue/cyan gradients
- White premium cards
- Trust-first layout
- Animated data visuals
- Spacious sections
- Rounded professional components

---

## 4. Color System

### Primary Palette

| Usage | Color |
|---|---|
| Main Background | `#F8FAFC` |
| Secondary Background | `#EEF4FF` |
| Warm Highlight Background | `#FFF8ED` |
| Card Background | `#FFFFFF` |
| Primary Blue | `#1D4ED8` |
| Deep Navy Text | `#0F172A` |
| Accent Cyan | `#38BDF8` |
| Accent Indigo | `#4F46E5` |
| Premium Gold Accent | `#D6A85C` |
| Success / Verified Green | `#16A34A` |
| Main Text | `#0F172A` |
| Secondary Text | `#334155` |
| Muted Text | `#64748B` |
| Default Border | `#E2E8F0` |
| Soft Blue Border | `#BFDBFE` |

### Glow / Shadow Tokens

| Usage | Value |
|---|---|
| Card Shadow | `rgba(15, 23, 42, 0.08)` |
| Strong Card Shadow | `rgba(15, 23, 42, 0.14)` |
| Blue Glow | `rgba(29, 78, 216, 0.18)` |
| Cyan Glow | `rgba(56, 189, 248, 0.22)` |
| Gold Glow | `rgba(214, 168, 92, 0.20)` |

### CSS Variables

```css
:root {
  --color-bg-main: #F8FAFC;
  --color-bg-secondary: #EEF4FF;
  --color-bg-warm: #FFF8ED;

  --color-primary: #1D4ED8;
  --color-primary-dark: #0F172A;
  --color-accent-cyan: #38BDF8;
  --color-accent-indigo: #4F46E5;
  --color-accent-gold: #D6A85C;
  --color-success: #16A34A;

  --color-text-main: #0F172A;
  --color-text-secondary: #334155;
  --color-text-muted: #64748B;

  --color-border: #E2E8F0;
  --color-border-blue: #BFDBFE;

  --shadow-card: 0 18px 60px rgba(15, 23, 42, 0.08);
  --shadow-card-strong: 0 24px 80px rgba(15, 23, 42, 0.14);
}
```

---

## 5. Typography System

Use premium, modern, highly readable typography.

### Recommended Fonts

- Inter
- Manrope
- Plus Jakarta Sans
- Satoshi-style font if available
- Space Grotesk for stats, numbers, and financial metrics

### Typography Rules

| Element | Style Direction |
|---|---|
| Hero Heading | Very large, bold, tight line height |
| Section Heading | Bold, clear, strong hierarchy |
| Body Text | Comfortable line height, muted color |
| Stats / Numbers | Space Grotesk or strong numeric styling |
| Buttons | Medium/semi-bold, clear labels |
| Captions | Small, uppercase or muted |

### Suggested Sizes

| Element | Desktop |
|---|---|
| Hero Heading | `64px - 84px` |
| Hero Subtitle | `20px - 24px` |
| Section Heading | `42px - 56px` |
| Card Title | `22px - 28px` |
| Body Text | `16px - 18px` |
| Small Label | `12px - 14px` |

Mobile sizes should be reduced but still feel premium.

---

## 6. Layout System

### Container

Use a consistent max-width container.

```css
max-width: 1200px - 1320px;
padding-left/right: 24px desktop, 16px mobile;
```

### Section Spacing

| Breakpoint | Section Padding |
|---|---|
| Desktop | `96px - 140px` vertical |
| Tablet | `72px - 96px` vertical |
| Mobile | `56px - 72px` vertical |

### Border Radius

| Element | Radius |
|---|---|
| Cards | `20px - 28px` |
| Buttons | `999px` or `14px - 18px` |
| Dashboard Mockups | `28px - 36px` |
| Bento Cards | `24px - 32px` |
| Pills / Tags | `999px` |

---

## 7. Animation Direction

The site should be animation-heavy, but still smooth and professional.

Animations should support the business story, not distract from it.

### Use GSAP / ScrollTrigger For

- Hero timeline animation
- Text reveal
- Scroll-based storytelling
- Pinned sections
- Dashboard reveal
- Chart line drawing
- Parallax effects
- Marquee sections
- Progress-line animation

### Use Framer Motion / Motion For

- Button hover states
- Card hover states
- Floating elements
- Page section reveal
- Layout animations
- Accordion animations
- Modal/dropdown transitions
- Mobile menu animation

### Use Lenis For

- Smooth scrolling
- Premium scroll feel
- ScrollTrigger synchronization

### Use Rive / Lottie For

- Verification badge animation
- Security icon animation
- Investor matching illustration
- Deal-flow animation
- Document security animation

### Use Three.js / React Three Fiber Only If Useful

Possible use cases:

- Investor/company network graph
- 3D globe
- Particle field
- Floating financial nodes
- Animated connection lines

Keep 3D optimized. Do not overuse heavy graphics.

---

## 8. Accessibility & Motion Safety

### Required

- Respect `prefers-reduced-motion`
- Disable heavy scroll animations when reduced motion is enabled
- Maintain keyboard navigation
- Use semantic HTML
- Use accessible buttons and links
- Maintain strong color contrast
- Avoid text inside images
- Avoid animation that blocks interaction
- Avoid horizontal overflow on mobile

### Reduced Motion Behavior

If user prefers reduced motion:

- Disable pinned scroll animations
- Disable complex parallax
- Disable particle-heavy effects
- Replace with simple fade/slide transitions
- Keep UI functional and readable

---

## 9. Homepage Sections

## 9.1 Header / Navbar

### Goal

Create a premium sticky navigation that feels clean, modern, and trustworthy.

### Navbar Items

- Home
- Explore Deals
- Find Investors
- Business for Sale
- How It Works
- Login
- Get Started

### Important Rule

Do not show:

- Admin routes
- CRM routes
- Dashboard routes
- Private/internal pages
- Development route names
- Page directory links

### Desktop Design

- White translucent glass background
- Blur effect on scroll
- Soft blue border bottom on scroll
- Logo on left
- Navigation links in center or right
- Login as text button
- Get Started as primary blue CTA
- Hover underline with blue/cyan gradient
- Active state with soft blue pill or underline

### Mobile Design

- Hamburger menu
- Slide-down or side-drawer menu
- Large tap targets
- CTA visible inside menu
- Smooth open/close animation

### Animations

- Navbar fades/slides from top on load
- Background blur increases on scroll
- Links animate on hover
- Mobile drawer uses scale/fade/slide animation

---

## 9.2 Hero Section

### Goal

Create a strong first impression that explains WikiCapital immediately.

### Content

**Headline:**

Connect Capital with High-Growth Opportunities

**Subtitle:**

WikiCapital helps founders, business owners, and investors discover, evaluate, and connect around verified investment opportunities.

### CTAs

- Primary: Explore Deals
- Secondary: Find Investors

### Visual Direction

Right side should include an animated financial network visual:

- Founder card
- Investor card
- Deal opportunity card
- Glowing blue/cyan connection lines
- Floating funding cards
- Animated dashboard preview
- Optional 3D globe/network
- Soft radial gradient glow
- Subtle particles/dot grid

### Hero Stats

Use real data if available. Otherwise use replaceable placeholders:

- 500+ Verified Investors
- 120+ Active Opportunities
- $50M+ Capital Network
- 30+ Business Categories

### Animation

- Heading reveals line-by-line
- Subtitle fades upward
- Buttons fade/slide in
- Stats count up
- Floating cards move subtly
- Connection lines draw in
- Background glow follows mouse
- Dashboard preview slightly tilts with cursor movement

### Mobile Behavior

- Stack text first, visual second
- Reduce floating objects
- Simplify particles
- Keep CTAs fully visible
- Avoid horizontal scroll

---

## 9.3 Trust Logo / Social Proof Strip

### Goal

Add credibility immediately after hero.

### Content

Text:

Trusted by founders, investors, advisors, and business owners.

Placeholder logo labels if real logos are unavailable:

- Private Investors
- Business Owners
- Capital Advisors
- Deal Makers
- Growth Partners

### Design

- White/soft blue card
- Small muted label
- Logo-style typography blocks
- Optional horizontal marquee
- Soft divider line

### Animation

- Strip fades in
- Logos move slowly in marquee
- Hover increases opacity

---

## 9.4 Choose Your Path Section

### Goal

Help users identify their journey quickly.

### Cards

#### Card 1: For Companies

Raise capital, showcase your business, and connect with verified investors.

CTA: Start Raising Capital

#### Card 2: For Investors

Discover curated startups, businesses, and acquisition opportunities.

CTA: Explore Opportunities

#### Card 3: For Business Buyers

Find acquisition-ready businesses and private market opportunities.

CTA: View Businesses for Sale

### Design

- Three premium white cards
- Soft border
- Blue/cyan gradient hover glow
- Icon at top
- Title and short copy
- CTA with animated arrow
- Subtle gradient blob on hover

### Animation

- Stagger reveal on scroll
- Hover tilt effect
- Glow follows cursor
- CTA arrow slides on hover
- Icon animates slightly

---

## 9.5 Featured Opportunities Section

### Goal

Show users what types of opportunities exist on the platform.

### Opportunity Types

- Startup Funding
- Business for Sale
- Real Estate
- Private Equity
- Franchise Opportunity
- M&A Opportunity
- Growth Capital
- Strategic Partnership

### Example Cards

- Series A Fintech Platform
- Profitable SaaS Business
- Boutique Hotel Acquisition
- Real Estate Development Fund
- Franchise Expansion Opportunity
- Healthcare Startup Funding
- Manufacturing Growth Capital
- Strategic Partnership Deal

### Card Fields

Each card should include:

- Category
- Deal title
- Location
- Funding amount / asking price
- Industry
- Verification badge
- Investor interest count
- Small trend/chart visual
- Status pill: Verified, Active, Trending, New

### Design

- White premium card
- Soft shadow
- Thin border
- Blue/navy amount text
- Green verified badge
- Small chart line
- Hover elevation

### Animation

- Horizontal marquee or scroll-driven carousel
- Cards slide in on scroll
- Amount counters animate
- Verified badge glows subtly
- Mini chart draws when visible
- Card expands slightly on hover

---

## 9.6 Market Categories Section

### Goal

Show the breadth of platform categories.

### Categories

- Startups
- SaaS
- Real Estate
- Hospitality
- Healthcare
- Manufacturing
- Retail
- Franchise
- M&A
- Private Equity
- Strategic Partnerships
- Growth Capital

### Design

- Bento grid layout
- Mix of large and small cards
- Icon per category
- Soft blue hover state
- Count/label on each card
- White card base with subtle gradient

### Animation

- Staggered card reveal
- Hover scale
- Soft glow
- Icons float/rotate slightly
- Background gradient shifts subtly

---

## 9.7 How WikiCapital Works Section

### Goal

Explain the platform process through scroll-based storytelling.

### Steps

1. Create your profile
2. Publish or discover opportunities
3. Match with verified investors or companies
4. Connect securely
5. Move deals forward with confidence

### Design

- Left side pinned step content
- Right side dashboard/phone mockup
- Active step indicator
- Vertical blue progress line
- Mockup changes per step

### Animation

- GSAP pinned section
- Active step changes on scroll
- Progress line fills
- Text transitions between steps
- Dashboard cards transform per step
- Step icons animate as active

### Mobile Behavior

- Do not use complex pinned section on small screens
- Convert to stacked step cards
- Keep light fade/slide animations

---

## 9.8 Animated Dashboard Preview Section

### Goal

Show a polished marketing preview of the product experience.

### Dashboard Elements

- Deal Pipeline
- Investor Matches
- Funding Requests
- Analytics
- Messages
- Verified Opportunities
- Activity Feed
- Chart cards
- Deal status cards
- Document room card

### Design

- Light dashboard UI
- White cards
- Blue accent lines
- Soft cyan highlights
- Modern data visualization
- Rounded dashboard shell
- Subtle shadows

### Animation

- Dashboard cards animate in sequence
- Chart lines draw
- Progress bars fill
- Notification cards pop in
- Activity feed updates
- Pipeline status changes subtly

### Important

This is only a marketing preview. Do not expose actual admin/CRM screens or private routes.

---

## 9.9 Investor Matching / Network Section

### Goal

Explain how companies and investors connect.

### Content

**Headline:**

Smarter Connections Between Capital and Opportunity

**Description:**

WikiCapital helps businesses and investors connect through structured profiles, curated opportunities, and secure communication.

### Visual

- Company cards on left
- Investor cards on right
- Matching engine node in center
- Animated lines between matching profiles
- Match score badges
- Industry/funding tags

### Animation

- Lines animate between cards
- Match score counts up
- Cards pulse when matched
- Tags float gently
- Center matching node glows/rotates subtly

---

## 9.10 Trust / Security Section

### Goal

Communicate credibility and safety.

### Trust Features

- Verified Businesses
- Investor Matching
- Secure Deal Rooms
- Private Communication
- Document Sharing
- Admin Reviewed Listings
- Protected Profiles
- Transparent Deal Flow

### Design

- Trust grid with cards
- Shield/lock/document icons
- Soft blue security lines
- Verified green badges
- White cards with subtle shadows

### Animation

- Icons animate on hover
- Security lines pulse
- Cards fade in on scroll
- Badge shimmer effect
- Lock icon subtle movement

---

## 9.11 Analytics / Insights Section

### Goal

Show that users can track and understand opportunities.

### Content

- Track deal progress
- View investor interest
- Monitor funding requests
- Understand opportunity performance
- Manage communication

### Visual

- KPI cards
- Mini dashboard
- Progress rings
- Chart cards
- Activity timeline

### Animation

- KPI numbers count up
- Line chart draws
- Progress rings fill
- Timeline items animate one by one
- Cards reveal in sequence

---

## 9.12 Testimonials / Social Proof Section

### Goal

Build trust with user feedback style content.

### Testimonial Types

- Founder
- Investor
- Business seller
- Advisor

### Example Copy

“WikiCapital gave us a structured way to present our opportunity and connect with relevant investors.”

“Instead of searching across disconnected channels, we could review opportunities in one focused platform.”

### Design

- White testimonial cards
- Blue quote icon
- Avatar placeholder
- Name/role label
- Soft shadow
- Optional auto-scrolling row

### Animation

- Cards slide in
- Auto-scrolling row
- Pause on hover
- Soft glow background

---

## 9.13 FAQ Section

### Goal

Answer common questions and reduce conversion friction.

### Suggested FAQs

1. What is WikiCapital?
2. Who can use WikiCapital?
3. Is WikiCapital for investors or companies?
4. Can businesses list opportunities?
5. Are opportunities verified?
6. How do investors connect with companies?
7. Is communication secure?
8. How do I get started?

### Design

- Accordion layout
- White cards
- Soft border
- Smooth expand/collapse
- Clear readable text

### Animation

- Accordion opens smoothly
- Icon rotates
- Section fades in on scroll

---

## 9.14 Final CTA Section

### Goal

End with a strong conversion push.

### Content

**Headline:**

Ready to Discover Your Next Opportunity?

**Subtitle:**

Join WikiCapital and connect with the right capital, companies, and investors.

### CTAs

- Get Started
- Explore Deals

### Visual

- Large glowing CTA card
- Blue/cyan animated gradient border
- Background particles
- Floating mini cards
- Soft radial spotlight

### Animation

- CTA card fades up
- Border gradient moves
- Floating cards move slowly
- Buttons glow on hover
- Final stats pulse subtly

---

## 9.15 Footer

### Goal

Provide complete professional footer navigation.

### Footer Columns

#### Company

- About
- Contact
- Careers

#### Platform

- Explore Deals
- Find Investors
- Business for Sale
- Pricing

#### Resources

- Blog
- Help Center
- FAQs

#### Legal

- Privacy Policy
- Terms of Service
- Disclaimer

### Additional Elements

- Logo
- Short brand description
- Social icons
- Copyright
- Newsletter/email capture if appropriate

### Design

- Light footer or deep navy contrast footer
- Clean columns
- Muted text
- Blue hover links
- Subtle top border

---

## 10. Component Architecture

### Suggested Structure

```txt
src/
  app/
    page.tsx
    layout.tsx

  components/
    layout/
      Navbar.tsx
      Footer.tsx

    home/
      HeroSection.tsx
      AnimatedNetworkVisual.tsx
      TrustLogoStrip.tsx
      ChoosePathSection.tsx
      FeaturedOpportunities.tsx
      MarketCategoriesSection.tsx
      HowItWorksSection.tsx
      DashboardPreview.tsx
      InvestorMatchingSection.tsx
      TrustSection.tsx
      AnalyticsInsightsSection.tsx
      TestimonialsSection.tsx
      FAQSection.tsx
      FinalCTA.tsx

    ui/
      Button.tsx
      GlassCard.tsx
      SectionHeading.tsx
      AnimatedCounter.tsx
      MagneticButton.tsx
      GradientBorderCard.tsx
      AccordionItem.tsx
      FloatingCard.tsx

  hooks/
    useLenis.ts
    usePrefersReducedMotion.ts

  lib/
    animations.ts
    constants.ts

  styles/
    globals.css
```

### Reusable Components

- Navbar
- Footer
- HeroSection
- AnimatedNetworkVisual
- TrustLogoStrip
- ChoosePathSection
- PathCard
- FeaturedOpportunities
- OpportunityCard
- MarketCategoriesSection
- HowItWorksSection
- DashboardPreview
- InvestorMatchingSection
- TrustSection
- AnalyticsInsightsSection
- TestimonialsSection
- FAQSection
- FinalCTA
- GlassCard
- SectionHeading
- AnimatedCounter
- MagneticButton
- GradientBorderCard
- AccordionItem
- FloatingCard

---

## 11. Tailwind Guidelines

### Extend Theme

Add theme tokens for:

- Light backgrounds
- Blue primary
- Cyan accent
- Gold accent
- Text colors
- Border colors
- Shadows
- Radius
- Section spacing

### Utility Class Ideas

Create reusable classes for:

```css
.premium-container
.section-spacing
.white-premium-card
.light-glass-card
.blue-cyan-glow
.gradient-border
.soft-card-shadow
.muted-text
.animated-grid-bg
```

### Styling Rules

- Avoid repeated hardcoded colors
- Use CSS variables or Tailwind theme tokens
- Keep spacing consistent
- Use responsive classes carefully
- Avoid clutter on mobile
- Use `transform` and `opacity` for animations when possible

---

## 12. Performance Requirements

### Required

- Optimize images and graphics
- Avoid too many Three.js objects
- Use CSS transforms instead of layout-heavy animation
- Use `will-change` carefully
- Pause expensive animations when offscreen
- Lazy-load heavy visual sections
- Dynamically import Three.js/Rive sections if used
- Keep Lighthouse score strong
- Avoid layout shift
- Avoid blocking first paint with animation libraries

### Animation Performance

- Initialize GSAP only on client
- Clean up ScrollTrigger instances on unmount
- Sync Lenis and ScrollTrigger correctly
- Avoid animating width/height/top/left when possible
- Prefer `transform` and `opacity`

---

## 13. Responsive Design Rules

### Desktop

- Rich animated layout
- Large hero
- Floating visuals
- Pinned storytelling
- Bento grids
- Dashboard preview
- Animated matching network

### Tablet

- Reduce layout complexity
- Keep key visuals
- Avoid overcrowding
- Keep animations smooth

### Mobile

- Stack sections vertically
- Simplify animations
- Avoid heavy 3D
- Use fewer floating elements
- Keep CTAs visible
- Use animated mobile drawer
- Avoid horizontal overflow
- Make opportunity cards swipeable or stacked
- Make FAQ easy to tap
- Keep text readable

---

## 14. Public Route / Navigation Rules

The public homepage must never expose internal or protected pages.

### Do Not Show

- Admin Dashboard
- Admin Deals
- Admin Members
- Admin Payments
- CRM Dashboard
- CRM Deals
- CRM Analytics
- Manage Widgets
- Internal route names
- Developer page directory

### Public Navigation Should Include

- Home
- Explore Deals
- Find Investors
- Business for Sale
- How It Works
- Login
- Get Started

---

## 15. Copywriting Tone

### Voice

- Professional
- Clear
- Confident
- Investor-friendly
- Trust-building
- Modern
- Direct

### Avoid

- Overly casual text
- Crypto-style hype
- Unrealistic claims
- Too much jargon
- Long paragraphs
- Weak CTA labels

### Good CTA Examples

- Explore Deals
- Find Investors
- Get Started
- Start Raising Capital
- View Businesses for Sale
- Discover Opportunities
- Create Your Profile

---

## 16. Final Quality Checklist

Before delivery, confirm:

- Homepage is fully redesigned, not based on the old page directory
- All public navigation is clean
- Admin/CRM/private routes are not exposed
- Hero section has strong visual impact
- CTAs are clear and visible
- All major sections are included
- Animations are smooth and purposeful
- Design works on desktop, tablet, and mobile
- Reduced motion is supported
- Colors are consistent
- Typography is premium and readable
- Cards and dashboard previews feel polished
- No horizontal overflow on mobile
- Performance is optimized
- Code is component-based and production-ready

---

## 17. Expected Final Result

The final WikiCapital homepage should feel like a premium light fintech investment marketplace.

It should immediately communicate:

- What WikiCapital does
- Who it is for
- Why users should trust it
- How companies and investors connect
- What opportunities exist
- How users can get started

The UI should be clean, animated, professional, spacious, investor-ready, and custom-designed.
