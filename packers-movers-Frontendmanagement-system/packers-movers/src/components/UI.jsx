import React from 'react'
import { CheckCircle2, Info, X, Inbox } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'

export function ToastHost() {
  const { toast } = useApp()
  if (!toast) return null
  const isInfo = toast.tone === 'info'
  return (
    <div key={toast.id} className="fixed bottom-5 right-5 z-[100] animate-[fadeIn_.2s_ease-out]">
      <div className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 shadow-lg backdrop-blur bg-white/95 ${isInfo ? 'border-navy-200' : 'border-teal-300'}`}>
        {isInfo ? <Info size={18} className="text-navy-600 shrink-0" /> : <CheckCircle2 size={18} className="text-teal-600 shrink-0" />}
        <span className="text-sm font-medium text-ink">{toast.message}</span>
      </div>
    </div>
  )
}

export function StatusBadge({ status }) {
  const map = {
    Confirmed: 'bg-teal-50 text-teal-700 border border-teal-200',
    Completed: 'bg-navy-50 text-navy-700 border border-navy-200',
    Pending: 'bg-amber-50 text-amber-700 border border-amber-200',
    Cancelled: 'bg-red-50 text-red-600 border border-red-200',
    Paid: 'bg-teal-50 text-teal-700 border border-teal-200',
    Refunded: 'bg-navy-50 text-navy-700 border border-navy-200',
    Active: 'bg-teal-50 text-teal-700 border border-teal-200',
    Suspended: 'bg-red-50 text-red-600 border border-red-200',
    Maintenance: 'bg-amber-50 text-amber-700 border border-amber-200',
    Open: 'bg-amber-50 text-amber-700 border border-amber-200',
    'Under Review': 'bg-navy-50 text-navy-700 border border-navy-200',
    Resolved: 'bg-teal-50 text-teal-700 border border-teal-200',
    Rejected: 'bg-red-50 text-red-600 border border-red-200',
    'Not Started': 'bg-navy-50 text-navy-500 border border-navy-200',
  }
  return <span className={`badge ${map[status] || 'bg-navy-50 text-navy-700 border border-navy-200'}`}>{status}</span>
}

export function StatCard({ icon: Icon, label, value, accent = 'navy', sub }) {
  const accents = {
    navy: 'text-navy-700 bg-navy-50',
    amber: 'text-amber-700 bg-amber-50',
    teal: 'text-teal-700 bg-teal-50',
  }
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={`rounded-lg p-2.5 ${accents[accent]}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-display font-semibold text-ink leading-none">{value}</p>
        <p className="text-sm text-navy-500 mt-1.5">{label}</p>
        {sub && <p className="text-xs text-navy-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

export function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className={`card w-full ${wide ? 'max-w-2xl' : 'max-w-md'} max-h-[90vh] overflow-y-auto p-6 relative`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-lg text-ink">{title}</h3>
          <button onClick={onClose} className="text-navy-400 hover:text-navy-700 transition-colors" aria-label="Close">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function EmptyState({ title, body, icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="rounded-full bg-navy-50 p-4 mb-4">
        <Icon size={28} className="text-navy-400" />
      </div>
      <p className="font-display font-semibold text-ink">{title}</p>
      {body && <p className="text-sm text-navy-500 mt-1 max-w-sm">{body}</p>}
    </div>
  )
}

export function Field({ label, children, hint }) {
  return (
    <label className="block mb-4">
      <span className="block text-sm font-medium text-navy-700 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-xs text-navy-400 mt-1">{hint}</span>}
    </label>
  )
}

export const inputCls =
  'w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-sm text-ink placeholder:text-navy-300 focus:border-navy-500 focus:ring-1 focus:ring-navy-500 transition-colors'

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-navy-700 text-white hover:bg-navy-800',
    amber: 'bg-amber-500 text-navy-900 hover:bg-amber-600',
    ghost: 'bg-transparent text-navy-700 hover:bg-navy-50 border border-navy-200',
    danger: 'bg-red-500 text-white hover:bg-red-600',
    subtle: 'bg-navy-50 text-navy-700 hover:bg-navy-100',
  }
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
