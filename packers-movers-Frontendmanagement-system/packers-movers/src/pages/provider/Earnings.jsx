import React from 'react'
import { Wallet, TrendingUp, Receipt } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatCard, StatusBadge, EmptyState } from '../../components/UI.jsx'

export default function Earnings() {
  const { currentUser, bookings, services } = useApp()
  const mine = bookings.filter((b) => b.providerId === currentUser.id)
  const paid = mine.filter((b) => b.paymentStatus === 'Paid')
  const total = paid.reduce((s, b) => s + b.amount, 0)
  const thisMonth = paid
    .filter((b) => new Date(b.date).getMonth() === new Date().getMonth())
    .reduce((s, b) => s + b.amount, 0)
  const avg = paid.length ? Math.round(total / paid.length) : 0
  const serviceName = (id) => services.find((s) => s.id === id)?.name || 'Service'

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Earnings</h1>
      <p className="text-navy-500 text-sm mb-6">A summary of payments received across your bookings.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={Wallet} label="Total earnings" value={`₹${total.toLocaleString('en-IN')}`} accent="amber" />
        <StatCard icon={TrendingUp} label="This month" value={`₹${thisMonth.toLocaleString('en-IN')}`} accent="teal" />
        <StatCard icon={Receipt} label="Avg. booking value" value={`₹${avg.toLocaleString('en-IN')}`} accent="navy" />
      </div>

      <div className="card overflow-x-auto">
        <div className="px-5 py-4 border-b border-navy-100">
          <h2 className="font-display font-semibold text-ink">Payment history</h2>
        </div>
        {paid.length === 0 ? (
          <EmptyState title="No payments received yet" body="Completed and paid bookings will appear here." />
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-navy-400 text-xs uppercase tracking-wide border-b border-navy-100">
                <th className="px-5 py-3 font-semibold">Booking</th>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {paid.map((b) => (
                <tr key={b.id}>
                  <td className="px-5 py-3.5 font-mono text-xs text-navy-600">{b.id}</td>
                  <td className="px-5 py-3.5 text-ink">{serviceName(b.serviceId)}</td>
                  <td className="px-5 py-3.5 text-navy-500">{b.date}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={b.status} /></td>
                  <td className="px-5 py-3.5 text-right font-semibold text-ink">₹{b.amount.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
