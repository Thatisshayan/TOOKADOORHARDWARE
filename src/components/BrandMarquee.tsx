import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

const brands = [
  'EMTEK',
  'DOREX',
  'YALE',
  'WEISER',
  'SCHLAGE',
  'SCHAUB',
  'SURE-LOC',
  'BALDWIN',
]

export default function BrandMarquee() {
  return (
    <section className="py-16 bg-surface overflow-hidden">
      <div className="section-container mb-8">
        <ScrollReveal>
          <div className="text-center">
            <div className="brass-eyebrow mb-4 inline-block">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                Trusted Brands
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold">
              We Carry Only the Best
            </h2>
          </div>
        </ScrollReveal>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface to-transparent z-10" />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 20,
              ease: 'linear',
            },
          }}
          className="flex gap-8 items-center whitespace-nowrap"
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="px-6 py-3 border border-border text-muted font-display font-bold text-sm tracking-widest uppercase hover:text-accent hover:border-accent transition-colors shrink-0"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
