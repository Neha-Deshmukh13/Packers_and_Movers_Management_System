import React, { useState } from 'react'
import { PlusCircle, Pencil, Trash2, Tag } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Field, inputCls, Button, Modal, EmptyState } from '../../components/UI.jsx'

const emptyForm = { name: '', description: '', active: true }

export default function ManageCategories() {
  const { categories, addCategory, updateCategory, deleteCategory } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true) }
  const openEdit = (c) => { setEditing(c); setForm({ name: c.name, description: c.description, active: c.active }); setModalOpen(true) }

  const submit = (e) => {
    e.preventDefault()
    if (editing) updateCategory(editing.id, form)
    else addCategory(form)
    setModalOpen(false)
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage service categories</h1>
      <p className="text-navy-500 text-sm mb-6">Categories organize the services providers can list.</p>

      <Button variant="amber" onClick={openNew} className="mb-5">
        <PlusCircle size={16} /> Add category
      </Button>

      {categories.length === 0 ? (
        <EmptyState title="No categories yet" icon={Tag} />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {categories.map((c) => (
            <div key={c.id} className="card p-5 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-display font-semibold text-ink">{c.name}</p>
                  <span className={`badge ${c.active ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'bg-navy-50 text-navy-500 border border-navy-200'}`}>
                    {c.active ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <p className="text-sm text-navy-500">{c.description}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(c)} className="text-navy-500 hover:text-navy-800 p-1.5 rounded-md hover:bg-navy-50"><Pencil size={15} /></button>
                <button onClick={() => setDeleteTarget(c)} className="text-red-500 hover:text-red-700 p-1.5 rounded-md hover:bg-red-50"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit category' : 'Add category'}>
        <form onSubmit={submit}>
          <Field label="Category name">
            <input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Warehousing & Storage" />
          </Field>
          <Field label="Description">
            <textarea required className={inputCls} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
          <label className="flex items-center gap-2 mb-4">
            <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="rounded border-navy-300" />
            <span className="text-sm text-navy-700">Visible to customers</span>
          </label>
          <Button type="submit" variant="amber" className="w-full">{editing ? 'Save changes' : 'Add category'}</Button>
        </form>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Remove category">
        {deleteTarget && (
          <div>
            <p className="text-sm text-navy-500 mb-5">Remove "{deleteTarget.name}"? Services under this category will remain but lose their category tag.</p>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button variant="danger" className="flex-1" onClick={() => { deleteCategory(deleteTarget.id); setDeleteTarget(null) }}>Remove</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
