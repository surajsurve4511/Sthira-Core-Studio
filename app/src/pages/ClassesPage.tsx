import { useState } from 'react'
import {
  Plus,
  CalendarDays,
  Users,
  Clock,
  ChevronRight,
  MoreHorizontal,
  Play,
  Edit3,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'

export default function ClassesPage() {
  const { classes, addClass } = useStore()
  const [activeTab, setActiveTab] = useState<'active' | 'draft' | 'archived'>('active')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newClass, setNewClass] = useState({ name: '', type: 'Batch', schedule: '', enrolled: 0, capacity: 10, status: 'active' as const, nextSession: '' })

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addClass(newClass)
    setIsAddOpen(false)
    setNewClass({ name: '', type: 'Batch', schedule: '', enrolled: 0, capacity: 10, status: 'active' as const, nextSession: '' })
  }

  const filteredClasses = classes.filter((c) => {
    return c.status === activeTab
  })

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex rounded-lg border border-white/[0.03] bg-surface p-0.5">
            {(['active', 'draft', 'archived'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'bg-tinted text-white'
                    : 'text-text-secondary hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg bg-accent-lime px-4 py-2 text-sm font-medium text-void transition-opacity hover:opacity-90">
              <Plus className="h-4 w-4" />
              New Class
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Class</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddSubmit} className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Class Name</Label>
                <Input id="name" required value={newClass.name} onChange={e => setNewClass({...newClass, name: e.target.value})} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Type</Label>
                <Select value={newClass.type} onValueChange={(val: any) => setNewClass({...newClass, type: val})}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Batch">Batch</SelectItem>
                    <SelectItem value="Personal">Personal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="schedule">Schedule</Label>
                  <Input id="schedule" required value={newClass.schedule} onChange={e => setNewClass({...newClass, schedule: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input id="capacity" type="number" min={1} required value={newClass.capacity} onChange={e => setNewClass({...newClass, capacity: parseInt(e.target.value) || 1})} />
                </div>
              </div>
              <Button type="submit" className="mt-2 bg-accent-lime text-void hover:bg-accent-lime/90">Create Class</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredClasses.map((cls) => (
          <div
            key={cls.id}
            className="group relative rounded-xl border border-white/[0.03] bg-surface p-5 transition-colors duration-200 hover:border-white/[0.06] hover:bg-white/[0.02]"
          >
            {/* Top Row */}
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                      cls.type === 'Personal'
                        ? 'bg-accent-cyan/10 text-accent-cyan'
                        : 'bg-accent-lime/10 text-accent-lime'
                    }`}
                  >
                    {cls.type}
                  </span>
                  <span className="flex h-2 w-2 rounded-full bg-accent-lime" />
                </div>
                <h3 className="text-base font-medium text-white">{cls.name}</h3>
              </div>
              <button className="rounded p-1 text-text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:bg-white/10 hover:text-white">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            {/* Details */}
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-text-secondary">
                <CalendarDays className="h-4 w-4 text-text-muted" />
                <span className="text-sm">{cls.schedule}</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Users className="h-4 w-4 text-text-muted" />
                <span className="text-sm">
                  {cls.enrolled}/{cls.capacity} enrolled
                </span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Clock className="h-4 w-4 text-text-muted" />
                <span className="text-sm">{cls.nextSession}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs text-text-muted">Capacity</span>
                <span className="text-xs text-text-secondary">{Math.round((cls.enrolled / cls.capacity) * 100)}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-tinted">
                <div
                  className="h-full rounded-full bg-accent-lime transition-all"
                  style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 rounded-lg bg-tinted px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.08]">
                <Play className="h-3 w-3" />
                Start
              </button>
              <button className="flex items-center gap-1.5 rounded-lg bg-tinted px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.08]">
                <Edit3 className="h-3 w-3" />
                Edit
              </button>
              <button className="ml-auto flex items-center gap-1 text-xs text-text-secondary transition-colors hover:text-white">
                View roster
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Total Classes</p>
          <p className="mt-1 text-2xl font-medium text-white">{classes.length}</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Total Enrolled</p>
          <p className="mt-1 text-2xl font-medium text-white">
            {classes.reduce((acc, c) => acc + c.enrolled, 0)}
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Avg. Capacity Used</p>
          <p className="mt-1 text-2xl font-medium text-white">
            {Math.round(
              classes.reduce((acc, c) => acc + c.enrolled / c.capacity, 0) / classes.length * 100
            )}%
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Sessions This Week</p>
          <p className="mt-1 text-2xl font-medium text-white">8</p>
        </div>
      </div>
    </div>
  )
}
