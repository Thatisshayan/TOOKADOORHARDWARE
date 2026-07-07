import { useEffect } from 'react'
import { Route, Switch } from 'wouter'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import ContactPage from './pages/Contact'
import BrandsPage from './pages/Brands'
import NotFound from './pages/NotFound'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeGoodsStore',
  name: 'Tooka Door Hardware',
  description: 'Expert door hardware for builders and homeowners in the Greater Toronto Area. Entry locks, deadbolts, levers, electronic locks, hinges, and more from top brands.',
  url: 'https://tookadoorhardware.ca',
  telephone: '+1-416-792-1321',
  email: 'tookadoorhardware@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '126 Willowdale Ave Rear Unit',
    addressLocality: 'North York',
    addressRegion: 'ON',
    postalCode: 'M2N 4Y2',
    addressCountry: 'CA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.7697,
    longitude: -79.4453,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '16:30',
    },
  ],
  priceRange: '$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.65',
    reviewCount: '47',
  },
  hasMap: 'https://www.google.com/maps/dir/?api=1&destination=126+Willowdale+Ave+Rear+Unit+North+York+ON+M2N+4Y2',
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 43.7697,
      longitude: -79.4453,
    },
    geoRadius: '50000',
  },
}

export default function App() {
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(localBusinessSchema)
    script.id = 'local-business-schema'
    document.head.appendChild(script)
    return () => {
      const existing = document.getElementById('local-business-schema')
      if (existing) existing.remove()
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/products" component={Products} />
          <Route path="/products/:category" component={Products} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/brands" component={BrandsPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  )
}
