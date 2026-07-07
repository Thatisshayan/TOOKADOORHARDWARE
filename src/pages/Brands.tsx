import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const brands = [
  {
    name: 'EMTEK',
    url: 'https://www.emtek.com/',
    description: 'Premium decorative hardware with artisan-level craftsmanship.',
  },
  {
    name: 'DOREX',
    url: 'https://www.dorex.com/',
    description: 'Commercial and residential door hardware solutions.',
  },
  {
    name: 'YALE (Commercial)',
    url: 'https://www.yalecommercial.com/en',
    description: 'World-leading commercial security solutions.',
  },
  {
    name: 'YALE (Residential)',
    url: 'https://www.yalehome.com/us/en',
    description: 'Smart locks and home security for modern living.',
  },
  {
    name: 'WEISER',
    url: 'https://ca.weiserlock.com/',
    description: 'Canadian-trusted locks and smart home security.',
  },
  {
    name: 'SCHLAGE',
    url: 'https://www.schlage.com/en/home.html',
    description: 'Innovative lock technology since 1920.',
  },
  {
    name: 'SCHAUB',
    url: 'https://schaubandcompany.com/',
    description: 'Luxury decorative hardware for fine homes.',
  },
  {
    name: 'SURE-LOC',
    url: 'https://www.surelochardware.com/',
    description: 'Reliable residential door hardware.',
  },
  {
    name: 'BALDWIN',
    url: 'https://www.baldwinhardware.com/',
    description: 'Luxury hardware since 1946. Solid brass construction.',
  },
]

export default function BrandsPage() {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      <div className="section-container">
        <ScrollReveal>
          <div className="max-w-3xl mb-16">
            <div className="brass-eyebrow mb-4">
              <span className="text-accent text-sm font-medium tracking-widest uppercase">
                Our Brands
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              We Carry Only{' '}
              <span className="text-accent">the Best.</span>
            </h1>
            <p className="text-lg text-muted leading-relaxed">
              Every brand we carry has been selected for quality, reliability, and range.
              These are the manufacturers that professional builders trust.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands.map((brand, i) => (
            <ScrollReveal key={brand.name} delay={i * 0.06}>
              <a
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block group bracket-card h-full transition-all duration-200 group-hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-bold text-lg">{brand.name}</h3>
                  <ArrowUpRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
                </div>
                <p className="text-sm text-muted leading-relaxed">{brand.description}</p>
                <div className="mt-4 text-xs text-accent font-medium">
                  Visit Website &rarr;
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
