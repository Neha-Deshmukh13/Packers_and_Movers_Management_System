import React, { createContext, useContext, useMemo, useState, useCallback } from 'react'
import {
  seedCategories,
  seedServices,
  seedVehicles,
  seedUsers,
  seedBookings,
  seedFeedback,
  seedDisputes,
  seedNotifications,
} from '../data/mockData.js'

const AppContext = createContext(null)

let idCounter = 20000
const nextId = (prefix) => `${prefix}-${idCounter++}`

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null) // { id, role, name, email }
  const [pendingOtp, setPendingOtp] = useState(null) // { email, code, role, name }

  const [users, setUsers] = useState(seedUsers)
  const [categories, setCategories] = useState(seedCategories)
  const [services, setServices] = useState(seedServices)
  const [vehicles, setVehicles] = useState(seedVehicles)
  const [bookings, setBookings] = useState(seedBookings)
  const [feedback, setFeedback] = useState(seedFeedback)
  const [disputes, setDisputes] = useState(seedDisputes)
  const [notifications, setNotifications] = useState(seedNotifications)
  const [availability, setAvailability] = useState({
    'prov-1': { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
    'prov-2': { mon: true, tue: true, wed: false, thu: true, fri: true, sat: false, sun: false },
  })
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, tone = 'success') => {
    setToast({ message, tone, id: Date.now() })
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(null), 3200)
  }, [])

  // ---------- AUTH (with mock OTP) ----------
  const requestOtp = useCallback((email, role, name) => {
    const code = String(Math.floor(1000 + Math.random() * 9000))
    setPendingOtp({ email, code, role, name: name || email.split('@')[0] })
    showToast(`OTP sent to ${email}. (Demo code: ${code})`, 'info')
    return code
  }, [showToast])

  const verifyOtp = useCallback((code) => {
    if (!pendingOtp) return { success: false, message: 'No OTP requested.' }
    if (code !== pendingOtp.code) return { success: false, message: 'Incorrect OTP. Please try again.' }

    let user = users.find((u) => u.email.toLowerCase() === pendingOtp.email.toLowerCase())
    if (!user) {
      user = {
        id: nextId(pendingOtp.role === 'provider' ? 'prov' : 'cust'),
        role: pendingOtp.role,
        name: pendingOtp.name,
        email: pendingOtp.email,
        phone: '',
        joined: new Date().toISOString().slice(0, 10),
        status: 'Active',
      }
      setUsers((prev) => [...prev, user])
    }
    setCurrentUser(user)
    setPendingOtp(null)
    showToast(`Welcome, ${user.name.split(' ')[0]}!`)
    return { success: true, user }
  }, [pendingOtp, users, showToast])

  const logout = useCallback(() => {
    setCurrentUser(null)
    showToast('You have been logged out.', 'info')
  }, [showToast])

  const updateProfile = useCallback((updates) => {
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u)))
    setCurrentUser((prev) => ({ ...prev, ...updates }))
    showToast('Profile updated.')
  }, [currentUser, showToast])

  // ---------- CUSTOMER ACTIONS ----------
  const createBooking = useCallback(({ serviceId, fromAddress, toAddress, date }) => {
    const service = services.find((s) => s.id === serviceId)
    const booking = {
      id: `BK-${Math.floor(10000 + Math.random() * 89999)}`,
      customerId: currentUser.id,
      providerId: service.providerId,
      serviceId,
      fromAddress,
      toAddress,
      date,
      amount: service.price,
      status: 'Pending',
      paymentStatus: 'Pending',
      shipmentStatus: 'Not Started',
      trackingSteps: [
        { label: 'Booking Confirmed', done: true, time: new Date().toLocaleString() },
        { label: 'Team Assigned', done: false, time: '' },
        { label: 'Packed', done: false, time: '' },
        { label: 'In Transit', done: false, time: '' },
        { label: 'Delivered', done: false, time: '' },
      ],
    }
    setBookings((prev) => [booking, ...prev])
    showToast(`Booking ${booking.id} created — pay to confirm.`)
    return booking
  }, [services, currentUser, showToast])

  const cancelBooking = useCallback((bookingId, reason) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled', cancelReason: reason } : b)))
    showToast(`Booking ${bookingId} cancelled.`, 'info')
  }, [showToast])

  const makePayment = useCallback((bookingId, method) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, paymentStatus: 'Paid', status: b.status === 'Pending' ? 'Confirmed' : b.status, paymentMethod: method } : b)))
    showToast(`Payment successful via ${method}. Receipt sent by email/SMS.`)
  }, [showToast])

  const submitFeedback = useCallback(({ bookingId, rating, comment }) => {
    const entry = { id: nextId('fb'), bookingId, customerId: currentUser.id, rating, comment, date: new Date().toISOString().slice(0, 10) }
    setFeedback((prev) => [entry, ...prev])
    showToast('Thanks for your feedback!')
  }, [currentUser, showToast])

  const raiseDispute = useCallback(({ bookingId, subject, description }) => {
    const booking = bookings.find((b) => b.id === bookingId)
    const entry = {
      id: nextId('DSP'),
      bookingId,
      customerId: currentUser.id,
      providerId: booking?.providerId,
      subject,
      description,
      status: 'Open',
      date: new Date().toISOString().slice(0, 10),
    }
    setDisputes((prev) => [entry, ...prev])
    showToast('Dispute raised. Our team will review it shortly.', 'info')
  }, [bookings, currentUser, showToast])

  // ---------- PROVIDER ACTIONS ----------
  const addService = useCallback((service) => {
    const entry = { id: nextId('svc'), providerId: currentUser.id, rating: 0, reviews: 0, ...service }
    setServices((prev) => [entry, ...prev])
    showToast('Service listed successfully.')
  }, [currentUser, showToast])

  const updateService = useCallback((id, updates) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)))
    showToast('Service updated.')
  }, [showToast])

  const deleteService = useCallback((id) => {
    setServices((prev) => prev.filter((s) => s.id !== id))
    showToast('Service removed.', 'info')
  }, [showToast])

  const addVehicle = useCallback((vehicle) => {
    const entry = { id: nextId('veh'), providerId: currentUser.id, status: 'Active', ...vehicle }
    setVehicles((prev) => [entry, ...prev])
    showToast('Vehicle added to fleet.')
  }, [currentUser, showToast])

  const updateVehicle = useCallback((id, updates) => {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, ...updates } : v)))
    showToast('Vehicle updated.')
  }, [showToast])

  const deleteVehicle = useCallback((id) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id))
    showToast('Vehicle removed.', 'info')
  }, [showToast])

  const setProviderAvailability = useCallback((providerId, day, value) => {
    setAvailability((prev) => ({ ...prev, [providerId]: { ...prev[providerId], [day]: value } }))
  }, [])

  const updateBookingStatus = useCallback((bookingId, status) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status } : b)))
    showToast(`Booking ${bookingId} marked as ${status}.`)
  }, [showToast])

  const updateShipmentStatus = useCallback((bookingId, stepLabel) => {
    setBookings((prev) => prev.map((b) => {
      if (b.id !== bookingId) return b
      const steps = b.trackingSteps.map((s) => (s.label === stepLabel ? { ...s, done: true, time: new Date().toLocaleString() } : s))
      return { ...b, shipmentStatus: stepLabel, trackingSteps: steps }
    }))
    showToast(`Shipment status for ${bookingId} updated to "${stepLabel}".`)
  }, [showToast])

  const processPayment = useCallback((bookingId) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, paymentStatus: 'Paid' } : b)))
    showToast(`Payment processed for ${bookingId} via Razorpay.`)
  }, [showToast])

  // ---------- ADMIN ACTIONS ----------
  const setUserStatus = useCallback((userId, status) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status } : u)))
    showToast(`User ${status === 'Active' ? 'reinstated' : 'suspended'}.`, status === 'Active' ? 'success' : 'info')
  }, [showToast])

  const addCategory = useCallback((category) => {
    setCategories((prev) => [{ id: nextId('cat'), active: true, ...category }, ...prev])
    showToast('Category added.')
  }, [showToast])

  const updateCategory = useCallback((id, updates) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)))
    showToast('Category updated.')
  }, [showToast])

  const deleteCategory = useCallback((id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id))
    showToast('Category removed.', 'info')
  }, [showToast])

  const refundBooking = useCallback((bookingId) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, paymentStatus: 'Refunded' } : b)))
    showToast(`Refund issued for ${bookingId}.`, 'info')
  }, [showToast])

  const resolveDispute = useCallback((disputeId, status, resolutionNote) => {
    setDisputes((prev) => prev.map((d) => (d.id === disputeId ? { ...d, status, resolutionNote } : d)))
    showToast(`Dispute ${disputeId} marked as ${status}.`)
  }, [showToast])

  const value = useMemo(() => ({
    currentUser, pendingOtp,
    users, categories, services, vehicles, bookings, feedback, disputes, notifications, availability,
    toast, showToast,
    requestOtp, verifyOtp, logout, updateProfile,
    createBooking, cancelBooking, makePayment, submitFeedback, raiseDispute,
    addService, updateService, deleteService,
    addVehicle, updateVehicle, deleteVehicle,
    setProviderAvailability, updateBookingStatus, updateShipmentStatus, processPayment,
    setUserStatus, addCategory, updateCategory, deleteCategory, refundBooking, resolveDispute,
    setNotifications,
  }), [
    currentUser, pendingOtp, users, categories, services, vehicles, bookings, feedback, disputes, notifications, availability, toast,
    showToast, requestOtp, verifyOtp, logout, updateProfile, createBooking, cancelBooking, makePayment, submitFeedback, raiseDispute,
    addService, updateService, deleteService, addVehicle, updateVehicle, deleteVehicle, setProviderAvailability,
    updateBookingStatus, updateShipmentStatus, processPayment, setUserStatus, addCategory, updateCategory, deleteCategory,
    refundBooking, resolveDispute,
  ])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
