import { useState } from 'react'
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  UserPlus,
  ChevronDown,
  Search,
  Plus,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select as UISelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'

type StatusFilter = 'all' | 'confirmed' | 'pending' | 'waitlist'
type TypeFilter = 'all' | 'Batch' | 'Personal'

export default function BookingsPage() {
  const { bookings, addBooking, updateBookingStatus, students, classes } = useStore()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [search, setSearch] = useState('')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newBooking, setNewBooking] = useState({ student: '', class: '', date: '', time: '', status: 'pending' as const, type: 'Batch' })

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addBooking(newBooking)
    setIsAddOpen(false)
    setNewBooking({ student: '', class: '', date: '', time: '', status: 'pending' as const, type: 'Batch' })
  }

  const filtered = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter
    const matchesType = typeFilter === 'all' || b.type === typeFilter
    const matchesSearch =
      search === '' ||
      b.student.toLowerCase().includes(search.toLowerCase()) ||
      b.class.toLowerCase().includes(search.toLowerCase())
    return matchesStatus && matchesType && matchesSearch
  })

  const statusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="h-4 w-4 text-accent-lime" />
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-accent-cyan" />
      case 'waitlist':
        return <UserPlus className="h-4 w-4 text-accent-magenta" />
      default:
        return null
    }
  }

  const statusStyle = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-accent-lime/10 text-accent-lime'
      case 'pending':
        return 'bg-accent-cyan/10 text-accent-cyan'
      case 'waitlist':
        return 'bg-accent-magenta/10 text-accent-magenta'
      default:
        return ''
    }
  }

  return (
    <div className="p-6">
      {/* Toolbar */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search bookings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-64 rounded-lg border border-white/[0.03] bg-surface pl-9 pr-4 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="h-9 appearance-none rounded-lg border border-white/[0.03] bg-surface pl-3 pr-8 text-sm text-text-secondary focus:border-accent-lime/30 focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="waitlist">Waitlist</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          </div>

          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
              className="h-9 appearance-none rounded-lg border border-white/[0.03] bg-surface pl-3 pr-8 text-sm text-text-secondary focus:border-accent-lime/30 focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="Batch">Batch</option>
              <option value="Personal">Personal</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          </div>
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg bg-accent-lime px-4 py-2 text-sm font-medium text-void transition-opacity hover:opacity-90">
              <Plus className="h-4 w-4" />
              New Booking
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Booking</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddSubmit} className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="student">Student</Label>
                <UISelect value={newBooking.student} onValueChange={(val: any) => setNewBooking({...newBooking, student: val})}>
                  <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
                  <SelectContent>
                    {students.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                  </SelectContent>
                </UISelect>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="class">Class</Label>
                <UISelect value={newBooking.class} onValueChange={(val: any) => {
                  const cls = classes.find(c => c.name === val)
                  setNewBooking({...newBooking, class: val, type: cls?.type || 'Batch'})
                }}>
                  <SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger>
                  <SelectContent>
                    {classes.map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                  </SelectContent>
                </UISelect>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Input type="date" id="date" required value={newBooking.date} onChange={e => setNewBooking({...newBooking, date: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="time">Time</Label>
                  <Input type="time" id="time" required value={newBooking.time} onChange={e => setNewBooking({...newBooking, time: e.target.value})} />
                </div>
              </div>
              <Button type="submit" className="mt-2 bg-accent-lime text-void hover:bg-accent-lime/90">Create Booking</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Bookings List */}
      <div className="rounded-xl border border-white/[0.03] bg-surface">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.03]">
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Student</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Class</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Date</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Time</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Type</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Status</th>
              <th className="px-5 py-3 text-right text-xs font-medium text-text-muted">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((booking) => (
              <tr
                key={booking.id}
                className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-lime/20 to-accent-cyan/20 text-xs font-medium text-accent-lime">
                      {booking.student.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <span className="text-sm font-medium text-white">{booking.student}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary">{booking.class}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                    <CalendarDays className="h-3.5 w-3.5 text-text-muted" />
                    {booking.date}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                    <Clock className="h-3.5 w-3.5 text-text-muted" />
                    {booking.time}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                      booking.type === 'Personal'
                        ? 'bg-accent-cyan/10 text-accent-cyan'
                        : 'bg-accent-lime/10 text-accent-lime'
                    }`}
                  >
                    {booking.type}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${statusStyle(booking.status)}`}>
                    {statusIcon(booking.status)}
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <UISelect value={booking.status} onValueChange={(val: any) => updateBookingStatus(booking.id, val)}>
                    <SelectTrigger className="h-8 w-28 text-xs border-white/[0.03] bg-surface"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="confirmed">Confirm</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="waitlist">Waitlist</SelectItem>
                    </SelectContent>
                  </UISelect>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Total Bookings</p>
          <p className="mt-1 text-2xl font-medium text-white">{bookings.length}</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Confirmed</p>
          <p className="mt-1 text-2xl font-medium text-accent-lime">
            {bookings.filter((b) => b.status === 'confirmed').length}
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Pending</p>
          <p className="mt-1 text-2xl font-medium text-accent-cyan">
            {bookings.filter((b) => b.status === 'pending').length}
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <p className="text-xs text-text-muted">Waitlist</p>
          <p className="mt-1 text-2xl font-medium text-accent-magenta">
            {bookings.filter((b) => b.status === 'waitlist').length}
          </p>
        </div>
      </div>
    </div>
  )
}
