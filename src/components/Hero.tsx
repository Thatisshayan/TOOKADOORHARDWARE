import { motion } from 'framer-motion'
import { ArrowRight, Phone, MapPin, Clock } from 'lucide-react'
import { Link } from 'wouter'
import { img } from '../utils'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-bg">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 49px, oklch(0.75 0.15 85 / 0.5) 49px, oklch(0.75 0.15 85 / 0.5) 50px),
            repeating-linear-gradient(90deg, transparent, transparent 49px, oklch(0.75 0.15 85 / 0.5) 49px, oklch(0.75 0.15 85 / 0.5) 50px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="section-container relative z-10 py-32 md:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px bg-accent w-8" />
                <span className="text-accent text-sm font-medium tracking-widest uppercase">
                  North York, Toronto
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.05] mb-6 text-balance"
            >
              Right Hardware.{' '}
              <span className="text-accent">First Time.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg text-muted max-w-lg mb-8 leading-relaxed"
            >
              We come to your job site, measure every door, and deliver an accurate
              hardware list — so you never waste time or money on the wrong products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Link href="/contact" className="btn-primary">
                Book a Free Site Visit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:+14167921321" className="btn-secondary">
                <Phone className="w-4 h-4" />
                Call (416) 792-1321
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-6 text-xs text-muted"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                126 Willowdale Ave, North York
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-accent" />
                Mon–Fri 9:30am–4:30pm
              </div>
            </motion.div>
          </div>

          {/* Visual element — hero image with bracket frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/3] max-w-lg ml-auto">
              {/* Decorative bracket frame */}
              <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-accent" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-accent" />
              {/* Image */}
              <div className="w-full h-full overflow-hidden relative">
                <img
                  src={img('images/hero-brass-handle.jpg')}
                  alt="Premium brass door handle — Tooka Door Hardware"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-bg/60 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
