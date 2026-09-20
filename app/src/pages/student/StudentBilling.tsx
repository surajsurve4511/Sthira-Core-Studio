import { useStore } from '../../store/useStore'
import { IndianRupee, CreditCard, CheckCircle2 } from 'lucide-react'

export default function StudentBilling() {
  const { user, payments } = useStore()
  
  if (!user) return null

  const myPayments = payments.filter(p => p.student === user.name)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Billing & Payments</h1>
        <p className="text-text-secondary">Manage your subscription and view payment history.</p>
      </div>

      {/* Current Plan */}
      <div className="bg-surface border border-white/[0.03] rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <CreditCard className="h-32 w-32" />
        </div>
        <div className="relative z-10">
          <div className="inline-flex rounded-full px-3 py-1 text-xs font-semibold bg-accent-lime/10 text-accent-lime mb-4">
            Active Plan
          </div>
          <h2 className="text-4xl font-bold mb-2">Premium</h2>
          <p className="text-text-secondary mb-6">Next billing date: <strong>July 15, 2026</strong></p>
          
          <button className="rounded-lg bg-white/10 px-6 py-2.5 text-sm font-medium hover:bg-white/20 transition-colors">
            Manage Subscription
          </button>
        </div>
      </div>

      {/* Payment History */}
      <div>
        <h2 className="text-xl font-bold mb-4">Payment History</h2>
        {myPayments.length === 0 ? (
          <div className="bg-surface border border-white/[0.03] rounded-2xl p-8 text-center text-text-secondary">
            No payment history found.
          </div>
        ) : (
          <div className="bg-surface border border-white/[0.03] rounded-2xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.02] border-b border-white/[0.03]">
                <tr>
                  <th className="px-5 py-3 font-medium text-text-muted">Date</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Plan</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Amount</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Method</th>
                  <th className="px-5 py-3 font-medium text-text-muted">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                {myPayments.map(payment => (
                  <tr key={payment.id}>
                    <td className="px-5 py-3 text-white">{payment.date}</td>
                    <td className="px-5 py-3 text-text-secondary">{payment.plan}</td>
                    <td className="px-5 py-3 font-medium text-white flex items-center gap-1">
                      <IndianRupee className="h-3.5 w-3.5 text-text-muted" />
                      {payment.amount.toLocaleString()}
                    </td>
                    <td className="px-5 py-3 text-text-secondary">{payment.method}</td>
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-accent-lime/10 text-accent-lime">
                        <CheckCircle2 className="h-3 w-3" />
                        Paid
                      </span>
                    </td>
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
