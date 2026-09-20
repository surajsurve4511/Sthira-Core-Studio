import { useStore } from '../../store/useStore'
import { CalendarDays, Users, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

export default function PublicClasses() {
  const { classes } = useStore()
  
  // Only show active classes
  const activeClasses = classes.filter(c => c.status === 'active')

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Class Schedule</h1>
        <p className="text-xl text-text-secondary">Find a session that fits your lifestyle.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeClasses.map(cls => (
          <div key={cls.id} className="bg-surface border border-white/[0.03] rounded-2xl p-6 flex flex-col h-full">
            <div className="mb-4">
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold mb-3 ${
                cls.type === 'Personal' ? 'bg-accent-cyan/10 text-accent-cyan' : 'bg-accent-lime/10 text-accent-lime'
              }`}>
                {cls.type}
              </span>
              <h3 className="text-2xl font-bold">{cls.name}</h3>
            </div>
            
            <div className="space-y-3 mb-8 flex-1">
              <div className="flex items-center gap-3 text-text-secondary">
                <CalendarDays className="h-5 w-5 text-accent-cyan" />
                <span>{cls.schedule}</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <Clock className="h-5 w-5 text-accent-magenta" />
                <span>Next: {cls.nextSession}</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <Users className="h-5 w-5 text-accent-lime" />
                <span>{cls.capacity - cls.enrolled} spots remaining</span>
              </div>
            </div>
            
            <Link to="/login" className="mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/[0.05] transition-colors font-medium">
              Log in to Book
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
