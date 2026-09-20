import { useState } from 'react'
import {
  Search,
  Flame,
  Timer,
  TrendingUp,
  ChevronDown,
  Plus,
  Activity,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select as UISelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'

type IntensityFilter = 'all' | 'Low' | 'Moderate' | 'High'
type TypeFilter = 'all' | 'Yoga Session' | 'Mallakhamb' | 'Rope Yoga'

export default function ActivityPage() {
  const { activityEntries, addActivityEntry, students } = useStore()
  const [intensityFilter, setIntensityFilter] = useState<IntensityFilter>('all')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [search, setSearch] = useState('')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newEntry, setNewEntry] = useState({ student: '', type: 'Yoga Session', duration: '60 min', intensity: 'Moderate', calories: 300, date: new Date().toISOString().split('T')[0], notes: '' })

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addActivityEntry(newEntry)
    setIsAddOpen(false)
    setNewEntry({ student: '', type: 'Yoga Session', duration: '60 min', intensity: 'Moderate', calories: 300, date: new Date().toISOString().split('T')[0], notes: '' })
  }

  const filtered = activityEntries.filter((entry) => {
    const matchesIntensity = intensityFilter === 'all' || entry.intensity === intensityFilter
    const matchesType = typeFilter === 'all' || entry.type === typeFilter
    const matchesSearch =
      search === '' || entry.student.toLowerCase().includes(search.toLowerCase())
    return matchesIntensity && matchesType && matchesSearch
  })

  const intensityColor = (intensity: string) => {
    switch (intensity) {
      case 'High':
        return 'text-accent-magenta bg-accent-magenta/10'
      case 'Moderate':
        return 'text-accent-cyan bg-accent-cyan/10'
      case 'Low':
        return 'text-accent-lime bg-accent-lime/10'
      default:
        return ''
    }
  }

  const totalCalories = filtered.reduce((acc, e) => acc + e.calories, 0)
  const avgDuration = filtered.length > 0
    ? Math.round(filtered.reduce((acc, e) => acc + parseInt(e.duration), 0) / filtered.length)
    : 0

  return (
    <div className="p-6">
      {/* Toolbar */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search by student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-64 rounded-lg border border-white/[0.03] bg-surface pl-9 pr-4 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
            />
          </div>

          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
              className="h-9 appearance-none rounded-lg border border-white/[0.03] bg-surface pl-3 pr-8 text-sm text-text-secondary focus:border-accent-lime/30 focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="Yoga Session">Yoga Session</option>
              <option value="Mallakhamb">Mallakhamb</option>
              <option value="Rope Yoga">Rope Yoga</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          </div>

          <div className="relative">
            <select
              value={intensityFilter}
              onChange={(e) => setIntensityFilter(e.target.value as IntensityFilter)}
              className="h-9 appearance-none rounded-lg border border-white/[0.03] bg-surface pl-3 pr-8 text-sm text-text-secondary focus:border-accent-lime/30 focus:outline-none"
            >
              <option value="all">All Intensities</option>
              <option value="Low">Low</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          </div>
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg bg-accent-lime px-4 py-2 text-sm font-medium text-void transition-opacity hover:opacity-90">
              <Plus className="h-4 w-4" />
              Log Activity
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Log New Activity</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddSubmit} className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="student">Student</Label>
                <UISelect value={newEntry.student} onValueChange={(val: any) => setNewEntry({...newEntry, student: val})}>
                  <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
                  <SelectContent>
                    {students.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                  </SelectContent>
                </UISelect>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Activity Type</Label>
                <UISelect value={newEntry.type} onValueChange={(val: any) => setNewEntry({...newEntry, type: val})}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Yoga Session">Yoga Session</SelectItem>
                    <SelectItem value="Mallakhamb">Mallakhamb</SelectItem>
                    <SelectItem value="Rope Yoga">Rope Yoga</SelectItem>
                  </SelectContent>
                </UISelect>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input id="duration" required value={newEntry.duration} onChange={e => setNewEntry({...newEntry, duration: e.target.value})} placeholder="e.g. 60 min" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="intensity">Intensity</Label>
                  <UISelect value={newEntry.intensity} onValueChange={(val: any) => setNewEntry({...newEntry, intensity: val})}>
                    <SelectTrigger><SelectValue placeholder="Select intensity" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Moderate">Moderate</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </UISelect>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="calories">Calories</Label>
                  <Input type="number" id="calories" required value={newEntry.calories} onChange={e => setNewEntry({...newEntry, calories: Number(e.target.value)})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Input type="date" id="date" required value={newEntry.date} onChange={e => setNewEntry({...newEntry, date: e.target.value})} />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Input id="notes" value={newEntry.notes} onChange={e => setNewEntry({...newEntry, notes: e.target.value})} />
              </div>
              <Button type="submit" className="mt-2 bg-accent-lime text-void hover:bg-accent-lime/90">Log Activity</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Row */}
      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-accent-lime" />
            <p className="text-xs text-text-muted">Total Entries</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-white">{filtered.length}</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-accent-magenta" />
            <p className="text-xs text-text-muted">Total Calories</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-white">{totalCalories}</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <Timer className="h-4 w-4 text-accent-cyan" />
            <p className="text-xs text-text-muted">Avg Duration</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-white">{avgDuration} min</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent-lime" />
            <p className="text-xs text-text-muted">Active Today</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-white">
            {new Set(filtered.map((e) => e.student)).size}
          </p>
        </div>
      </div>

      {/* Activity Table */}
      <div className="rounded-xl border border-white/[0.03] bg-surface">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.03]">
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Student</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Type</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Duration</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Intensity</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Calories</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Date</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Notes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => (
              <tr
                key={entry.id}
                className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-lime/20 to-accent-cyan/20 text-xs font-medium text-accent-lime">
                      {entry.student.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <span className="text-sm font-medium text-white">{entry.student}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary">{entry.type}</td>
                <td className="px-5 py-3 text-sm text-text-secondary">{entry.duration}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${intensityColor(entry.intensity)}`}>
                    {entry.intensity}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary">{entry.calories}</td>
                <td className="px-5 py-3 text-sm text-text-secondary">{entry.date}</td>
                <td className="px-5 py-3 text-sm text-text-secondary">{entry.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
