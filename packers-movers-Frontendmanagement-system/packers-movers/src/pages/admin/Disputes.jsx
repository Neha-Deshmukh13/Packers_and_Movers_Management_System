import React, { useState } from 'react'
import { ShieldAlert } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatusBadge, Modal, Field, inputCls, Button, EmptyState } from '../../components/UI.jsx'

export default function ManageDisputes() {
  const { disputes, users, bookings, resolveDispute } = useApp()
  const [modal, setModal] = useState(null)
  const [note, setNote] = useState('')

  const customerName = (id) => users.find((u) => u.id === id)?.name || 'Customer'
  const providerName = (id) => users.find((u) => u.id === id)?.name || 'Provider'

  const submit = (status) => {
    resolveDispute(modal.id, status, note)
    setModal(null)
    setNote('')
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage disputes</h1>
      <p className="text-navy-500 text-sm mb-6">Review and resolve disputes raised by customers.</p>

      {disputes.length === 0 ? (
        <EmptyState title="No disputes raised" icon={ShieldAlert} />
      ) : (
        <div className="space-y-4">
          {disputes.map((d) => (
            <div key={d.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded">{d.id}</span>
                    <StatusBadge status={d.status} />
                  </div>
                  <p className="text-sm font-semibold text-ink">{d.subject}</p>
                  <p className="text-xs text-navy-500 mt-0.5">
                    Booking {d.bookingId} · {customerName(d.customerId)} vs {providerName(d.providerId)} · {d.date}
                  </p>
                </div>
              </div>
              <p className="text-sm text-navy-600 mt-2 leading-relaxed">{d.description}</p>
              {d.resolutionNote && (
                <div className="rounded-lg bg-navy-50 p-3 mt-3 text-sm text-navy-600">
                  <span className="font-semibold text-navy-800">Resolution note: </span>{d.resolutionNote}
                </div>
              )}
              {(d.status === 'Open' || d.status === 'Under Review') && (
                <div className="flex gap-2 mt-4">
                  {d.status === 'Open' && (
                    <Button variant="subtle" onClick={() => resolveDispute(d.id, 'Under Review', d.resolutionNote)}>Mark under review</Button>
                  )}
                  <Button variant="amber" onClick={() => setModal(d)}>Resolve dispute</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal open={!!modal} onClose={() => setModal(null)} title="Resolve dispute">
        {modal && (
          <div>
            <Field label="Resolution note">
              <textarea className={inputCls} rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Explain the outcome and any refund/action taken" />
            </Field>
            <div className="flex gap-3">
              <Button variant="danger" className="flex-1" onClick={() => submit('Rejected')}>Reject</Button>
              <Button variant="amber" className="flex-1" onClick={() => submit('Resolved')}>Mark resolved</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
