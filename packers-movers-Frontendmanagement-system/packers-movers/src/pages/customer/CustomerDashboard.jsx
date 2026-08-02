import React from 'react'
import { Link } from 'react-router-dom'
import { Package, Wallet, Clock, Star, ArrowRight, Search } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatCard, StatusBadge } from '../../components/UI.jsx'

export default function CustomerDashboard() {
  const { currentUser, bookings, services } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const active = myBookings.filter((b) => b.status !== 'Completed' && b.status !== 'Cancelled')
  const completed = myBookings.filter((b) => b.status === 'Completed')
  const totalSpent = myBookings.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.amount, 0)

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Hi, {currentUser.name.split(' ')[0]} 👋</h1>
          <p className="text-navy-500 text-sm mt-1">Here's what's happening with your moves.</p>
        </div>
        <Link to="/customer/services">
          <button className="rounded-lg bg-amber-500 text-navy-900 px-4 py-2.5 text-sm font-semibold hover:bg-amber-600 transition-colors flex items-center gap-2">
            <Search size={16} /> Find a mover
          </button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Package} label="Active bookings" value={active.length} accent="navy" />
        <StatCard icon={Clock} label="Completed moves" value={completed.length} accent="teal" />
        <StatCard icon={Wallet} label="Total spent" value={`₹${totalSpent.toLocaleString('en-IN')}`} accent="amber" />
        <StatCard icon={Star} label="Services available" value={services.length} accent="navy" />
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-ink">Recent bookings</h2>
          <Link to="/customer/bookings" className="text-sm font-semibold text-navy-700 hover:text-navy-900 flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {myBookings.length === 0 ? (
          <p className="text-sm text-navy-500 py-8 text-center">No bookings yet — find a mover to get started.</p>
        ) : (
          <div className="divide-y divide-navy-100">
            {myBookings.slice(0, 4).map((b) => (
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
