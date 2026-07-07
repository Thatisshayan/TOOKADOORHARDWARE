import { Link } from 'wouter'
import { Lock, KeyRound, Fingerprint, DoorOpen, Wrench, ShieldCheck, ArrowRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import { img } from '../utils'

const categories = [
  {
    icon: Lock,
    title: 'Entry Locks',
    description: 'Complete entry lock sets in a range of finishes — from classic to contemporary.',
    href: '/products/entry-locks',
    image: img('images/entry-locks.jpg'),
    featured: true,
  },
  {
    icon: DoorOpen,
    title: 'Levers',
    description: 'Ergonomic lever handles for interior and exterior doors, ADA-compliant options.',
    href: '/products/levers',
    image: img('images/levers.jpg'),
    featured: false,
  },
  {
    icon: ShieldCheck,
    title: 'Deadbolts',
    description: 'Heavy-duty deadbolts for maximum security. Single and double cylinder.',
    href: '/products/deadbolts',
    image: img('images/deadbolts.jpg'),
    featured: false,
  },
  {
    icon: Fingerprint,
    title: 'Electronic Locks',
    description: 'Smart locks with keyless entry, keypad, and biometric options.',
    href: '/products/electronic-locks',
    image: img('images/electronic-locks.jpg'),
    featured: true,
  },
  {
    icon: Wrench,
    title: 'Hinges',
    description: 'Ball bearing, concealed, and specialty hinges for every door type.',
    href: '/products/hinges',
    image: img('images/hinges.jpg'),
    featured: false,
  },
  {
    icon: KeyRound,
    title: 'Door Stoppers & Plates',
    description: 'Door stoppers and European style decorative backplates.',
    href: '/products/door-stoppers',
    image: img('images/door-stoppers.jpg'),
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
                  <div className={`bracket-card h-full transition-all duration-200 group-hover:-translate-y-0.5 overflow-hidden ${
                    cat.featured ? 'border-l-2 border-l-accent' : ''
                  }`}>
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
