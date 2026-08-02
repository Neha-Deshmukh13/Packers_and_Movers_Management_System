import React, { useMemo, useState } from 'react'
import { Search, Star, Clock, MapPin, Truck } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Field, inputCls, Button, Modal, EmptyState } from '../../components/UI.jsx'

export default function Services() {
  const { services, categories, users, createBooking, makePayment } = useApp()
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [bookingService, setBookingService] = useState(null)
  const [confirmedBooking, setConfirmedBooking] = useState(null)
  const [form, setForm] = useState({ fromAddress: '', toAddress: '', date: '' })

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchesQuery = (s.name + s.description).toLowerCase().includes(query.toLowerCase())
      const matchesCategory = categoryId === 'all' || s.categoryId === categoryId
      return matchesQuery && matchesCategory
    })
  }, [services, query, categoryId])

  const providerName = (id) => users.find((u) => u.id === id)?.name || 'Provider'
  const categoryName = (id) => categories.find((c) => c.id === id)?.name || ''

  const openBooking = (service) => {
    setBookingService(service)
    setForm({ fromAddress: '', toAddress: '', date: '' })
  }

  const submitBooking = (e) => {
    e.preventDefault()
    const booking = createBooking({ serviceId: bookingService.id, ...form })
    setBookingService(null)
    setConfirmedBooking(booking)
  }

  const payNow = () => {
    makePayment(confirmedBooking.id, 'Razorpay')
    setConfirmedBooking(null)
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Search & book a service</h1>
      <p className="text-navy-500 text-sm mb-6">Compare verified packers & movers and book in a few clicks.</p>

      <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
          <input
            className={`${inputCls} pl-9`}
            placeholder="Search services e.g. 2 BHK, office, car carrier"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select className={`${inputCls} sm:w-64`} value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="all">All categories</option>
          {categories.filter((c) => c.active).map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No services match your search" body="Try a different keyword or category." icon={Search} />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((s) => (
            <div key={s.id} className="card p-5 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="badge bg-navy-50 text-navy-600 border border-navy-100 mb-2">{categoryName(s.categoryId)}</span>
                  <p className="font-display font-semibold text-ink">{s.name}</p>
                  <p className="text-xs text-navy-400 mt-0.5 flex items-center gap-1"><Truck size={12} /> {providerName(s.providerId)}</p>
                </div>
                <p className="font-display font-bold text-navy-800 text-lg whitespace-nowrap">₹{s.price.toLocaleString('en-IN')}</p>
              </div>
              <p className="text-sm text-navy-500 mt-3 leading-relaxed flex-1">{s.description}</p>
              <div className="flex items-center gap-4 mt-4 text-xs text-navy-500">
                <span className="flex items-center gap-1"><Star size={13} className="text-amber-500 fill-amber-500" /> {s.rating || 'New'} {s.reviews ? `(${s.reviews})` : ''}</span>
                <span className="flex items-center gap-1"><Clock size={13} /> {s.duration}</span>
              </div>
              <Button variant="amber" className="mt-4 w-full" onClick={() => openBooking(s)}>Book this service</Button>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!bookingService} onClose={() => setBookingService(null)} title="Create booking">
        {bookingService && (
          <form onSubmit={submitBooking}>
            <div className="rounded-lg bg-navy-50 p-3 mb-4">
              <p className="text-sm font-semibold text-ink">{bookingService.name}</p>
              <p className="text-xs text-navy-500">₹{bookingService.price.toLocaleString('en-IN')} · {bookingService.duration}</p>
            </div>
            <Field label="Pickup address">
              <input required className={inputCls} value={form.fromAddress} onChange={(e) => setForm({ ...form, fromAddress: e.target.value })} placeholder="e.g. Kothrud, Pune" />
            </Field>
            <Field label="Drop address">
              <input required className={inputCls} value={form.toAddress} onChange={(e) => setForm({ ...form, toAddress: e.target.value })} placeholder="e.g. Baner, Pune" />
            </Field>
            <Field label="Preferred date">
              <input required type="date" className={inputCls} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </Field>
            <Button type="submit" variant="amber" className="w-full">Confirm booking</Button>
          </form>
        )}
      </Modal>

      <Modal open={!!confirmedBooking} onClose={() => setConfirmedBooking(null)} title="Booking created">
        {confirmedBooking && (
          <div>
            <div className="rounded-lg bg-teal-50 border border-teal-200 p-4 mb-4 flex items-center gap-3">
              <MapPin size={20} className="text-teal-600" />
              <div>
                <p className="text-sm font-semibold text-ink">{confirmedBooking.id} is pending payment</p>
                <p className="text-xs text-navy-500">Pay now via Razorpay to confirm your slot.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setConfirmedBooking(null)}>Pay later</Button>
              <Button variant="amber" className="flex-1" onClick={payNow}>Pay ₹{confirmedBooking.amount.toLocaleString('en-IN')} now</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
