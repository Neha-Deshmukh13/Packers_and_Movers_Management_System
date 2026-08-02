import React, { useState } from 'react'
import { CreditCard, Navigation, CheckCircle2, Package } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatusBadge, Modal, Button, EmptyState } from '../../components/UI.jsx'
import TrackingTimeline from '../../components/TrackingTimeline.jsx'

const TABS = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled']

export default function ManageBookings() {
  const { currentUser, bookings, services, users, updateBookingStatus, updateShipmentStatus, processPayment } = useApp()
  const mine = bookings.filter((b) => b.providerId === currentUser.id)

  const [tab, setTab] = useState('All')
  const [modal, setModal] = useState(null)

  const visible = tab === 'All' ? mine : mine.filter((b) => b.status === tab)
  const serviceName = (id) => services.find((s) => s.id === id)?.name || 'Service'
  const customerName = (id) => users.find((u) => u.id === id)?.name || 'Customer'

  const nextStep = (booking) => booking.trackingSteps.find((s) => !s.done)

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage bookings</h1>
      <p className="text-navy-500 text-sm mb-5">Accept requests, process payments, and update shipment status.</p>

      <div className="flex gap-1.5 mb-5 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              tab === t ? 'bg-navy-800 text-white' : 'bg-white text-navy-600 border border-navy-200 hover:bg-navy-50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState title="No bookings here" icon={Package} />
      ) : (
        <div className="space-y-4">
          {visible.map((b) => {
            const upcoming = nextStep(b)
            return (
              <div key={b.id} className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded">{b.id}</span>
                      <StatusBadge status={b.status} />
                      <StatusBadge status={b.paymentStatus} />
                    </div>
                    <p className="text-sm font-semibold text-ink">{serviceName(b.serviceId)} — {customerName(b.customerId)}</p>
                    <p className="text-xs text-navy-500 mt-0.5">{b.fromAddress} → {b.toAddress} · {b.date}</p>
                  </div>
                  <p className="font-display font-bold text-navy-800 text-lg">₹{b.amount.toLocaleString('en-IN')}</p>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {b.status === 'Pending' && (
                    <Button variant="amber" onClick={() => updateBookingStatus(b.id, 'Confirmed')}>
                      <CheckCircle2 size={15} /> Accept booking
                    </Button>
                  )}
                  {b.status === 'Confirmed' && (
                    <Button variant="subtle" onClick={() => updateBookingStatus(b.id, 'Completed')}>
                      <CheckCircle2 size={15} /> Mark completed
                    </Button>
                  )}
                  {b.paymentStatus === 'Pending' && b.status !== 'Cancelled' && (
                    <Button variant="ghost" onClick={() => processPayment(b.id)}>
                      <CreditCard size={15} /> Process payment
                    </Button>
                  )}
                  {upcoming && b.status !== 'Cancelled' && (
                    <Button variant="ghost" onClick={() => updateShipmentStatus(b.id, upcoming.label)}>
                      <Navigation size={15} /> Mark "{upcoming.label}"
                    </Button>
                  )}
                  <Button variant="ghost" onClick={() => setModal(b)}>View timeline</Button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={!!modal} onClose={() => setModal(null)} title="Shipment timeline" wide>
        {modal && <TrackingTimeline steps={modal.trackingSteps} trackingId={modal.id} />}
      </Modal>
    </div>
  )
}
