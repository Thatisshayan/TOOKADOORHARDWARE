import ScrollReveal from './ScrollReveal'
import { Phone, ClipboardCheck, Package, CheckCircle } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Phone,
    title: 'Call or Book Online',
    description: 'Tell us about your project. We will schedule a convenient time to visit your job site.',
  },
  {
    number: '02',
    icon: ClipboardCheck,
    title: 'Site Visit & Measurement',
    description: 'Taba comes to you, measures every door, and assesses your specific hardware needs.',
  },
  {
    number: '03',
    icon: Package,
    title: 'Accurate Hardware List',
    description: 'You receive a detailed list of exactly what type and quantity of hardware your project requires.',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Choose Your Style',
    description: 'Pick the styles and finishes that suit your project. We supply from top manufacturers.',
  },
]

export default function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="brass-eyebrow mb-4 inline-block">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                How It Works
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              From First Call{' '}
              <span className="text-accent">to Final Install.</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              No guesswork, no returns, no wasted trips to the store. We make door hardware simple.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <ScrollReveal key={step.number} delay={i * 0.1}>
                <div className="bracket-card h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display font-bold text-3xl text-accent/30">
                      {step.number}
                    </span>
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
