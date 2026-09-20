import { useStore } from '../../store/useStore'
import { CalendarDays, Flame, CheckCircle2, AlertCircle } from 'lucide-react'

export default function StudentDashboard() {
  const { user, bookings, activityEntries } = useStore()
  
  if (!user) return null

  const myBookings = bookings.filter(b => b.student === user.name)
  const myActivities = activityEntries.filter(a => a.student === user.name)
  const caloriesBurned = myActivities.reduce((acc, a) => acc + a.calories, 0)
  
  const upcomingBookings = myBookings.filter(b => b.status === 'confirmed' || b.status === 'pending').slice(0, 3)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}</h1>
        <p className="text-text-secondary">Here's your progress and upcoming schedule.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-white/[0.03] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <CalendarDays className="h-5 w-5 text-accent-cyan" />
            <h3 className="font-medium text-text-secondary">Upcoming Classes</h3>
          </div>
          <p className="text-3xl font-bold">{upcomingBookings.length}</p>
        </div>
        <div className="bg-surface border border-white/[0.03] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="h-5 w-5 text-accent-magenta" />
            <h3 className="font-medium text-text-secondary">Calories Burned</h3>
          </div>
          <p className="text-3xl font-bold">{caloriesBurned}</p>
        </div>
        <div className="bg-surface border border-white/[0.03] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-5 w-5 text-accent-lime" />
            <h3 className="font-medium text-text-secondary">Classes Completed</h3>
          </div>
          <p className="text-3xl font-bold">{myActivities.length}</p>
        </div>
      </div>

      {/* Upcoming Schedule */}
      <div>
        <h2 className="text-xl font-bold mb-4">Your Next Sessions</h2>
        {upcomingBookings.length === 0 ? (
          <div className="bg-surface border border-white/[0.03] rounded-2xl p-8 text-center text-text-secondary">
            You don't have any upcoming classes booked.
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.map(booking => (
              <div key={booking.id} className="bg-surface border border-white/[0.03] rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-lg">{booking.class}</h4>
                  <p className="text-sm text-text-secondary mt-1">{booking.date} at {booking.time}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                    booking.status === 'confirmed' ? 'bg-accent-lime/10 text-accent-lime' : 'bg-accent-cyan/10 text-accent-cyan'
                  }`}>
                    {booking.status === 'confirmed' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        {myActivities.length === 0 ? (
          <div className="bg-surface border border-white/[0.03] rounded-2xl p-8 text-center text-text-secondary">
            No recent activity found.
          </div>
        ) : (
          <div className="bg-surface border border-white/[0.03] rounded-2xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.02] border-b border-white/[0.03]">
                <tr>
                  <th className="px-5 py-3 font-medium text-text-muted">Type</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Duration</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Intensity</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Calories</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                {myActivities.slice(0, 5).map(activity => (
                  <tr key={activity.id}>
                    <td className="px-5 py-3 text-white">{activity.type}</td>
                    <td className="px-5 py-3 text-text-secondary">{activity.duration}</td>
                    <td className="px-5 py-3 text-text-secondary">{activity.intensity}</td>
                    <td className="px-5 py-3 text-text-secondary">{activity.calories} kcal</td>
                    <td className="px-5 py-3 text-text-secondary">{activity.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
