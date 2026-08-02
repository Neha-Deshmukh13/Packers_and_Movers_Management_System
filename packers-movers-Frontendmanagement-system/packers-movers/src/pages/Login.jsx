import React, { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { Truck, ShieldCheck, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { Field, inputCls, Button } from '../components/UI.jsx'

export default function Login() {
  const [params] = useSearchParams()
  const initialRole = params.get('role') || 'customer'
  const { requestOtp, verifyOtp, pendingOtp } = useApp()
  const navigate = useNavigate()

  const [role, setRole] = useState(initialRole)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [step, setStep] = useState('details') // details | otp
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')

  const [demoCode, setDemoCode] = useState('')

  const handleSendOtp = (e) => {
    e.preventDefault()
    if (!email) return setError('Please enter your email address.')
    setError('')
    const code = requestOtp(email, role, name)
    setDemoCode(code)
    setStep('otp')
  }

  const handleResend = () => {
    const code = requestOtp(email, role, name)
    setDemoCode(code)
    setOtp('')
    setError('')
  }

  const handleVerify = (e) => {
    e.preventDefault()
    const result = verifyOtp(otp)
    if (!result.success) return setError(result.message)
    navigate(`/${result.user.role}`)
  }

  const roleLabels = { customer: 'Customer', provider: 'Service Provider / Transporter', admin: 'Admin' }

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-navy-500 hover:text-navy-800 mb-6">
          <ArrowLeft size={15} /> Back to home
        </Link>
        <div className="card p-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="bg-navy-800 rounded-md p-1.5">
              <Truck size={16} className="text-amber-500" />
            </div>
            <span className="font-display font-bold text-navy-900">ShiftBox</span>
          </div>
          <h1 className="font-display font-semibold text-xl text-ink mt-4">
            {step === 'details' ? 'Register / Login' : 'Verify OTP'}
          </h1>
          <p className="text-sm text-navy-500 mt-1">
            {step === 'details'
              ? `Continue as ${roleLabels[role]}. New here? An account is created automatically.`
              : `We sent a 4-digit code to ${pendingOtp?.email}.`}
          </p>

          {step === 'details' && (
            <form onSubmit={handleSendOtp} className="mt-6">
              <Field label="I am a">
                <select value={role} onChange={(e) => setRole(e.target.value)} className={inputCls}>
                  <option value="customer">Customer</option>
                  <option value="provider">Service Provider / Transporter</option>
                  <option value="admin">Admin</option>
                </select>
              </Field>
              <Field label="Full name" hint="Used only if you're new to ShiftBox">
                <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Aditi Sharma" />
              </Field>
              <Field label="Email address">
                <input
                  type="email"
                  className={inputCls}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </Field>
              {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
              <Button type="submit" variant="amber" className="w-full">
                Send OTP
              </Button>
              <p className="text-xs text-navy-400 mt-3 flex items-center gap-1.5">
                <ShieldCheck size={13} /> Try admin@shiftbox.app, suresh.transport@example.com, or aditi.sharma@example.com to load a seeded profile.
              </p>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerify} className="mt-6">
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 mb-5">
                <p className="text-xs font-semibold text-amber-800 uppercase tracking-wide mb-0.5">Demo mode — no real email is sent</p>
                <p className="text-sm text-amber-900">
                  Your OTP is <span className="font-mono font-bold tracking-widest">{demoCode}</span>
                </p>
              </div>
              <Field label="Enter 4-digit OTP">
                <input
                  className={`${inputCls} tracking-[0.5em] text-center font-mono text-lg`}
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="0000"
                  autoFocus
                />
              </Field>
              {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
              <Button type="submit" variant="amber" className="w-full">
                Verify & continue
              </Button>
              <div className="flex items-center justify-center gap-3 mt-3">
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-xs font-semibold text-navy-600 hover:text-navy-900"
                >
                  Resend OTP
                </button>
                <span className="text-navy-200">·</span>
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="text-xs text-navy-400 hover:text-navy-700"
                >
                  Use a different email
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
