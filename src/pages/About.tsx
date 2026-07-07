import { Award, Users, Building2, Clock, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import AnimatedCounter from '../components/AnimatedCounter'
import { Link } from 'wouter'
import { img } from '../utils'

const stats = [
  { icon: Clock, target: 15, suffix: '+', label: 'Years Experience' },
  { icon: Building2, target: 500, suffix: '+', label: 'Projects Served' },
  { icon: Users, target: 200, suffix: '+', label: 'Builders Trust Us' },
  { icon: Award, target: 9, suffix: '', label: 'Premium Brands' },
]

export default function About() {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      <div className="section-container">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-3xl mb-16">
            <div className="brass-eyebrow mb-4">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                About Tooka
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              Built by a Builder.{' '}
              <span className="text-accent">Trusted by Builders.</span>
            </h1>
            <p className="text-lg text-muted leading-relaxed">
              Tooka Door Hardware is a business like no other. We provide door knobs, levers,
              handlesets, deadbolts, exterior locks, electronic locks, door stoppers, and
              hinges from only the top manufacturers in the industry.
            </p>
          </div>
        </ScrollReveal>

        {/* Hero image */}
        <ScrollReveal>
          <div className="relative mb-16 overflow-hidden">
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-accent z-10" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-accent z-10" />
            <img
              src={img('images/about-store.jpg')}
              alt="Tooka Door Hardware showroom — premium door hardware display"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
          </div>
        </ScrollReveal>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <ScrollReveal>
            <div className="bracket-card h-full">
              <h2 className="font-display font-bold text-2xl mb-4">Who is Taba?</h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Taba is the owner of Tooka Door Hardware. He is also a former expert finish
                  carpenter and lock installer.
                </p>
                <p>
                  As a teenager, Taba worked with his dad for the family business, handcrafting
                  and installing custom doors and windows for residential applications.
                </p>
                <p>
                  After moving to Canada, Taba began working as a finish carpenter and lock
                  installer. With all this experience, he knows exactly what hardware your
                  project needs.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="bracket-card h-full border-l-2 border-l-accent">
              <h2 className="font-display font-bold text-2xl mb-4">What Makes Us Different?</h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  As a builder, have you ever had to waste time getting the correct door hardware?
                  At Tooka, <span className="text-accent font-medium">we offer job site visitation</span> to give
                  you an accurate list of the type and number of door hardware required.
                </p>
                <p>
                  All you need to do is choose which styles suit your needs. No guesswork,
                  no wasted trips to the store, no returns.
                </p>
                <p>
                  We carry only the best manufacturers in the industry: Emtek, Dorex, Yale,
                  Weiser, Schlage, Schaub, Sure-Loc, and Baldwin.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <ScrollReveal>
          <div className="bg-surface p-12 mb-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <AnimatedCounter
                  key={stat.label}
                  target={stat.target}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal>
          <div className="text-center bracket-card max-w-2xl mx-auto">
            <h3 className="font-display font-bold text-2xl mb-4">
              Ready to Work With Us?
            </h3>
            <p className="text-muted mb-6">
              Book a free job site visit and let Taba take care of your door hardware.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+14168762648" className="btn-primary">
                Call Taba: (416) 876-2648
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/contact" className="btn-secondary">
                Send a Message
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
