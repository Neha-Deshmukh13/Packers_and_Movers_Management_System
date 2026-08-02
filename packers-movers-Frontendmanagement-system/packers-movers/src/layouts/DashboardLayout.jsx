import React, { useState } from 'react'
import { NavLink, useNavigate, Outlet } from 'react-router-dom'
import { Truck, Bell, LogOut, Menu, X } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { ToastHost } from '../components/UI.jsx'

const avatarColors = {
  navy: 'bg-navy-100 text-navy-700',
  amber: 'bg-amber-100 text-amber-700',
  teal: 'bg-teal-100 text-teal-700',
}

export default function DashboardLayout({ navItems, roleLabel, roleColor = 'navy' }) {
  const { currentUser, logout, notifications } = useApp()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const unread = notifications.filter((n) => !n.read).length

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen flex bg-paper">
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-navy-900/40 z-30 md:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed md:sticky top-0 h-screen w-64 shrink-0 bg-navy-800 text-white flex flex-col z-40 transition-transform md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-2 px-5 h-16 border-b border-navy-700">
          <div className="bg-amber-500 rounded-md p-1.5">
            <Truck size={18} className="text-navy-900" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">ShiftBox</span>
          <button className="ml-auto md:hidden text-navy-300" onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-4 border-b border-navy-700/60">
          <p className="text-[11px] uppercase tracking-wider text-navy-300 font-semibold">{roleLabel}</p>
          <p className="font-semibold text-sm mt-0.5 truncate">{currentUser?.name}</p>
          <p className="text-xs text-navy-400 truncate">{currentUser?.email}</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-amber-500 text-navy-900' : 'text-navy-200 hover:bg-navy-700 hover:text-white'
                }`
              }
            >
              <item.icon size={17} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-navy-700/60">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-navy-200 hover:bg-navy-700 hover:text-white transition-colors"
          >
            <LogOut size={17} />
            Log out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 shrink-0 border-b border-navy-100 bg-white/80 backdrop-blur flex items-center px-4 md:px-8 gap-4 sticky top-0 z-20">
          <button className="md:hidden text-navy-700" onClick={() => setOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="ml-auto flex items-center gap-4">
            <button className="relative text-navy-500 hover:text-navy-800 transition-colors">
              <Bell size={19} />
              {unread > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-navy-900 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
            <div className={`h-8 w-8 rounded-full ${avatarColors[roleColor]} flex items-center justify-center text-xs font-bold`}>
              {currentUser?.name?.slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
      <ToastHost />
    </div>
  )
}
