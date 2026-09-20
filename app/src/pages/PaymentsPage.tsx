import { useState } from 'react'
import {
  IndianRupee,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  XCircle,
  TrendingUp,
  Users,
  Calendar,
  ChevronDown,
  Plus,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select as UISelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'

type StatusFilter = 'all' | 'paid' | 'pending' | 'failed'

export default function PaymentsPage() {
  const { payments, addPayment, students } = useStore()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newPayment, setNewPayment] = useState({ student: '', plan: 'Premium', amount: 2999, status: 'paid' as const, date: new Date().toISOString().split('T')[0], method: 'UPI' })

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addPayment(newPayment)
    setIsAddOpen(false)
    setNewPayment({ student: '', plan: 'Premium', amount: 2999, status: 'paid' as const, date: new Date().toISOString().split('T')[0], method: 'UPI' })
  }

  const filtered = payments.filter((p) => {
    return statusFilter === 'all' || p.status === statusFilter
  })

  const statusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle2 className="h-4 w-4 text-accent-lime" />
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-accent-cyan" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-accent-magenta" />
      default:
        return null
    }
  }

  const statusStyle = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-accent-lime/10 text-accent-lime'
      case 'pending':
        return 'bg-accent-cyan/10 text-accent-cyan'
      case 'failed':
        return 'bg-accent-magenta/10 text-accent-magenta'
      default:
        return ''
    }
  }

  const totalRevenue = payments.filter((p) => p.status === 'paid').reduce((acc, p) => acc + p.amount, 0)
  const pendingAmount = payments.filter((p) => p.status === 'pending').reduce((acc, p) => acc + p.amount, 0)

  return (
    <div className="p-6">
      {/* Stats Cards */}
      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <IndianRupee className="h-4 w-4 text-accent-lime" />
            <p className="text-xs text-text-muted">Total Revenue</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-white">\u20b9{totalRevenue.toLocaleString()}</p>
          <p className="mt-0.5 text-xs text-text-secondary">This month</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent-cyan" />
            <p className="text-xs text-text-muted">Pending</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-accent-cyan">\u20b9{pendingAmount.toLocaleString()}</p>
          <p className="mt-0.5 text-xs text-text-secondary">Awaiting collection</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent-lime" />
            <p className="text-xs text-text-muted">Paid Subscribers</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-white">
            {payments.filter((p) => p.status === 'paid').length}
          </p>
          <p className="mt-0.5 text-xs text-text-secondary">Active billing</p>
        </div>
        <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-text-muted" />
            <p className="text-xs text-text-muted">Next Billing</p>
          </div>
          <p className="mt-1 text-2xl font-medium text-white">Jul 15</p>
          <p className="mt-0.5 text-xs text-text-secondary">UPI Autopay cycle</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="mb-4 flex items-center justify-between">
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="h-9 appearance-none rounded-lg border border-white/[0.03] bg-surface pl-3 pr-8 text-sm text-text-secondary focus:border-accent-lime/30 focus:outline-none"
          >
            <option value="all">All Payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg bg-accent-lime px-4 py-2 text-sm font-medium text-void transition-opacity hover:opacity-90">
              <Plus className="h-4 w-4" />
              Record Payment
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Record New Payment</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddSubmit} className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="student">Student</Label>
                <UISelect value={newPayment.student} onValueChange={(val: any) => {
                  const s = students.find(st => st.name === val)
                  setNewPayment({...newPayment, student: val, plan: s?.plan || 'Premium', amount: s?.plan === 'Premium' ? 2999 : 999})
                }}>
                  <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
                  <SelectContent>
                    {students.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                  </SelectContent>
                </UISelect>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input type="number" id="amount" required value={newPayment.amount} onChange={e => setNewPayment({...newPayment, amount: Number(e.target.value)})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="method">Method</Label>
                  <UISelect value={newPayment.method} onValueChange={(val: any) => setNewPayment({...newPayment, method: val})}>
                    <SelectTrigger><SelectValue placeholder="Select method" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UPI">UPI</SelectItem>
                      <SelectItem value="Card">Card</SelectItem>
                      <SelectItem value="Cash">Cash</SelectItem>
                    </SelectContent>
                  </UISelect>
                </div>
              </div>
              <Button type="submit" className="mt-2 bg-accent-lime text-void hover:bg-accent-lime/90">Record Payment</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Payments Table */}
      <div className="rounded-xl border border-white/[0.03] bg-surface">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.03]">
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Student</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Plan</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Amount</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Method</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Date</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-text-muted">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((payment) => (
              <tr
                key={payment.id}
                className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-lime/20 to-accent-cyan/20 text-xs font-medium text-accent-lime">
                      {payment.student.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <span className="text-sm font-medium text-white">{payment.student}</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                      payment.plan === 'Premium'
                        ? 'bg-accent-cyan/10 text-accent-cyan'
                        : 'bg-accent-lime/10 text-accent-lime'
                    }`}
                  >
                    {payment.plan}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm font-medium text-white">
                  \u20b9{payment.amount.toLocaleString()}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                    <CreditCard className="h-3.5 w-3.5 text-text-muted" />
                    {payment.method}
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary">{payment.date}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${statusStyle(payment.status)}`}>
                    {statusIcon(payment.status)}
                    {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
