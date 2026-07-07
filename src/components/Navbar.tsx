import { useState, useEffect } from 'react'
import { Link, useLocation } from 'wouter'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/brands', label: 'Brands' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

const productCategories = [
  { href: '/products/entry-locks', label: 'Entry Locks' },
  { href: '/products/levers', label: 'Levers' },
  { href: '/products/deadbolts', label: 'Deadbolts' },
  { href: '/products/electronic-locks', label: 'Electronic Locks' },
  { href: '/products/hinges', label: 'Hinges' },
  { href: '/products/door-stoppers', label: 'Door Stoppers' },
  { href: '/products/european-plates', label: 'European Style Plates' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [location] = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="section-container flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-accent flex items-center justify-center">
            <span className="text-bg font-display font-bold text-lg md:text-xl">T</span>
          </div>
          <span className="font-display font-bold text-lg md:text-xl tracking-tight">
            TOOKA
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.label === 'Products' ? (
              <div key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-accent ${
                    location.startsWith('/products') ? 'text-accent' : 'text-muted'
                  }`}
                >
                  Products
                  <ChevronDown className="w-3.5 h-3.5" />
                </Link>
                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-surface border border-border p-2 min-w-[200px]">
                    {productCategories.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        className="block px-3 py-2 text-sm text-muted hover:text-accent hover:bg-bg transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  location === link.href ? 'text-accent' : 'text-muted'
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+14167921321"
            className="btn-primary text-sm py-2.5 px-5"
          >
            <Phone className="w-4 h-4" />
            (416) 792-1321
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-primary hover:text-accent transition-colors"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 top-16 bg-bg z-40 lg:hidden overflow-y-auto"
          >
            <div className="section-container py-8 flex flex-col gap-1">
              <div className="h-px bg-accent w-12 mb-6" />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3 text-lg font-display font-bold transition-colors ${
                    location === link.href ? 'text-accent' : 'text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-border my-4" />
              <p className="text-xs text-muted uppercase tracking-widest mb-3">Products</p>
              {productCategories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="py-2 text-sm text-muted hover:text-accent transition-colors pl-3"
                >
                  {cat.label}
                </Link>
              ))}
              <div className="mt-8">
                <a href="tel:+14167921321" className="btn-primary w-full justify-center">
                  <Phone className="w-4 h-4" />
                  Call (416) 792-1321
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
