import React, { useState } from 'react'
import { CreditCard, XCircle, MapPinned, MessageSquarePlus, ShieldAlert, Package } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatusBadge, Modal, Field, inputCls, Button, EmptyState } from '../../components/UI.jsx'
import TrackingTimeline from '../../components/TrackingTimeline.jsx'

const TABS = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled']

export default function MyBookings() {
  const { currentUser, bookings, services, makePayment, cancelBooking, submitFeedback, raiseDispute, feedback } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)

  const [tab, setTab] = useState('All')
  const [modal, setModal] = useState(null) // { type, booking }
  const [payMethod, setPayMethod] = useState('Razorpay')
  const [cancelReason, setCancelReason] = useState('')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [disputeForm, setDisputeForm] = useState({ subject: '', description: '' })

  const visible = tab === 'All' ? myBookings : myBookings.filter((b) => b.status === tab)
  const serviceName = (id) => services.find((s) => s.id === id)?.name || 'Service'
  const hasFeedback = (bookingId) => feedback.some((f) => f.bookingId === bookingId)

  const closeModal = () => {
    setModal(null)
    setCancelReason('')
    setRating(5)
    setComment('')
    setDisputeForm({ subject: '', description: '' })
  }

  const handlePay = () => {
    makePayment(modal.booking.id, payMethod)
    closeModal()
  }
  const handleCancel = () => {
    cancelBooking(modal.booking.id, cancelReason)
    closeModal()
  }
  const handleFeedback = (e) => {
    e.preventDefault()
    submitFeedback({ bookingId: modal.booking.id, rating, comment })
    closeModal()
  }
  const handleDispute = (e) => {
    e.preventDefault()
    raiseDispute({ bookingId: modal.booking.id, ...disputeForm })
    closeModal()
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">My bookings</h1>
      <p className="text-navy-500 text-sm mb-5">Track, pay, cancel, or leave feedback on your moves.</p>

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
        <EmptyState title="No bookings here" body="Bookings you make will show up in this list." icon={Package} />
      ) : (
        <div className="space-y-4">
          {visible.map((b) => (
            <div key={b.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded">{b.id}</span>
                    <StatusBadge status={b.status} />
                    <StatusBadge status={b.paymentStatus} />
                  </div>
                  <p className="text-sm font-semibold text-ink">{serviceName(b.serviceId)}</p>
                  <p className="text-xs text-navy-500 mt-0.5">{b.fromAddress} → {b.toAddress} · {b.date}</p>
                </div>
                <p className="font-display font-bold text-navy-800 text-lg">₹{b.amount.toLocaleString('en-IN')}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-3">
                {b.paymentStatus === 'Pending' && b.status !== 'Cancelled' && (
                  <Button variant="amber" onClick={() => setModal({ type: 'pay', booking: b })}>
                    <CreditCard size={15} /> Make payment
                  </Button>
                )}
                <Button variant="ghost" onClick={() => setModal({ type: 'track', booking: b })}>
                  <MapPinned size={15} /> Track shipment
                </Button>
                {(b.status === 'Pending' || b.status === 'Confirmed') && (
                  <Button variant="ghost" onClick={() => setModal({ type: 'cancel', booking: b })}>
                    <XCircle size={15} /> Cancel booking
                  </Button>
                )}
                {b.status === 'Completed' && !hasFeedback(b.id) && (
                  <Button variant="ghost" onClick={() => setModal({ type: 'feedback', booking: b })}>
                    <MessageSquarePlus size={15} /> Submit feedback
                  </Button>
                )}
                {b.status !== 'Cancelled' && (
                  <Button variant="ghost" onClick={() => setModal({ type: 'dispute', booking: b })}>
                    <ShieldAlert size={15} /> Raise dispute
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Payment modal */}
      <Modal open={modal?.type === 'pay'} onClose={closeModal} title="Make payment">
        {modal?.booking && (
          <div>
            <div className="rounded-lg bg-navy-50 p-4 mb-4 flex items-center justify-between">
              <span className="text-sm text-navy-600">Amount payable</span>
              <span className="font-display font-bold text-lg text-ink">₹{modal.booking.amount.toLocaleString('en-IN')}</span>
            </div>
            <Field label="Payment method">
              <select className={inputCls} value={payMethod} onChange={(e) => setPayMethod(e.target.value)}>
                <option>Razorpay</option>
                <option>UPI</option>
                <option>Credit / Debit Card</option>
                <option>Net Banking</option>
              </select>
            </Field>
            <Button variant="amber" className="w-full" onClick={handlePay}>Pay ₹{modal.booking.amount.toLocaleString('en-IN')}</Button>
            <p className="text-xs text-navy-400 mt-3 text-center">Secured by Razorpay Payment Gateway. A receipt will be sent via Email/SMS.</p>
          </div>
        )}
      </Modal>

      {/* Track modal */}
      <Modal open={modal?.type === 'track'} onClose={closeModal} title="Shipment tracking" wide>
        {modal?.booking && <TrackingTimeline steps={modal.booking.trackingSteps} trackingId={modal.booking.id} />}
      </Modal>

      {/* Cancel modal */}
      <Modal open={modal?.type === 'cancel'} onClose={closeModal} title="Cancel booking">
        {modal?.booking && (
          <div>
            <p className="text-sm text-navy-500 mb-4">Cancelling {modal.booking.id} may be subject to the provider's cancellation policy.</p>
            <Field label="Reason for cancellation">
              <textarea className={inputCls} rows={3} value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} placeholder="Let us know why you're cancelling" />
            </Field>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={closeModal}>Keep booking</Button>
              <Button variant="danger" className="flex-1" onClick={handleCancel}>Confirm cancellation</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Feedback modal */}
      <Modal open={modal?.type === 'feedback'} onClose={closeModal} title="Submit feedback">
        {modal?.booking && (
          <form onSubmit={handleFeedback}>
            <Field label="Rating">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} onClick={() => setRating(n)} className="text-2xl leading-none">
                    <span className={n <= rating ? 'text-amber-500' : 'text-navy-200'}>★</span>
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Your feedback">
              <textarea required className={inputCls} rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="How was your moving experience?" />
            </Field>
            <Button type="submit" variant="amber" className="w-full">Submit feedback</Button>
          </form>
        )}
      </Modal>

      {/* Dispute modal */}
      <Modal open={modal?.type === 'dispute'} onClose={closeModal} title="Raise a dispute">
        {modal?.booking && (
          <form onSubmit={handleDispute}>
            <Field label="Subject">
              <input required className={inputCls} value={disputeForm.subject} onChange={(e) => setDisputeForm({ ...disputeForm, subject: e.target.value })} placeholder="e.g. Damaged item during transit" />
            </Field>
            <Field label="Description">
              <textarea required className={inputCls} rows={4} value={disputeForm.description} onChange={(e) => setDisputeForm({ ...disputeForm, description: e.target.value })} placeholder="Describe the issue in detail" />
            </Field>
            <Button type="submit" variant="danger" className="w-full">Submit dispute</Button>
          </form>
        )}
      </Modal>
    </div>
  )
}
