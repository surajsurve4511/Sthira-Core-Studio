import { NavLink } from 'react-router'
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  BookOpen,
  BarChart3,
  CreditCard,
  Settings,
  Sparkles,
} from 'lucide-react'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Overview' },
  { to: '/classes', icon: CalendarDays, label: 'Classes' },
  { to: '/students', icon: Users, label: 'Students' },
  { to: '/bookings', icon: BookOpen, label: 'Bookings' },
  { to: '/activity', icon: BarChart3, label: 'Activity' },
  { to: '/payments', icon: CreditCard, label: 'Payments' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[240px] flex-col border-r border-white/[0.03] bg-surface">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-5">
        <Sparkles className="h-5 w-5 text-accent-lime" />
        <span className="text-lg font-semibold tracking-tight text-white">Sthira</span>
        <span className="ml-1 h-1.5 w-1.5 rounded-full bg-accent-lime" />
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'bg-tinted text-white'
                  : 'text-text-secondary hover:bg-white/[0.03] hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Storage Meter */}
      <div className="border-t border-white/[0.03] px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">Storage</span>
          <span className="text-xs text-text-muted">45%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-tinted">
          <div
            className="h-full rounded-full"
            style={{
              width: '45%',
              background: 'linear-gradient(90deg, #C7FC77 0%, #77F0FC 100%)',
            }}
          />
        </div>
      </div>
    </aside>
  )
}
