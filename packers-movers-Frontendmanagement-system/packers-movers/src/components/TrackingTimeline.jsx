import React from 'react'
import { Truck, Package, ClipboardCheck, Boxes, Home } from 'lucide-react'

const icons = [ClipboardCheck, Boxes, Package, Truck, Home]

export default function TrackingTimeline({ steps, trackingId }) {
  const lastDoneIdx = steps.reduce((acc, s, i) => (s.done ? i : acc), -1)
  return (
    <div className="relative pl-2">
      {trackingId && (
        <div className="mb-5 inline-flex items-center gap-2 rounded-md bg-navy-50 border border-navy-100 px-3 py-1.5">
          <span className="text-[11px] uppercase tracking-wider text-navy-400 font-semibold">Tracking ID</span>
          <span className="font-mono text-sm text-navy-800">{trackingId}</span>
        </div>
      )}
      <div className="relative">
        <div className="absolute left-[15px] top-2 bottom-2 route-line" />
        <ul className="space-y-6">
          {steps.map((step, i) => {
            const Icon = icons[i] || Package
            const isCurrent = i === lastDoneIdx + 1 - 1 && step.done && i === lastDoneIdx
            return (
              <li key={step.label} className="relative flex items-start gap-4">
                <div
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                    step.done
                      ? 'bg-teal-500 border-teal-500 text-white'
                      : 'bg-white border-navy-200 text-navy-300'
                  }`}
                >
                  <Icon size={15} />
                </div>
                <div className="pt-1">
                  <p className={`text-sm font-semibold ${step.done ? 'text-ink' : 'text-navy-400'}`}>
                    {step.label}
                    {isCurrent && <span className="ml-2 badge bg-amber-50 text-amber-700 border border-amber-200 align-middle">Current</span>}
                  </p>
                  {step.time && <p className="text-xs text-navy-400 font-mono mt-0.5">{step.time}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
