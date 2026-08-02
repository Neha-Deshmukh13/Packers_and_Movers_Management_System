import React, { useState } from 'react'
import { Search, UserX, UserCheck } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { StatusBadge, inputCls } from '../../components/UI.jsx'

const ROLE_LABEL = { customer: 'Customer', provider: 'Provider', admin: 'Admin' }

export default function ManageUsers() {
  const { users, setUserStatus } = useApp()
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  const filtered = users.filter((u) => {
    const matchesQuery = (u.name + u.email).toLowerCase().includes(query.toLowerCase())
    const matchesRole = roleFilter === 'all' || u.role === roleFilter
    return matchesQuery && matchesRole
  })

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-1">Manage users</h1>
      <p className="text-navy-500 text-sm mb-6">View and moderate customers and service providers.</p>

      <div className="card p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
          <input className={`${inputCls} pl-9`} placeholder="Search by name or email" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className={`${inputCls} sm:w-52`} value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All roles</option>
          <option value="customer">Customers</option>
          <option value="provider">Providers</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-navy-400 text-xs uppercase tracking-wide border-b border-navy-100">
              <th className="px-5 py-3 font-semibold">Name</th>
              <th className="px-5 py-3 font-semibold">Role</th>
              <th className="px-5 py-3 font-semibold">Contact</th>
              <th className="px-5 py-3 font-semibold">Joined</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100">
            {filtered.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3.5 font-medium text-ink">{u.name}</td>
                <td className="px-5 py-3.5 text-navy-600">{ROLE_LABEL[u.role]}</td>
                <td className="px-5 py-3.5 text-navy-500">
                  <div>{u.email}</div>
                  {u.phone && <div className="text-xs text-navy-400">{u.phone}</div>}
                </td>
                <td className="px-5 py-3.5 text-navy-500">{u.joined}</td>
                <td className="px-5 py-3.5"><StatusBadge status={u.status} /></td>
                <td className="px-5 py-3.5">
                  {u.role !== 'admin' && (
                    <div className="flex justify-end">
                      {u.status === 'Active' ? (
                        <button onClick={() => setUserStatus(u.id, 'Suspended')} className="text-xs font-semibold text-red-600 hover:text-red-800 flex items-center gap-1">
                          <UserX size={14} /> Suspend
                        </button>
                      ) : (
                        <button onClick={() => setUserStatus(u.id, 'Active')} className="text-xs font-semibold text-teal-600 hover:text-teal-800 flex items-center gap-1">
                          <UserCheck size={14} /> Reinstate
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
