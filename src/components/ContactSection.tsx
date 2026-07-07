import { useState } from 'react'
import { Send, Phone, Mail, MapPin, Clock } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="brass-eyebrow mb-4 inline-block">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                Get In Touch
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to Start{' '}
              <span className="text-accent">Your Project?</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Call us or send a message. We will get back to you within one business day.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <ScrollReveal>
            <div className="bracket-card">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-12 h-12 bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2">Message Sent</h3>
                  <p className="text-muted text-sm">We will get back to you within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="input-dark"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="input-dark"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="input-dark"
                      placeholder="(416) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="input-dark resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <div className="bracket-card">
                <h3 className="font-display font-bold text-lg mb-4">Visit Our Store</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-sm text-muted">
                    <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                    126 Willowdale Ave. Rear Unit<br />
                    North York, ON M2N 4Y2
                  </div>
                  <div className="flex items-start gap-3 text-sm text-muted">
                    <Clock className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                    Mon – Fri: 9:30am – 4:30pm<br />
                    Sat – Sun: Closed
                  </div>
                </div>
              </div>

              <div className="bracket-card">
                <h3 className="font-display font-bold text-lg mb-4">Call Us Directly</h3>
                <div className="space-y-2">
                  <a href="tel:+14167921321" className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors">
                    <Phone className="w-4 h-4 text-accent" />
                    (416) 792-1321
                  </a>
                  <a href="tel:+14168762648" className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors">
                    <Phone className="w-4 h-4 text-accent" />
                    Cell: (416) 876-2648
                  </a>
                  <a href="mailto:tookadoorhardware@gmail.com" className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors">
                    <Mail className="w-4 h-4 text-accent" />
                    tookadoorhardware@gmail.com
                  </a>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=126+Willowdale+Ave+Rear+Unit+North+York+ON+M2N+4Y2"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center"
              >
                <MapPin className="w-4 h-4" />
                Get Directions on Google Maps
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
