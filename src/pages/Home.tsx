import Hero from '../components/Hero'
import ProductShowcase from '../components/ProductShowcase'
import WhyUs from '../components/WhyUs'
import BrandMarquee from '../components/BrandMarquee'
import Process from '../components/Process'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <WhyUs />
      <BrandMarquee />
      <Process />
      <ContactSection />
    </>
  )
}
