import { Outlet, useLocation } from 'react-router'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

const pageTitles: Record<string, { title: string; subtitle?: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Overview \u00b7 Real-time monitoring' },
  '/classes': { title: 'Classes', subtitle: 'Schedule and manage your sessions' },
  '/students': { title: 'Students', subtitle: 'Roster, attendance \u0026 progress' },
  '/bookings': { title: 'Bookings', subtitle: 'Manage student reservations' },
  '/activity': { title: 'Activity Log', subtitle: 'Student wellness tracking' },
  '/payments': { title: 'Payments', subtitle: 'Subscriptions \u0026 billing' },
  '/settings': { title: 'Settings', subtitle: 'Profile, consent \u0026 compliance' },
}

export default function MainLayout() {
  const location = useLocation()
  const pageInfo = pageTitles[location.pathname] || { title: 'Sthira' }

  return (
    <div className="flex min-h-screen bg-void">
      <Sidebar />
      <div className="ml-[240px] flex flex-1 flex-col">
        <TopBar title={pageInfo.title} subtitle={pageInfo.subtitle} />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
