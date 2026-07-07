import { Link } from 'wouter'
import { Home, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

export default function NotFound() {
  return (
    <div className="pt-24 md:pt-32 pb-24 min-h-screen flex items-center">
      <div className="section-container text-center">
        <ScrollReveal>
          <div className="bracket-card max-w-md mx-auto">
            <div className="w-16 h-16 bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <span className="font-display font-bold text-4xl text-accent">404</span>
            </div>
            <h1 className="font-display font-bold text-2xl mb-3">Page Not Found</h1>
            <p className="text-muted text-sm mb-8">
              The page you are looking for does not exist or has been moved.
            </p>
            <Link href="/" className="btn-primary">
              <Home className="w-4 h-4" />
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
