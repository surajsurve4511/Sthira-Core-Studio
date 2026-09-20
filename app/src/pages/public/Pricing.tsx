import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router'

export default function Pricing() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      <div className="mb-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-text-secondary">Invest in your mind and body with our flexible plans.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Basic Plan */}
        <div className="bg-surface border border-white/[0.03] rounded-3xl p-8">
          <h3 className="text-xl font-bold mb-2">Basic</h3>
          <p className="text-text-secondary mb-6">Perfect for beginners just starting out.</p>
          <div className="mb-8">
            <span className="text-4xl font-bold">₹999</span>
            <span className="text-text-secondary">/month</span>
          </div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-cyan" />
              <span>4 Batch Classes per month</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-cyan" />
              <span>Access to Student Portal</span>
            </li>
            <li className="flex items-center gap-3 text-text-muted">
              <CheckCircle2 className="h-5 w-5 opacity-30" />
              <span>Personal Training</span>
            </li>
          </ul>
          <Link to="/signup" className="block text-center w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors font-medium">
            Choose Basic
          </Link>
        </div>

        {/* Premium Plan */}
        <div className="bg-surface border border-accent-lime/30 rounded-3xl p-8 relative shadow-[0_0_40px_-15px_rgba(204,255,0,0.15)] transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-lime text-void px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Most Popular
          </div>
          <h3 className="text-xl font-bold mb-2">Premium</h3>
          <p className="text-text-secondary mb-6">For the dedicated practitioner.</p>
          <div className="mb-8">
            <span className="text-4xl font-bold">₹2,999</span>
            <span className="text-text-secondary">/month</span>
          </div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-lime" />
              <span>Unlimited Batch Classes</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-lime" />
              <span>Full Access Student Portal</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-lime" />
              <span>Advanced Analytics</span>
            </li>
          </ul>
          <Link to="/signup" className="block text-center w-full py-3 rounded-xl bg-accent-lime text-void hover:bg-accent-lime/90 transition-colors font-semibold">
            Choose Premium
          </Link>
        </div>

        {/* Pro Plan */}
        <div className="bg-surface border border-white/[0.03] rounded-3xl p-8">
          <h3 className="text-xl font-bold mb-2">Pro</h3>
          <p className="text-text-secondary mb-6">Elite 1-on-1 personalized training.</p>
          <div className="mb-8">
            <span className="text-4xl font-bold">₹9,999</span>
            <span className="text-text-secondary">/month</span>
          </div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-magenta" />
              <span>Unlimited Batch Classes</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-magenta" />
              <span>8 Personal Sessions / month</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-magenta" />
              <span>Nutrition Tracking</span>
            </li>
          </ul>
          <Link to="/signup" className="block text-center w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors font-medium">
            Choose Pro
          </Link>
        </div>
      </div>
    </div>
  )
}
