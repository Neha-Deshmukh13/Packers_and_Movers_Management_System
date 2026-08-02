import React, { useState } from 'react'
import { PlusCircle, Pencil, Trash2, Truck } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Field, inputCls, Button, Modal, EmptyState, StatusBadge } from '../../components/UI.jsx'

const emptyForm = { type: '', capacity: '', plate: '', status: 'Active' }

export default function ManageVehicles() {
  const { currentUser, vehicles, addVehicle, updateVehicle, deleteVehicle } = useApp()
  const mine = vehicles.filter((v) => v.providerId === currentUser.id)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true) }
  const openEdit = (v) => { setEditing(v); setForm({ type: v.type, capacity: v.capacity, plate: v.plate, status: v.status }); setModalOpen(true) }

  const submit = (e) => {
    e.preventDefault()
    if (editing) updateVehicle(editing.id, form)
    else addVehicle(form)
    setModalOpen(false)
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage vehicles</h1>
      <p className="text-navy-500 text-sm mb-6">Keep your fleet details accurate for capacity planning.</p>

      <Button variant="amber" onClick={openNew} className="mb-5">
        <PlusCircle size={16} /> Add vehicle
      </Button>

      {mine.length === 0 ? (
        <EmptyState title="No vehicles registered" body="Add a vehicle to start accepting bookings that need transport." icon={Truck} />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-navy-400 text-xs uppercase tracking-wide border-b border-navy-100">
                <th className="px-5 py-3 font-semibold">Vehicle type</th>
                <th className="px-5 py-3 font-semibold">Capacity</th>
                <th className="px-5 py-3 font-semibold">Plate no.</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {mine.map((v) => (
                <tr key={v.id}>
                  <td className="px-5 py-3.5 font-medium text-ink">{v.type}</td>
                  <td className="px-5 py-3.5 text-navy-600">{v.capacity}</td>
                  <td className="px-5 py-3.5 font-mono text-navy-600">{v.plate}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={v.status} /></td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(v)} className="text-navy-500 hover:text-navy-800 p-1.5 rounded-md hover:bg-navy-50"><Pencil size={15} /></button>
                      <button onClick={() => setDeleteTarget(v)} className="text-red-500 hover:text-red-700 p-1.5 rounded-md hover:bg-red-50"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit vehicle' : 'Add vehicle'}>
        <form onSubmit={submit}>
          <Field label="Vehicle type">
            <input required className={inputCls} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="e.g. Mini Truck (Tata Ace)" />
          </Field>
          <Field label="Capacity">
            <input required className={inputCls} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} placeholder="e.g. 750 kg" />
          </Field>
          <Field label="Plate number">
            <input required className={inputCls} value={form.plate} onChange={(e) => setForm({ ...form, plate: e.target.value })} placeholder="e.g. MH12 AB 4521" />
          </Field>
          <Field label="Status">
            <select className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option>Active</option>
              <option>Maintenance</option>
              <option>Inactive</option>
            </select>
          </Field>
          <Button type="submit" variant="amber" className="w-full">{editing ? 'Save changes' : 'Add vehicle'}</Button>
        </form>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Remove vehicle">
        {deleteTarget && (
          <div>
            <p className="text-sm text-navy-500 mb-5">Remove {deleteTarget.plate} from your fleet?</p>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button variant="danger" className="flex-1" onClick={() => { deleteVehicle(deleteTarget.id); setDeleteTarget(null) }}>Remove</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
