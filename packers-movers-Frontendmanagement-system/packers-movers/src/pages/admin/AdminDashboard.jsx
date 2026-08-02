import React from 'react'
import { Users, Package, Wallet, ShieldAlert, TrendingUp } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatCard, StatusBadge } from '../../components/UI.jsx'

export default function AdminDashboard() {
  const { users, bookings, disputes, services } = useApp()
  const revenue = bookings.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.amount, 0)
  const openDisputes = disputes.filter((d) => d.status !== 'Resolved' && d.status !== 'Rejected')
  const customers = users.filter((u) => u.role === 'customer')
  const providers = users.filter((u) => u.role === 'provider')

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Platform overview</h1>
      <p className="text-navy-500 text-sm mb-6">Health of the marketplace at a glance.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Wallet} label="Gross revenue" value={`₹${revenue.toLocaleString('en-IN')}`} accent="amber" />
        <StatCard icon={Package} label="Total bookings" value={bookings.length} accent="navy" />
        <StatCard icon={Users} label="Customers / Providers" value={`${customers.length} / ${providers.length}`} accent="teal" />
        <StatCard icon={ShieldAlert} label="Open disputes" value={openDisputes.length} accent="navy" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-display font-semibold text-ink mb-4 flex items-center gap-2"><TrendingUp size={17} /> Recent bookings</h2>
          <div className="divide-y divide-navy-100">
            {bookings.slice(0, 5).map((b) => (
              <div key={b.id} className="py-3 flex items-center gap-3">
                <span className="font-mono text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded shrink-0">{b.id}</span>
                <p className="text-sm text-ink flex-1 truncate">{b.fromAddress} → {b.toAddress}</p>
                <StatusBadge status={b.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-display font-semibold text-ink mb-4 flex items-center gap-2"><ShieldAlert size={17} /> Active disputes</h2>
          {openDisputes.length === 0 ? (
            <p className="text-sm text-navy-500 py-6 text-center">No open disputes. 🎉</p>
          ) : (
            <div className="divide-y divide-navy-100">
              {openDisputes.map((d) => (
                <div key={d.id} className="py-3 flex items-center gap-3">
                  <span className="font-mono text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded shrink-0">{d.id}</span>
                  <p className="text-sm text-ink flex-1 truncate">{d.subject}</p>
                  <StatusBadge status={d.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card p-5 mt-6">
        <h2 className="font-display font-semibold text-ink mb-1">Top services</h2>
        <p className="text-xs text-navy-400 mb-4">By customer rating</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {[...services].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3).map((s) => (
            <div key={s.id} className="rounded-lg border border-navy-100 p-3">
              <p className="text-sm font-semibold text-ink">{s.name}</p>
              <p className="text-xs text-navy-500 mt-1">★ {s.rating} · {s.reviews} reviews</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
