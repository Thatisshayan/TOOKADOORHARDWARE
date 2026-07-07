import { useParams, Link } from 'wouter'
import { ArrowRight, Lock, KeyRound, Fingerprint, DoorOpen, Wrench, ShieldCheck } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { img } from '../utils'

const categoryData: Record<string, { title: string; description: string; icon: typeof Lock; image: string; products: string[] }> = {
  'entry-locks': {
    title: 'Entry Locks',
    description: 'Complete entry lock sets combining a deadbolt and handleset for maximum security and style at your front door.',
    icon: Lock,
    image: img('images/entry-locks.jpg'),
    products: ['Adelaide', 'Almeria', 'Castiie', 'Cody', 'Grandola', 'Greeley Tubular', 'Marbella', 'Orion Tubular', 'Oviedo', 'Saragoza', 'Tarragona', 'Wilmington Tubular'],
  },
  levers: {
    title: 'Levers',
    description: 'Ergonomic lever handles for interior and exterior doors. ADA-compliant options available.',
    icon: DoorOpen,
    image: img('images/levers.jpg'),
    products: ['Interior Levers', 'Exterior Levers', 'Privacy Levers', 'Passage Levers', 'Dummy Levers'],
  },
  deadbolts: {
    title: 'Deadbolts',
    description: 'Heavy-duty deadbolts for maximum security. Single and double cylinder options.',
    icon: ShieldCheck,
    image: img('images/deadbolts.jpg'),
    products: ['Single Cylinder Deadbolts', 'Double Cylinder Deadbolts', 'Keyed Deadbolts', 'Smart Deadbolts'],
  },
  'electronic-locks': {
    title: 'Electronic Locks',
    description: 'Smart locks with keyless entry, keypad codes, and biometric fingerprint access.',
    icon: Fingerprint,
    image: img('images/electronic-locks.jpg'),
    products: ['Keypad Locks', 'Fingerprint Locks', 'Bluetooth Smart Locks', 'WiFi-Connected Locks'],
  },
  hinges: {
    title: 'Hinges',
    description: 'Ball bearing, concealed, and specialty hinges for every door type and weight.',
    icon: Wrench,
    image: img('images/hinges.jpg'),
    products: ['4" x 4" Ball Bearing', '3.5" x 3.5" Standard', 'Concealed Hinges', 'Spring Hinges', 'Pivot Hinges'],
  },
  'door-stoppers': {
    title: 'Door Stoppers',
    description: 'Wall-mounted and floor-mounted door stoppers to protect your walls and doors.',
    icon: KeyRound,
    image: img('images/door-stoppers.jpg'),
    products: ['Wall-Mounted Stoppers', 'Floor-Mounted Stoppers', 'Magnetic Stoppers', 'Spring-Loaded Stoppers'],
  },
  'european-plates': {
    title: 'European Style Plates',
    description: 'Decorative backplates and rosettes to give your doors a refined, European-inspired look.',
    icon: KeyRound,
    image: img('images/european-plates.jpg'),
    products: ['Round Rosettes', 'Square Plates', 'Decorative Backplates', 'Extended Plates'],
  },
}

const allCategories = Object.entries(categoryData).map(([slug, data]) => ({
  slug,
  ...data,
}))

export default function Products() {
  const params = useParams<{ category: string }>()
  const activeCategory = params.category ? categoryData[params.category] : null

  return (
    <div className="pt-24 md:pt-32 pb-24">
      <div className="section-container">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <div className="brass-eyebrow mb-4">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                Products
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              {activeCategory ? activeCategory.title : 'Our Full Collection'}
            </h1>
            <p className="text-muted max-w-lg">
              {activeCategory
                ? activeCategory.description
                : 'Premium door hardware from the top manufacturers in the industry. Browse by category below.'}
            </p>
          </div>
        </ScrollReveal>

        {/* Category nav */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-12">
            <Link
              href="/products"
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                !params.category
                  ? 'bg-accent text-bg'
                  : 'bg-surface text-muted hover:text-accent border border-border'
              }`}
            >
              All Categories
            </Link>
            {allCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  params.category === cat.slug
                    ? 'bg-accent text-bg'
                    : 'bg-surface text-muted hover:text-accent border border-border'
                }`}
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {activeCategory ? (
          /* Product grid for selected category */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCategory.products.map((product, i) => (
              <ScrollReveal key={product} delay={i * 0.05}>
                <div className="bracket-card group cursor-pointer overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden mb-4 -mx-6 -mt-6">
                    <img
                      src={activeCategory.image}
                      alt={`${product} — ${activeCategory.title} at Tooka Door Hardware`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-display font-bold">{product}</h3>
                  <p className="text-xs text-muted mt-1">Contact for pricing</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          /* Category overview grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allCategories.map((cat, i) => {
              const Icon = cat.icon
              return (
                <ScrollReveal key={cat.slug} delay={i * 0.08}>
                  <Link href={`/products/${cat.slug}`} className="block group">
                    <div className="bracket-card h-full transition-all duration-200 group-hover:-translate-y-0.5 overflow-hidden">
                      <div className="aspect-[16/9] overflow-hidden mb-4 -mx-6 -mt-6 relative">
                        <img
                          src={cat.image}
                          alt={`${cat.title} — Tooka Door Hardware`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-accent/10 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-lg flex items-center gap-2">
                            {cat.title}
                            <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-muted leading-relaxed mt-3 mb-4">
                        {cat.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {cat.products.slice(0, 4).map((p) => (
                          <span key={p} className="text-xs text-muted bg-bg px-2 py-1">
                            {p}
                          </span>
                        ))}
                        {cat.products.length > 4 && (
                          <span className="text-xs text-accent px-2 py-1">
                            +{cat.products.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              )
            })}
          </div>
        )}

        {/* CTA */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 text-center bracket-card">
            <h3 className="font-display font-bold text-xl mb-2">
              Not Sure What You Need?
            </h3>
            <p className="text-muted text-sm mb-6 max-w-md mx-auto">
              Call Taba for a free consultation. He will visit your site and provide
              an accurate list of everything your project requires.
            </p>
            <a href="tel:+14168762648" className="btn-primary">
              Call Taba at (416) 876-2648
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
