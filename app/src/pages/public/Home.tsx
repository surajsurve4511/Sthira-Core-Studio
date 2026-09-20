import { Link } from 'react-router'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 py-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-1.5 text-sm font-medium text-accent-cyan mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
          </span>
          Now accepting new students for Summer Sessions
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
          Master Your Body.<br />
          <span className="bg-gradient-to-r from-accent-cyan to-accent-lime bg-clip-text text-transparent">
            Elevate Your Mind.
          </span>
        </h1>
        
        <p className="text-xl text-text-secondary max-w-2xl mb-12">
          Sthira Core is the premier destination for advanced yoga, mallakhamb, and holistic physical training. Join our community and discover your true potential.
        </p>
        
        <div className="flex items-center gap-4">
          <Link to="/signup" className="flex items-center gap-2 rounded-full bg-accent-lime text-void px-8 py-4 font-semibold text-lg hover:bg-accent-lime/90 transition-colors">
            Start Your Journey
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/classes" className="rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-lg hover:bg-white/10 transition-colors">
            View Schedule
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="w-full max-w-7xl px-6 py-24 border-t border-white/[0.03]">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="bg-surface rounded-2xl p-8 border border-white/[0.03]">
            <div className="h-12 w-12 rounded-xl bg-accent-cyan/10 text-accent-cyan flex items-center justify-center mb-6">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Expert Instructors</h3>
            <p className="text-text-secondary">Learn from certified masters with decades of combined experience in traditional and modern practices.</p>
          </div>
          <div className="bg-surface rounded-2xl p-8 border border-white/[0.03]">
            <div className="h-12 w-12 rounded-xl bg-accent-lime/10 text-accent-lime flex items-center justify-center mb-6">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Flexible Scheduling</h3>
            <p className="text-text-secondary">Book your classes easily through our seamless student portal. Batch and personal sessions available.</p>
          </div>
          <div className="bg-surface rounded-2xl p-8 border border-white/[0.03]">
            <div className="h-12 w-12 rounded-xl bg-accent-magenta/10 text-accent-magenta flex items-center justify-center mb-6">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Holistic Tracking</h3>
            <p className="text-text-secondary">Monitor your progress, track your calories, and log your daily activity directly in your dashboard.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
