import React from 'react'
import { BarChart3, Download } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatCard, Button } from '../../components/UI.jsx'

export default function Reports() {
  const { bookings, categories, services, users, disputes } = useApp()

  const revenue = bookings.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.amount, 0)
  const byCategory = categories.map((c) => {
    const svcIds = services.filter((s) => s.categoryId === c.id).map((s) => s.id)
    const catBookings = bookings.filter((b) => svcIds.includes(b.serviceId))
    return { name: c.name, count: catBookings.length, revenue: catBookings.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.amount, 0) }
  })
  const maxCount = Math.max(1, ...byCategory.map((c) => c.count))

  const statusCounts = ['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => ({
    status: s,
    count: bookings.filter((b) => b.status === s).length,
  }))
  const maxStatus = Math.max(1, ...statusCounts.map((s) => s.count))

  const providers = users.filter((u) => u.role === 'provider')
  const topProviders = providers
    .map((p) => ({
      name: p.name,
      revenue: bookings.filter((b) => b.providerId === p.id && b.paymentStatus === 'Paid').reduce((s, b) => s + b.amount, 0),
      bookings: bookings.filter((b) => b.providerId === p.id).length,
    }))
    .sort((a, b) => b.revenue - a.revenue)

  const handleExport = () => {
    const rows = [
      ['Booking ID', 'Status', 'Payment Status', 'Amount'],
      ...bookings.map((b) => [b.id, b.status, b.paymentStatus, b.amount]),
    ]
    const csv = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'shiftbox-bookings-report.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1 flex-wrap gap-3">
        <h1 className="font-display text-2xl font-bold text-ink">Reports & analytics</h1>
        <Button variant="ghost" onClick={handleExport}><Download size={15} /> Export bookings CSV</Button>
      </div>
      <p className="text-navy-500 text-sm mb-6">Platform performance summary, generated live from current data.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={BarChart3} label="Total revenue" value={`₹${revenue.toLocaleString('en-IN')}`} accent="amber" />
        <StatCard icon={BarChart3} label="Total bookings" value={bookings.length} accent="navy" />
        <StatCard icon={BarChart3} label="Open disputes" value={disputes.filter((d) => d.status !== 'Resolved' && d.status !== 'Rejected').length} accent="teal" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-5">
          <h2 className="font-display font-semibold text-ink mb-4">Bookings by category</h2>
          <div className="space-y-3">
            {byCategory.map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-xs text-navy-500 mb-1">
                  <span>{c.name}</span>
                  <span>{c.count} bookings · ₹{c.revenue.toLocaleString('en-IN')}</span>
                </div>
                <div className="h-2.5 rounded-full bg-navy-50 overflow-hidden">
                  <div className="h-full bg-navy-700 rounded-full" style={{ width: `${(c.count / maxCount) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-display font-semibold text-ink mb-4">Bookings by status</h2>
          <div className="space-y-3">
            {statusCounts.map((s) => (
              <div key={s.status}>
                <div className="flex justify-between text-xs text-navy-500 mb-1">
                  <span>{s.status}</span>
                  <span>{s.count}</span>
                </div>
                <div className="h-2.5 rounded-full bg-navy-50 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(s.count / maxStatus) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <div className="px-5 py-4 border-b border-navy-100">
          <h2 className="font-display font-semibold text-ink">Provider leaderboard</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-navy-400 text-xs uppercase tracking-wide border-b border-navy-100">
              <th className="px-5 py-3 font-semibold">Provider</th>
              <th className="px-5 py-3 font-semibold">Bookings</th>
              <th className="px-5 py-3 font-semibold text-right">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100">
            {topProviders.map((p) => (
              <tr key={p.name}>
                <td className="px-5 py-3.5 font-medium text-ink">{p.name}</td>
                <td className="px-5 py-3.5 text-navy-600">{p.bookings}</td>
                <td className="px-5 py-3.5 text-right font-semibold text-ink">₹{p.revenue.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
