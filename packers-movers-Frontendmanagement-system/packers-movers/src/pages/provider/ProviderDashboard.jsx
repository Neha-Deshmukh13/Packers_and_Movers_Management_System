import React from 'react'
import { Link } from 'react-router-dom'
import { PackageCheck, Wallet, Truck as TruckIcon, Star, ArrowRight, PlusCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatCard, StatusBadge } from '../../components/UI.jsx'

export default function ProviderDashboard() {
  const { currentUser, bookings, services, vehicles } = useApp()
  const myBookings = bookings.filter((b) => b.providerId === currentUser.id)
  const pending = myBookings.filter((b) => b.status === 'Pending')
  const earnings = myBookings.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.amount, 0)

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Welcome back, {currentUser.name}</h1>
          <p className="text-navy-500 text-sm mt-1">Here's how your fleet is performing.</p>
        </div>
        <Link to="/provider/services">
          <button className="rounded-lg bg-amber-500 text-navy-900 px-4 py-2.5 text-sm font-semibold hover:bg-amber-600 transition-colors flex items-center gap-2">
            <PlusCircle size={16} /> List a service
          </button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={PackageCheck} label="Total bookings" value={myBookings.length} accent="navy" sub={`${pending.length} pending`} />
        <StatCard icon={Wallet} label="Total earnings" value={`₹${earnings.toLocaleString('en-IN')}`} accent="amber" />
        <StatCard icon={TruckIcon} label="Fleet vehicles" value={vehicles.filter((v) => v.providerId === currentUser.id).length} accent="teal" />
        <StatCard icon={Star} label="Listed services" value={services.filter((s) => s.providerId === currentUser.id).length} accent="navy" />
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-ink">Bookings needing attention</h2>
          <Link to="/provider/bookings" className="text-sm font-semibold text-navy-700 hover:text-navy-900 flex items-center gap-1">
            Manage all <ArrowRight size={14} />
          </Link>
        </div>
        {pending.length === 0 ? (
          <p className="text-sm text-navy-500 py-8 text-center">No pending bookings right now.</p>
        ) : (
          <div className="divide-y divide-navy-100">
            {pending.map((b) => (
              <div key={b.id} className="py-3.5 flex items-center gap-4">
                <span className="font-mono text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded shrink-0">{b.id}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">{b.fromAddress} → {b.toAddress}</p>
                  <p className="text-xs text-navy-400">{b.date}</p>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
