import React from 'react'
import { Wallet, RotateCcw } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatCard, StatusBadge, Button, EmptyState } from '../../components/UI.jsx'

export default function PaymentsRefunds() {
  const { bookings, users, refundBooking } = useApp()
  const customerName = (id) => users.find((u) => u.id === id)?.name || 'Customer'
  const paid = bookings.filter((b) => b.paymentStatus === 'Paid')
  const refunded = bookings.filter((b) => b.paymentStatus === 'Refunded')
  const totalRevenue = paid.reduce((s, b) => s + b.amount, 0)
  const totalRefunded = refunded.reduce((s, b) => s + b.amount, 0)

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Payments & refunds</h1>
      <p className="text-navy-500 text-sm mb-6">Monitor Razorpay transactions and process refunds.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={Wallet} label="Gross revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} accent="teal" />
        <StatCard icon={RotateCcw} label="Refunded" value={`₹${totalRefunded.toLocaleString('en-IN')}`} accent="amber" />
        <StatCard icon={Wallet} label="Net revenue" value={`₹${(totalRevenue - totalRefunded).toLocaleString('en-IN')}`} accent="navy" />
      </div>

      {bookings.filter((b) => b.paymentStatus !== 'Pending').length === 0 ? (
        <EmptyState title="No transactions yet" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-navy-400 text-xs uppercase tracking-wide border-b border-navy-100">
                <th className="px-5 py-3 font-semibold">Booking</th>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Amount</th>
                <th className="px-5 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {bookings.filter((b) => b.paymentStatus !== 'Pending').map((b) => (
                <tr key={b.id}>
                  <td className="px-5 py-3.5 font-mono text-xs text-navy-600">{b.id}</td>
                  <td className="px-5 py-3.5 text-ink">{customerName(b.customerId)}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={b.paymentStatus} /></td>
                  <td className="px-5 py-3.5 text-right font-semibold text-ink">₹{b.amount.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-3.5 text-right">
                    {b.paymentStatus === 'Paid' && (
                      <Button variant="ghost" onClick={() => refundBooking(b.id)}>Issue refund</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
