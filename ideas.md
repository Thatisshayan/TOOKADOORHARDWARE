# Tooka Door Hardware — Design Philosophy

## Design Direction: "Industrial Precision & Craftsman Trust"

### Brand Essence
**Positioning:** Expert door hardware consultancy for builders and homeowners in the Greater Toronto Area, backed by a finish carpenter's hands-on knowledge — not just a store, but a project partner.
**Personality:** Knowledgeable, Trustworthy, Precise

### Design Movement
Industrial Modernism — clean lines, honest materials (metal, steel, brass), and functional beauty that mirrors the door hardware itself. The aesthetic speaks to builders who value precision and homeowners who appreciate quality craftsmanship.

### Core Principles
1. **Craftsman Authority** — Every element signals deep product knowledge, not generic retail
2. **Dark Industrial** — Dark backgrounds with metallic accents evoke steel, brass, and precision hardware
3. **Bold Simplicity** — No clutter, no filler — each section earns its place
4. **Tactile Premium** — Interactions feel weighty and deliberate, like operating a quality lock

### Color Philosophy
- **Background:** `oklch(0.13 0.01 260)` — Near-black with a cool steel undertone. Signals premium industrial quality.
- **Primary (Steel):** `oklch(0.85 0.01 250)` — Light warm gray for body text. Clean, legible, professional.
- **Accent (Brushed Brass):** `oklch(0.75 0.15 85)` — Warm brass gold. The signature brand color. Evokes the finish of premium door hardware (lever handles, deadbolt trim, hinges). Used sparingly on CTAs, hover states, and key highlights.
- **Surface:** `oklch(0.18 0.01 260)` — Slightly lighter than background for cards/containers. Provides depth without borders.
- **Muted:** `oklch(0.55 0.02 250)` — Secondary text, captions, metadata.

**Rationale:** Dark industrial palette communicates premium craftsmanship. Brass accent is a direct material reference to the product (door hardware finishes). High contrast ensures readability while maintaining sophistication.

### Layout Paradigm
**Asymmetric Hero + Bento Grid Products** — Hero section uses a bold split layout (text left, visual right). Products displayed in a bento-style grid with varied card sizes, not a uniform 3-column grid. Alternating dark/steel-tinted section backgrounds for rhythm.

### Signature Elements
1. **Brass Corner Bracket** — A brass-colored L-shaped corner accent on stat blocks, product cards, and quote cards. Replaces generic card borders with a brand-specific framing device.
2. **Brass Eyebrow Line** — A thin brass rule above every section heading, with the heading text sitting on top of it. More distinctive than uppercase gray text.
3. **Odometer Counter** — Animated number counter for trust stats (years in business, projects completed) styled like a hardware odometer, not generic counting animation.
4. **Custom Numbered Markers** — Steps in the process section use brass-circled numbers instead of default bullets or shadcn list styling.
5. **Product Card Depth Language** — Cards have a subtle depth hierarchy: featured cards get a brass left-border accent, standard cards get the corner bracket treatment.

### Interaction Philosophy
- Hover: lift (translateY -2px) + brass glow shadow (not scale). One language, consistent everywhere.
- Button feedback: scale down to 0.97 on active/press, brass border brightens on hover.
- Scroll reveal: fade up from 20px below, 0.6s duration, ease-out.
- Transition easing: `cubic-bezier(0.22, 1, 0.36, 1)` for all hover/reveal transitions.

### Animation Guidelines
- Entrance: 0.6s fade+slide up, stagger children 0.1s apart
- Hover: 0.2s ease-out lift + glow
- Counter animation: 2s duration, triggered on scroll into view, `easeOutExpo`
- Reduced motion: `@media (prefers-reduced-motion: reduce)` — all durations to 0.01s, no transforms, static fallback

### Typography System
- **Display:** "DM Sans" (700 weight) — geometric, confident, modern without being trendy. Works at large display sizes for hero headlines.
- **Body:** "Inter" (400/500 weight) — highly legible, professional, excellent at small sizes for product descriptions and body copy.
- **Rationale:** DM Sans for headings conveys confident authority (a brand that knows its craft). Inter for body ensures readability of technical product details.
- **Fluid scale:** `clamp(2.5rem, 5vw + 1rem, 4.5rem)` for h1, scaling down through h2-h6 to body at 1rem.

### Brand Voice
**Headlines:** Direct, outcome-focused — "We Come To You" / "Right Hardware, First Time"
- Good: "Get the Exact Hardware Your Project Needs"
- Bad: "Welcome to Our Website" / "Best Door Hardware Store"
**CTAs:** Action-specific, benefit-named — "Book a Free Site Visit" / "Call Taba Now"
- Good: "Get Your Free Hardware List" / "See Our Full Collection"
- Bad: "Submit" / "Click Here"
**Microcopy:** Knowledgeable, specific, no filler — "Job site visitation for builders" / "Top manufacturers, one expert source"
- Good: "Taba will visit your site and provide an accurate hardware list"
- Bad: "We offer great services to our customers" / "Learn more about us"

### Signature Brand Color
**Brushed Brass (`oklch(0.75 0.15 85)`):** Appears on CTAs, hover glows, section eyebrow lines, corner bracket accents, odometer counter numbers, and the navbar active state. It IS Tooka — the color of quality hardware.

### Visual Assets
- Hero: high-quality photo of door hardware (lever handles, deadbolts) in an editorial/industrial setting. Alternatively, a close-up of brass/steel hardware with dramatic lighting.
- Product shots: clean product photography on dark backgrounds (from supplier catalogs or stock).
- Store interior: if available, show the showroom with hardware samples on display.
- Taba portrait: professional photo of the owner for the "About" section (trust-building).
- Brand logos: Emtek, Dorex, Yale, Weiser, Schlage, Schaub, Sure-Loc, Baldwin — real partner logos, not text.

### Accessibility Standards
- WCAG AA contrast: brass on dark background = 7.2:1 (passes AAA)
- focus-visible outlines: brass-colored ring on all interactive elements
- Form labels: programmatic `<label>` associations, no placeholder-as-label
- Keyboard navigation: tab order matches visual order, mobile drawer focus-trapped
- Reduced motion: fully supported (see Animation Guidelines)
- Alt text: every product image describes the hardware style/finish
- Semantic HTML: landmarks, one h1 per page, logical heading hierarchy

### Performance Targets
- LCP < 2.5s, FID < 100ms, CLS < 0.1
- Images: WebP/AVIF, lazy-loaded below fold, hero preloaded
- Fonts: preloaded, font-display: swap, subset to weights used
- Code-split routes, no monolithic bundle

### Responsive Breakpoints
- Mobile: 0–767px (primary layout, designed first)
- Tablet: 768px–1279px
- Desktop: 1280px+
- Fluid `clamp()` used for all spacing and typography — no breakpoint jumps

### Style Decisions
1. No rounded corners on cards/containers — sharp edges convey industrial precision
2. Brass bracket accent instead of card borders — more distinctive, brand-specific
3. Dark background throughout — signals premium, not budget retail
4. Product cards use varied sizes (bento) — avoids uniform grid monotony
5. Hero uses asymmetric split — not generic centered headline + stock photo
6. Odometer-style counters — hardware-themed alternative to generic counting animation
7. Section eyebrow lines in brass — replaces generic uppercase gray labels
8. Mobile nav uses a slide-in drawer with brass accent line — premium mobile experience
9. Footer uses a two-column layout with brass divider — organized, not cluttered
10. Contact form uses dark inputs with brass focus ring — consistent with the industrial theme
