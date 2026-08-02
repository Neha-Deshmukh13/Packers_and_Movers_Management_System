import React, { useState } from 'react'
import { Building2 } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Field, inputCls, Button } from '../../components/UI.jsx'

export default function Profile() {
  const { currentUser, updateProfile } = useApp()
  const [form, setForm] = useState({
    name: currentUser.name,
    phone: currentUser.phone || '',
    email: currentUser.email,
    gstin: currentUser.gstin || '',
    serviceArea: currentUser.serviceArea || '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(form)
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage profile</h1>
      <p className="text-navy-500 text-sm mb-6">Your business details as shown to customers.</p>

      <div className="card p-6 max-w-xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-full bg-navy-100 text-navy-700 flex items-center justify-center">
            <Building2 size={30} />
          </div>
          <div>
            <p className="font-semibold text-ink">{currentUser.name}</p>
            <p className="text-xs text-navy-400">Partner since {currentUser.joined}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Field label="Business name">
            <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email address">
            <input className={inputCls} value={form.email} disabled />
          </Field>
          <Field label="Phone number">
            <input className={inputCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 90000 11122" />
          </Field>
          <Field label="GSTIN" hint="Optional, shown on invoices">
            <input className={inputCls} value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} placeholder="27AAAAA0000A1Z5" />
          </Field>
          <Field label="Primary service area">
            <input className={inputCls} value={form.serviceArea} onChange={(e) => setForm({ ...form, serviceArea: e.target.value })} placeholder="e.g. Pune & surrounding districts" />
          </Field>
          <Button type="submit">Save changes</Button>
        </form>
      </div>
    </div>
  )
}
