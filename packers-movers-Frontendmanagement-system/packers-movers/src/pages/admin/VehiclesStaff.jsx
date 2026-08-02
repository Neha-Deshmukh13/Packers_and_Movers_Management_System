import React from 'react'
import { Truck } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatusBadge, EmptyState } from '../../components/UI.jsx'

export default function VehiclesStaff() {
  const { vehicles, users } = useApp()
  const providerName = (id) => users.find((u) => u.id === id)?.name || 'Provider'
  const providers = users.filter((u) => u.role === 'provider')

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Vehicles & staff</h1>
      <p className="text-navy-500 text-sm mb-6">Fleet inventory and staff roster across all providers.</p>

      <h2 className="font-display font-semibold text-ink mb-3">Registered vehicles</h2>
      {vehicles.length === 0 ? (
        <EmptyState title="No vehicles registered on the platform" icon={Truck} />
      ) : (
        <div className="card overflow-x-auto mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-navy-400 text-xs uppercase tracking-wide border-b border-navy-100">
                <th className="px-5 py-3 font-semibold">Provider</th>
                <th className="px-5 py-3 font-semibold">Vehicle type</th>
                <th className="px-5 py-3 font-semibold">Capacity</th>
                <th className="px-5 py-3 font-semibold">Plate no.</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {vehicles.map((v) => (
                <tr key={v.id}>
                  <td className="px-5 py-3.5 text-navy-600">{providerName(v.providerId)}</td>
                  <td className="px-5 py-3.5 font-medium text-ink">{v.type}</td>
                  <td className="px-5 py-3.5 text-navy-600">{v.capacity}</td>
                  <td className="px-5 py-3.5 font-mono text-navy-600">{v.plate}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={v.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="font-display font-semibold text-ink mb-3">Provider roster</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {providers.map((p) => (
          <div key={p.id} className="card p-5 flex items-center justify-between">
            <div>
              <p className="font-semibold text-ink">{p.name}</p>
              <p className="text-xs text-navy-400">{p.email}</p>
              <p className="text-xs text-navy-400 mt-0.5">Partner since {p.joined}</p>
            </div>
            <StatusBadge status={p.status} />
          </div>
        ))}
      </div>
    </div>
  )
}
