import { useStore } from '../../store/useStore'
import { CalendarDays, Clock, Plus } from 'lucide-react'

export default function StudentBookings() {
  const { user, classes, addBooking } = useStore()
  
  if (!user) return null

  const activeClasses = classes.filter(c => c.status === 'active')
  
  const handleBookClass = (className: string) => {
    // Generate a simple date/time for the mock booking
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    addBooking({
      student: user.name,
      class: className,
      date: tomorrow.toISOString().split('T')[0],
      time: '18:00',
      status: 'pending',
      type: classes.find(c => c.name === className)?.type || 'Batch'
    })
    
    // In a real app we'd show a success toast here
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Book a Session</h1>
        <p className="text-text-secondary">Browse available classes and reserve your spot.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {activeClasses.map(cls => (
          <div key={cls.id} className="bg-surface border border-white/[0.03] rounded-2xl p-6 relative overflow-hidden group">
            {/* Hover Gradient Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-accent-lime/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold mb-2 ${
                    cls.type === 'Personal' ? 'bg-accent-cyan/10 text-accent-cyan' : 'bg-accent-lime/10 text-accent-lime'
                  }`}>
                    {cls.type}
                  </span>
                  <h3 className="text-xl font-bold">{cls.name}</h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent-lime">{cls.capacity - cls.enrolled}</div>
                  <div className="text-xs text-text-muted uppercase tracking-wider">Spots</div>
                </div>
              </div>
              
              <div className="space-y-2 mb-6 text-sm">
                <div className="flex items-center gap-3 text-text-secondary">
                  <CalendarDays className="h-4 w-4 text-text-muted" />
                  <span>{cls.schedule}</span>
                </div>
                <div className="flex items-center gap-3 text-text-secondary">
                  <Clock className="h-4 w-4 text-text-muted" />
                  <span>Next session: {cls.nextSession}</span>
                </div>
              </div>
              
              {cls.capacity - cls.enrolled > 0 ? (
                <button
                  onClick={() => handleBookClass(cls.name)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-accent-cyan text-void font-medium hover:bg-accent-cyan/90 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Book Now
                </button>
              ) : (
                <button
                  disabled
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 text-text-muted font-medium cursor-not-allowed"
                >
                  Class Full
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
