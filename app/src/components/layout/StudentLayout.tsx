import { Outlet, Link, useNavigate } from 'react-router'
import { Hexagon, LayoutDashboard, CalendarDays, CreditCard, LogOut } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { useEffect } from 'react'

export default function StudentLayout() {
  const { user, logout } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'student') {
      navigate('/login')
    }
  }, [user, navigate])

  if (!user || user.role !== 'student') return null

  return (
    <div className="flex h-screen bg-void text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/[0.03] bg-surface flex flex-col">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-3">
            <Hexagon className="h-7 w-7 text-accent-lime" />
            <span className="font-semibold tracking-wide">Student Portal</span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-6">
          <Link to="/portal" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-white bg-white/5">
            <LayoutDashboard className="h-4 w-4" />
            Overview
          </Link>
          <Link to="/portal/bookings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-white/[0.02] transition-colors">
            <CalendarDays className="h-4 w-4" />
            My Bookings
          </Link>
          <Link to="/portal/billing" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-white/[0.02] transition-colors">
            <CreditCard className="h-4 w-4" />
            Billing
          </Link>
        </nav>
        
        <div className="p-4 border-t border-white/[0.03]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent-lime/20 text-accent-lime flex items-center justify-center font-medium text-sm">
                {user.name.charAt(0)}
              </div>
              <div className="text-sm">
                <div className="font-medium">{user.name}</div>
                <div className="text-text-muted text-xs">Premium Plan</div>
              </div>
            </div>
            <button onClick={() => { logout(); navigate('/') }} className="text-text-muted hover:text-accent-magenta p-1">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
