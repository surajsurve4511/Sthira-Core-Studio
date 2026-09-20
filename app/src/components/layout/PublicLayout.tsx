import { Outlet, Link } from 'react-router'
import { Hexagon } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function PublicLayout() {
  const { user, logout } = useStore()

  return (
    <div className="min-h-screen bg-void text-white">
      {/* Navbar */}
      <nav className="border-b border-white/[0.03] bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Hexagon className="h-6 w-6 text-accent-cyan" />
            <span className="font-semibold text-lg tracking-wide">Sthira Core</span>
          </Link>
          
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link to="/classes" className="text-text-secondary hover:text-white transition-colors">Schedule</Link>
            <Link to="/pricing" className="text-text-secondary hover:text-white transition-colors">Pricing</Link>
            
            <div className="w-px h-4 bg-white/10" />
            
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-accent-lime">Hi, {user.name}</span>
                <Link to={user.role === 'admin' ? '/admin' : '/portal'} className="text-white hover:text-accent-cyan transition-colors">Dashboard</Link>
                <button onClick={logout} className="text-text-muted hover:text-accent-magenta transition-colors">Logout</button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-white hover:text-accent-cyan transition-colors">Log In</Link>
                <Link to="/signup" className="rounded-full bg-white text-void px-4 py-1.5 hover:bg-white/90 transition-colors">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/[0.03] bg-surface py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-text-muted">
          <p>&copy; {new Date().getFullYear()} Sthira Core. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
