import React from 'react'
import { Link } from 'react-router-dom'
import { Truck, Package, ShieldCheck, MapPin, Users, Building2, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'

const roles = [
  {
    role: 'customer',
    icon: Users,
    title: 'I need to move',
    body: 'Search services, book a mover, track your shipment and pay securely.',
  },
  {
    role: 'provider',
    icon: Truck,
    title: "I'm a transporter",
    body: 'List your services, manage vehicles and bookings, and track your earnings.',
  },
  {
    role: 'admin',
    icon: Building2,
    title: 'Platform admin',
    body: 'Oversee users, bookings, payments, disputes and generate reports.',
  },
]

export default function Landing() {
  const { currentUser } = useApp()

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-navy-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-navy-800 rounded-md p-1.5">
              <Truck size={18} className="text-amber-500" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-navy-900">ShiftBox</span>
          </div>
          {currentUser ? (
            <Link to={`/${currentUser.role}`} className="text-sm font-semibold text-navy-700 hover:text-navy-900 flex items-center gap-1">
              Go to dashboard <ArrowRight size={15} />
            </Link>
          ) : (
            <Link to="/login" className="text-sm font-semibold text-navy-700 hover:text-navy-900">
              Log in
            </Link>
          )}
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="badge bg-amber-50 text-amber-700 border border-amber-200 mb-5">Packers & Movers, tracked end to end</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy-900 leading-[1.1] tracking-tight">
            Every move,<br /> mapped from<br /><span className="text-amber-500">doorstep to doorstep.</span>
          </h1>
          <p className="mt-5 text-navy-500 text-base max-w-md leading-relaxed">
            ShiftBox connects customers with verified packers &amp; movers — book in minutes, pay securely,
            and follow your shipment on a live route timeline until it's delivered.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login?role=customer">
              <button className="rounded-lg bg-navy-800 text-white px-5 py-3 text-sm font-semibold hover:bg-navy-900 transition-colors">
                Book a move
              </button>
            </Link>
            <Link to="/login?role=provider">
              <button className="rounded-lg border border-navy-200 text-navy-700 px-5 py-3 text-sm font-semibold hover:bg-navy-50 transition-colors">
                Register as a transporter
              </button>
            </Link>
          </div>
        </div>

        <div className="card p-6 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-5">
            <span className="font-mono text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded">BK-10245</span>
            <span className="badge bg-teal-50 text-teal-700 border border-teal-200 ml-auto">In Transit</span>
          </div>
          <div className="relative pl-2">
            <div className="absolute left-[15px] top-2 bottom-2 route-line" />
            <ul className="space-y-5">
              {[
                { l: 'Booking Confirmed', d: true },
                { l: 'Packed', d: true },
                { l: 'In Transit', d: true, current: true },
                { l: 'Delivered', d: false },
              ].map((s) => (
                <li key={s.l} className="flex items-center gap-4 relative">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 z-10 ${s.d ? 'bg-teal-500 border-teal-500 text-white' : 'bg-white border-navy-200 text-navy-300'}`}>
                    {s.d ? <Package size={14} /> : <MapPin size={14} />}
                  </div>
                  <span className={`text-sm font-semibold ${s.d ? 'text-ink' : 'text-navy-400'}`}>{s.l}</span>
                  {s.current && <span className="badge bg-amber-50 text-amber-700 border border-amber-200 ml-auto">Now</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex items-center gap-2 mb-8">
          <ShieldCheck size={18} className="text-navy-500" />
          <h2 className="font-display font-semibold text-xl text-navy-900">Choose how you'll use ShiftBox</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {roles.map((r) => (
            <Link
              key={r.role}
              to={`/login?role=${r.role}`}
              className="card p-6 hover:shadow-md hover:border-navy-300 transition-all group"
            >
              <div className="bg-navy-50 group-hover:bg-amber-50 transition-colors w-11 h-11 rounded-lg flex items-center justify-center mb-4">
                <r.icon size={20} className="text-navy-700" />
              </div>
              <p className="font-display font-semibold text-ink">{r.title}</p>
              <p className="text-sm text-navy-500 mt-1.5 leading-relaxed">{r.body}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-700 mt-4 group-hover:gap-2 transition-all">
                Continue <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-navy-100 py-6">
        <div className="max-w-6xl mx-auto px-6 text-xs text-navy-400 flex items-center justify-between">
          <span>© 2026 ShiftBox Packers & Movers Management System</span>
          <span className="font-mono">demo build — no real payments processed</span>
        </div>
      </footer>
    </div>
  )
}
