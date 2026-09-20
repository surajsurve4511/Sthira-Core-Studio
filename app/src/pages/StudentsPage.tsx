import { useState } from 'react'
import {
  Search,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  MoreHorizontal,
  Download,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { Plus } from 'lucide-react'

type Status = 'all' | 'active' | 'warning' | 'inactive'
type Plan = 'all' | 'Premium' | 'Batch'

export default function StudentsPage() {
  const { students, addStudent, deleteStudent } = useStore()
  const [statusFilter, setStatusFilter] = useState<Status>('all')
  const [planFilter, setPlanFilter] = useState<Plan>('all')
  const [search, setSearch] = useState('')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newStudent, setNewStudent] = useState({ name: '', email: '', plan: 'Premium', classes: 0, attendance: 100, joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }), status: 'active' as const })

  const handleExport = () => {
    const csv = [
      ['Name', 'Email', 'Plan', 'Classes', 'Attendance', 'Joined', 'Status'].join(','),
      ...filtered.map(s => [s.name, s.email, s.plan, s.classes, s.attendance, s.joined, s.status].join(','))
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'students.csv'
    a.click()
  }

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addStudent(newStudent)
    setIsAddOpen(false)
    setNewStudent({ name: '', email: '', plan: 'Premium', classes: 0, attendance: 100, joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }), status: 'active' as const })
  }

  const filtered = students.filter((s) => {
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter
    const matchesPlan = planFilter === 'all' || s.plan === planFilter
    const matchesSearch =
      search === '' ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
    return matchesStatus && matchesPlan && matchesSearch
  })

  return (
    <div className="p-6">
      {/* Toolbar */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-64 rounded-lg border border-white/[0.03] bg-surface pl-9 pr-4 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as Status)}
              className="h-9 appearance-none rounded-lg border border-white/[0.03] bg-surface pl-3 pr-8 text-sm text-text-secondary focus:border-accent-lime/30 focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="warning">Warning</option>
              <option value="inactive">Inactive</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          </div>

          {/* Plan Filter */}
          <div className="relative">
            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value as Plan)}
              className="h-9 appearance-none rounded-lg border border-white/[0.03] bg-surface pl-3 pr-8 text-sm text-text-secondary focus:border-accent-lime/30 focus:outline-none"
            >
              <option value="all">All Plans</option>
              <option value="Premium">Premium</option>
              <option value="Batch">Batch</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={handleExport} className="flex items-center gap-2 rounded-lg border border-white/[0.03] bg-surface px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-white/[0.02] hover:text-white">
            <Download className="h-4 w-4" />
            Export
          </button>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <button className="flex items-center gap-2 rounded-lg bg-accent-lime px-3 py-2 text-sm font-medium text-void transition-colors hover:bg-accent-lime/90">
                <Plus className="h-4 w-4" />
                Add Student
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Student</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddSubmit} className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required value={newStudent.email} onChange={e => setNewStudent({...newStudent, email: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="plan">Plan</Label>
                  <Select value={newStudent.plan} onValueChange={(val: any) => setNewStudent({...newStudent, plan: val})}>
                    <SelectTrigger><SelectValue placeholder="Select plan" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Premium">Premium</SelectItem>
                      <SelectItem value="Batch">Batch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" className="mt-2 bg-accent-lime text-void hover:bg-accent-lime/90">Save Student</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Students Table */}
      <div className="rounded-xl border border-white/[0.03] bg-surface">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.03]">
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Student</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Plan</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Classes</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Attendance</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Joined</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Status</th>
              <th className="px-5 py-3 text-right text-xs font-medium text-text-muted">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((student) => (
              <tr
                key={student.id}
                className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-lime/20 to-accent-cyan/20 text-xs font-medium text-accent-lime">
                      {student.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{student.name}</p>
                      <p className="text-xs text-text-muted">{student.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                      student.plan === 'Premium'
                        ? 'bg-accent-cyan/10 text-accent-cyan'
                        : 'bg-accent-lime/10 text-accent-lime'
                    }`}
                  >
                    {student.plan}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary">{student.classes}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-tinted">
                      <div
                        className={`h-full rounded-full ${
                          student.attendance >= 85
                            ? 'bg-accent-lime'
                            : student.attendance >= 70
                            ? 'bg-accent-cyan'
                            : 'bg-accent-magenta'
                        }`}
                        style={{ width: `${student.attendance}%` }}
                      />
                    </div>
                    <span className="text-sm text-text-secondary">{student.attendance}%</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary">{student.joined}</td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1.5">
                    {student.status === 'active' ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent-lime" />
                        <span className="text-xs text-accent-lime">Active</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5 text-accent-magenta" />
                        <span className="text-xs text-accent-magenta">At Risk</span>
                      </>
                    )}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="rounded p-1 text-text-muted hover:bg-white/10 hover:text-white">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => deleteStudent(student.id)}
                      className="rounded p-1 text-accent-magenta/70 hover:bg-white/10 hover:text-accent-magenta"
                      title="Delete Student"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Total Students</p>
          <p className="mt-1 text-2xl font-medium text-white">{students.length}</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Premium Members</p>
          <p className="mt-1 text-2xl font-medium text-white">
            {students.filter((s) => s.plan === 'Premium').length}
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Avg Attendance</p>
          <p className="mt-1 text-2xl font-medium text-white">
            {Math.round(students.reduce((a, s) => a + s.attendance, 0) / students.length)}%
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">At Risk</p>
          <p className="mt-1 text-2xl font-medium text-accent-magenta">
            {students.filter((s) => s.status === 'warning').length}
          </p>
        </div>
      </div>
    </div>
  )
}
