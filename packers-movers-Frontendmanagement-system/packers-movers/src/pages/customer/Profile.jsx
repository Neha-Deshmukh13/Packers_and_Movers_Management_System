import React, { useState } from 'react'
import { UserCircle2 } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Field, inputCls, Button } from '../../components/UI.jsx'

export default function Profile() {
  const { currentUser, updateProfile } = useApp()
  const [form, setForm] = useState({ name: currentUser.name, phone: currentUser.phone || '', email: currentUser.email })
  const [address, setAddress] = useState(currentUser.address || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile({ ...form, address })
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage profile</h1>
      <p className="text-navy-500 text-sm mb-6">Keep your contact details current so movers can reach you.</p>

      <div className="card p-6 max-w-xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-full bg-navy-100 text-navy-700 flex items-center justify-center">
            <UserCircle2 size={34} />
          </div>
          <div>
            <p className="font-semibold text-ink">{currentUser.name}</p>
            <p className="text-xs text-navy-400">Customer since {currentUser.joined}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Field label="Full name">
            <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email address">
            <input className={inputCls} value={form.email} disabled />
          </Field>
          <Field label="Phone number">
            <input className={inputCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" />
          </Field>
          <Field label="Default pickup address">
            <textarea className={inputCls} rows={3} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House no, street, city, PIN" />
          </Field>
          <Button type="submit">Save changes</Button>
        </form>
      </div>
    </div>
  )
}
