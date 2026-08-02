import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatusBadge, inputCls, EmptyState } from '../../components/UI.jsx'

export default function ManageBookings() {
  const { bookings, users, services } = useApp()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')

  const customerName = (id) => users.find((u) => u.id === id)?.name || 'Customer'
  const providerName = (id) => users.find((u) => u.id === id)?.name || 'Provider'
  const serviceName = (id) => services.find((s) => s.id === id)?.name || 'Service'

  const filtered = bookings.filter((b) => {
    const text = `${b.id} ${customerName(b.customerId)} ${providerName(b.providerId)}`.toLowerCase()
    const matchesQuery = text.includes(query.toLowerCase())
    const matchesStatus = status === 'all' || b.status === status
    return matchesQuery && matchesStatus
  })

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage bookings</h1>
      <p className="text-navy-500 text-sm mb-6">Platform-wide visibility into every booking.</p>

      <div className="card p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
          <input className={`${inputCls} pl-9`} placeholder="Search by booking ID, customer or provider" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className={`${inputCls} sm:w-52`} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No bookings match your filters" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-navy-400 text-xs uppercase tracking-wide border-b border-navy-100">
                <th className="px-5 py-3 font-semibold">Booking</th>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Provider</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Payment</th>
                <th className="px-5 py-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td className="px-5 py-3.5 font-mono text-xs text-navy-600">{b.id}</td>
                  <td className="px-5 py-3.5 text-ink">{serviceName(b.serviceId)}</td>
                  <td className="px-5 py-3.5 text-navy-600">{customerName(b.customerId)}</td>
                  <td className="px-5 py-3.5 text-navy-600">{providerName(b.providerId)}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={b.status} /></td>
                  <td className="px-5 py-3.5"><StatusBadge status={b.paymentStatus} /></td>
                  <td className="px-5 py-3.5 text-right font-semibold text-ink">₹{b.amount.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
