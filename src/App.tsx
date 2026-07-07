import { Route, Switch } from 'wouter'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import ContactPage from './pages/Contact'
import BrandsPage from './pages/Brands'
import NotFound from './pages/NotFound'

export default function App() {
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
