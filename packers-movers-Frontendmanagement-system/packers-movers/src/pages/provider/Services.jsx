import React, { useState } from 'react'
import { PlusCircle, Pencil, Trash2, Star } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Field, inputCls, Button, Modal, EmptyState } from '../../components/UI.jsx'

const emptyForm = { name: '', categoryId: '', description: '', price: '', duration: '' }

export default function ManageServices() {
  const { currentUser, services, categories, addService, updateService, deleteService } = useApp()
  const mine = services.filter((s) => s.providerId === currentUser.id)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const openNew = () => {
    setEditing(null)
    setForm(emptyForm)
    setModalOpen(true)
  }
  const openEdit = (s) => {
    setEditing(s)
    setForm({ name: s.name, categoryId: s.categoryId, description: s.description, price: s.price, duration: s.duration })
    setModalOpen(true)
  }

  const submit = (e) => {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price) }
    if (editing) updateService(editing.id, payload)
    else addService(payload)
    setModalOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="font-display text-2xl font-bold text-ink">Manage services</h1>
      </div>
      <p className="text-navy-500 text-sm mb-6">List and update the moving services you offer.</p>

      <Button variant="amber" onClick={openNew} className="mb-5">
        <PlusCircle size={16} /> Add new service
      </Button>

      {mine.length === 0 ? (
        <EmptyState title="No services listed yet" body="Add your first service so customers can find and book you." />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {mine.map((s) => (
            <div key={s.id} className="card p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="badge bg-navy-50 text-navy-600 border border-navy-100 mb-2">
                    {categories.find((c) => c.id === s.categoryId)?.name || 'Uncategorized'}
                  </span>
                  <p className="font-display font-semibold text-ink">{s.name}</p>
                </div>
                <p className="font-display font-bold text-navy-800">₹{Number(s.price).toLocaleString('en-IN')}</p>
              </div>
              <p className="text-sm text-navy-500 mt-2 leading-relaxed">{s.description}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-navy-500 flex items-center gap-1">
                  <Star size={13} className="text-amber-500 fill-amber-500" /> {s.rating || 'New'} {s.reviews ? `(${s.reviews} reviews)` : ''}
                </span>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(s)} className="text-navy-500 hover:text-navy-800 p-1.5 rounded-md hover:bg-navy-50">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => setDeleteTarget(s)} className="text-red-500 hover:text-red-700 p-1.5 rounded-md hover:bg-red-50">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit service' : 'Add new service'}>
        <form onSubmit={submit}>
          <Field label="Service name">
            <input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. 2 BHK Local Shifting" />
          </Field>
          <Field label="Category">
            <select required className={inputCls} value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
              <option value="" disabled>Select a category</option>
              {categories.filter((c) => c.active).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Description">
            <textarea required className={inputCls} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Price (₹)">
              <input required type="number" min="0" className={inputCls} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </Field>
            <Field label="Duration">
              <input required className={inputCls} value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 1 day" />
            </Field>
          </div>
          <Button type="submit" variant="amber" className="w-full">{editing ? 'Save changes' : 'Add service'}</Button>
        </form>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Remove service">
        {deleteTarget && (
          <div>
            <p className="text-sm text-navy-500 mb-5">Remove "{deleteTarget.name}" from your listings? Customers won't be able to book it anymore.</p>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button variant="danger" className="flex-1" onClick={() => { deleteService(deleteTarget.id); setDeleteTarget(null) }}>Remove</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
