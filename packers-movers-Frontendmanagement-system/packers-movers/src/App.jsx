import React from 'react'
import { Routes, Route } from 'react-router-dom'
import {
  LayoutDashboard, UserCircle2, Search, ClipboardList,
  Building2, Truck, CalendarCheck2, PackageCheck, Wallet,
  Users, Tag, ShieldAlert, BarChart3, ReceiptText,
} from 'lucide-react'

import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'

import CustomerDashboard from './pages/customer/CustomerDashboard.jsx'
import CustomerProfile from './pages/customer/Profile.jsx'
import CustomerServices from './pages/customer/Services.jsx'
import CustomerBookings from './pages/customer/MyBookings.jsx'

import ProviderDashboard from './pages/provider/ProviderDashboard.jsx'
import ProviderProfile from './pages/provider/Profile.jsx'
import ProviderServices from './pages/provider/Services.jsx'
import ProviderVehicles from './pages/provider/Vehicles.jsx'
import ProviderAvailability from './pages/provider/Availability.jsx'
import ProviderBookings from './pages/provider/Bookings.jsx'
import ProviderEarnings from './pages/provider/Earnings.jsx'

import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminUsers from './pages/admin/Users.jsx'
import AdminCategories from './pages/admin/Categories.jsx'
import AdminBookings from './pages/admin/Bookings.jsx'
import AdminVehiclesStaff from './pages/admin/VehiclesStaff.jsx'
import AdminPayments from './pages/admin/PaymentsRefunds.jsx'
import AdminDisputes from './pages/admin/Disputes.jsx'
import AdminReports from './pages/admin/Reports.jsx'

const customerNav = [
  { to: '/customer', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/customer/profile', label: 'Manage Profile', icon: UserCircle2 },
  { to: '/customer/services', label: 'Search & Book', icon: Search },
  { to: '/customer/bookings', label: 'My Bookings', icon: ClipboardList },
]

const providerNav = [
  { to: '/provider', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/provider/profile', label: 'Manage Profile', icon: Building2 },
  { to: '/provider/services', label: 'Manage Services', icon: ClipboardList },
  { to: '/provider/vehicles', label: 'Manage Vehicles', icon: Truck },
  { to: '/provider/availability', label: 'Manage Availability', icon: CalendarCheck2 },
  { to: '/provider/bookings', label: 'Manage Bookings', icon: PackageCheck },
  { to: '/provider/earnings', label: 'View Earnings', icon: Wallet },
]

const adminNav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Manage Users', icon: Users },
  { to: '/admin/categories', label: 'Service Categories', icon: Tag },
  { to: '/admin/bookings', label: 'Manage Bookings', icon: ClipboardList },
  { to: '/admin/vehicles-staff', label: 'Vehicles & Staff', icon: Truck },
  { to: '/admin/payments', label: 'Payments & Refunds', icon: ReceiptText },
  { to: '/admin/disputes', label: 'Manage Disputes', icon: ShieldAlert },
  { to: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/customer"
        element={
          <ProtectedRoute role="customer">
            <DashboardLayout navItems={customerNav} roleLabel="Customer" roleColor="navy" />
          </ProtectedRoute>
        }
      >
        <Route index element={<CustomerDashboard />} />
        <Route path="profile" element={<CustomerProfile />} />
        <Route path="services" element={<CustomerServices />} />
        <Route path="bookings" element={<CustomerBookings />} />
      </Route>

      <Route
        path="/provider"
        element={
          <ProtectedRoute role="provider">
            <DashboardLayout navItems={providerNav} roleLabel="Service Provider / Transporter" roleColor="teal" />
          </ProtectedRoute>
        }
      >
        <Route index element={<ProviderDashboard />} />
        <Route path="profile" element={<ProviderProfile />} />
        <Route path="services" element={<ProviderServices />} />
        <Route path="vehicles" element={<ProviderVehicles />} />
        <Route path="availability" element={<ProviderAvailability />} />
        <Route path="bookings" element={<ProviderBookings />} />
        <Route path="earnings" element={<ProviderEarnings />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <DashboardLayout navItems={adminNav} roleLabel="Admin" roleColor="amber" />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="vehicles-staff" element={<AdminVehiclesStaff />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="disputes" element={<AdminDisputes />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>

      <Route path="*" element={<Landing />} />
    </Routes>
  )
}
