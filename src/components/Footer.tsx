import { Link } from 'wouter'
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react'

const productLinks = [
  { href: '/products/entry-locks', label: 'Entry Locks' },
  { href: '/products/levers', label: 'Levers' },
  { href: '/products/deadbolts', label: 'Deadbolts' },
  { href: '/products/electronic-locks', label: 'Electronic Locks' },
  { href: '/products/hinges', label: 'Hinges' },
  { href: '/products/door-stoppers', label: 'Door Stoppers' },
  { href: '/products/european-plates', label: 'European Style Plates' },
]

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent flex items-center justify-center">
                <span className="text-bg font-display font-bold text-lg">T</span>
              </div>
              <span className="font-display font-bold text-lg tracking-tight">TOOKA</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Expert door hardware for builders and homeowners across the Greater Toronto Area. We come to you.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-accent mb-4">
              Products
            </h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-accent transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-accent mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+14167921321" className="flex items-start gap-2 text-sm text-muted hover:text-accent transition-colors">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  (416) 792-1321
                </a>
              </li>
              <li>
                <a href="tel:+14168762648" className="flex items-start gap-2 text-sm text-muted hover:text-accent transition-colors">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  Cell: (416) 876-2648
                </a>
              </li>
              <li>
                <a href="mailto:tookadoorhardware@gmail.com" className="flex items-start gap-2 text-sm text-muted hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                  tookadoorhardware@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                126 Willowdale Ave. Rear Unit<br />
                North York, ON M2N 4Y2
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-accent mb-4">
              Hours
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  <p>Mon – Fri: 9:30am – 4:30pm</p>
                  <p>Sat – Sun: Closed</p>
                </div>
              </li>
            </ul>
            <div className="mt-6">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=126+Willowdale+Ave+Rear+Unit+North+York+ON+M2N+4Y2"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-2 px-4"
              >
                <MapPin className="w-3.5 h-3.5" />
                Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Tooka Door Hardware. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Job site visits available by appointment — call Taba at{' '}
            <a href="tel:+14168762648" className="text-accent hover:underline">416-876-2648</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
