import { Bell, Search } from 'lucide-react'

interface TopBarProps {
  title: string
  subtitle?: string
}

export default function TopBar({ title, subtitle }: TopBarProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/[0.03] bg-void px-6">
      <div>
        <h1 className="text-lg font-medium tracking-tight text-white">{title}</h1>
        {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="h-9 w-64 rounded-lg border border-white/[0.03] bg-surface pl-9 pr-4 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
          />
        </div>
        <button className="relative rounded-lg p-2 text-text-secondary hover:bg-white/[0.03] hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent-magenta" />
        </button>
        <div className="h-8 w-8 overflow-hidden rounded-full bg-gradient-to-br from-accent-lime/30 to-accent-cyan/30">
          <img
            src="/avatars/instructor.jpg"
            alt="Instructor"
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none'
            }}
          />
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-accent-lime">
            SY
          </div>
        </div>
      </div>
    </header>
  )
}
