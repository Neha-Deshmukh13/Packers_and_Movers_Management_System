import React from 'react'
import { CalendarCheck2 } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'

const days = [
  { key: 'mon', label: 'Monday' },
  { key: 'tue', label: 'Tuesday' },
  { key: 'wed', label: 'Wednesday' },
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' },
  { key: 'sat', label: 'Saturday' },
  { key: 'sun', label: 'Sunday' },
]

export default function Availability() {
  const { currentUser, availability, setProviderAvailability } = useApp()
  const mine = availability[currentUser.id] || {}

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage availability</h1>
      <p className="text-navy-500 text-sm mb-6">Toggle the days you're available to accept new bookings.</p>

      <div className="card p-2 max-w-lg">
        {days.map((d, i) => (
          <div key={d.key} className={`flex items-center justify-between px-4 py-3.5 ${i !== days.length - 1 ? 'border-b border-navy-100' : ''}`}>
            <div className="flex items-center gap-3">
              <CalendarCheck2 size={16} className="text-navy-400" />
              <span className="text-sm font-medium text-ink">{d.label}</span>
            </div>
            <button
              onClick={() => setProviderAvailability(currentUser.id, d.key, !mine[d.key])}
              className={`relative h-6 w-11 rounded-full transition-colors ${mine[d.key] ? 'bg-teal-500' : 'bg-navy-200'}`}
              aria-label={`Toggle ${d.label}`}
            >
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${mine[d.key] ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>
        ))}
      </div>
      <p className="text-xs text-navy-400 mt-3 max-w-lg">Customers will only see your service as bookable on the days you mark available.</p>
    </div>
  )
}
