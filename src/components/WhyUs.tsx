import ScrollReveal from './ScrollReveal'
import AnimatedCounter from './AnimatedCounter'
import { Users, Building2, Clock, Award } from 'lucide-react'

const stats = [
  { icon: Clock, target: 15, suffix: '+', label: 'Years of Experience' },
  { icon: Building2, target: 500, suffix: '+', label: 'Projects Completed' },
  { icon: Users, target: 200, suffix: '+', label: 'Builders Served' },
  { icon: Award, target: 9, suffix: '', label: 'Premium Brands' },
]

export default function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="brass-eyebrow mb-4 inline-block">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                Why Tooka
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Built by a Builder.{' '}
              <span className="text-accent">For Builders.</span>
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Taba is a former finish carpenter and lock installer. He worked with his father
              handcrafting custom doors and windows as a teenager. That hands-on experience
              means he knows exactly what hardware your project needs.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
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
    </section>
  )
}
