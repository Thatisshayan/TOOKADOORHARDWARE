import { Link } from 'wouter'
import { Lock, KeyRound, Fingerprint, DoorOpen, Wrench, ShieldCheck, ArrowRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const categories = [
  {
    icon: Lock,
    title: 'Entry Locks',
    description: 'Complete entry lock sets in a range of finishes — from classic to contemporary.',
    href: '/products/entry-locks',
    featured: true,
  },
  {
    icon: DoorOpen,
    title: 'Levers',
    description: 'Ergonomic lever handles for interior and exterior doors, ADA-compliant options.',
    href: '/products/levers',
    featured: false,
  },
  {
    icon: ShieldCheck,
    title: 'Deadbolts',
    description: 'Heavy-duty deadbolts for maximum security. Single and double cylinder.',
    href: '/products/deadbolts',
    featured: false,
  },
  {
    icon: Fingerprint,
    title: 'Electronic Locks',
    description: 'Smart locks with keyless entry, keypad, and biometric options.',
    href: '/products/electronic-locks',
    featured: true,
  },
  {
    icon: Wrench,
    title: 'Hinges',
    description: 'Ball bearing, concealed, and specialty hinges for every door type.',
    href: '/products/hinges',
    featured: false,
  },
  {
    icon: KeyRound,
    title: 'Door Stoppers & Plates',
    description: 'Door stoppers and European style decorative backplates.',
    href: '/products/door-stoppers',
    featured: false,
  },
]

export default function ProductShowcase() {
  return (
    <section className="py-24 md:py-32">
      <div className="section-container">
        <ScrollReveal>
          <div className="mb-12">
            <div className="brass-eyebrow mb-4">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                Our Products
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Top Brands.{' '}
              <span className="text-accent">One Expert Source.</span>
            </h2>
            <p className="text-muted max-w-lg">
              We carry only the best manufacturers in the industry — Emtek, Yale, Schlage,
              Baldwin, Weiser, and more. All in one place.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <ScrollReveal key={cat.href} delay={i * 0.08}>
                <Link href={cat.href} className="block group">
                  <div className={`bracket-card h-full transition-all duration-200 group-hover:-translate-y-0.5 ${
                    cat.featured ? 'border-l-2 border-l-accent' : ''
                  }`}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-accent/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-lg mb-1 flex items-center gap-2">
                          {cat.title}
                          <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="mt-12 text-center">
            <Link href="/products" className="btn-secondary">
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
