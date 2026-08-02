// Seed data — in-memory only, resets on page reload.
// This simulates the platform's database for demo purposes.

export const seedCategories = [
  { id: 'cat-1', name: 'Local Home Shifting', description: 'Within-city household relocation', active: true },
  { id: 'cat-2', name: 'Intercity Relocation', description: 'Long-distance household moves between cities', active: true },
  { id: 'cat-3', name: 'Office Relocation', description: 'Commercial and office moves', active: true },
  { id: 'cat-4', name: 'Vehicle Transport', description: 'Car and bike transport carriers', active: true },
  { id: 'cat-5', name: 'Warehousing & Storage', description: 'Short and long-term storage', active: false },
]

export const seedServices = [
  {
    id: 'svc-1',
    providerId: 'prov-1',
    categoryId: 'cat-1',
    name: '2 BHK Local Shifting',
    description: 'Full packing, loading, transport and unpacking for a 2 BHK home within the city.',
    price: 6500,
    rating: 4.7,
    reviews: 128,
    duration: '1 day',
  },
  {
    id: 'svc-2',
    providerId: 'prov-1',
    categoryId: 'cat-2',
    name: 'Intercity Household Move',
    description: 'Door-to-door relocation between cities with GPS-tracked truck and insurance cover.',
    price: 18500,
    rating: 4.5,
    reviews: 76,
    duration: '3-5 days',
  },
  {
    id: 'svc-3',
    providerId: 'prov-2',
    categoryId: 'cat-3',
    name: 'Office Relocation — Small Team',
    description: 'Relocation for teams up to 20 seats, including IT equipment handling.',
    price: 24000,
    rating: 4.8,
    reviews: 41,
    duration: '2 days',
  },
  {
    id: 'svc-4',
    providerId: 'prov-2',
    categoryId: 'cat-4',
    name: 'Single Car Carrier Transport',
    description: 'Closed carrier transport for one car, city to city.',
    price: 9200,
    rating: 4.3,
    reviews: 54,
    duration: '2-4 days',
  },
  {
    id: 'svc-5',
    providerId: 'prov-1',
    categoryId: 'cat-1',
    name: '1 BHK Express Shifting',
    description: 'Same-day packing and moving for compact homes.',
    price: 3800,
    rating: 4.6,
    reviews: 203,
    duration: '4-6 hrs',
  },
]

export const seedVehicles = [
  { id: 'veh-1', providerId: 'prov-1', type: 'Mini Truck (Tata Ace)', capacity: '750 kg', plate: 'MH12 AB 4521', status: 'Active' },
  { id: 'veh-2', providerId: 'prov-1', type: 'Container Truck (17ft)', capacity: '3.5 tonnes', plate: 'MH14 CT 9081', status: 'Active' },
  { id: 'veh-3', providerId: 'prov-2', type: 'Closed Car Carrier', capacity: '1 vehicle', plate: 'MH04 XY 1187', status: 'Maintenance' },
]

export const seedUsers = [
  { id: 'cust-1', role: 'customer', name: 'Aditi Sharma', email: 'aditi.sharma@example.com', phone: '+91 98765 43210', joined: '2025-02-14', status: 'Active' },
  { id: 'cust-2', role: 'customer', name: 'Rohan Mehta', email: 'rohan.mehta@example.com', phone: '+91 91234 56780', joined: '2025-06-02', status: 'Active' },
  { id: 'prov-1', role: 'provider', name: 'Suresh Transport Co.', email: 'suresh.transport@example.com', phone: '+91 90000 11122', joined: '2024-11-20', status: 'Active', rating: 4.6 },
  { id: 'prov-2', role: 'provider', name: 'CityMove Logistics', email: 'citymove.logistics@example.com', phone: '+91 90000 33344', joined: '2025-01-08', status: 'Active', rating: 4.5 },
  { id: 'admin-1', role: 'admin', name: 'Platform Admin', email: 'admin@shiftbox.app', phone: '+91 90000 00000', joined: '2024-09-01', status: 'Active' },
]

export const seedBookings = [
  {
    id: 'BK-10245',
    customerId: 'cust-1',
    providerId: 'prov-1',
    serviceId: 'svc-1',
    fromAddress: 'Kothrud, Pune',
    toAddress: 'Baner, Pune',
    date: '2026-07-25',
    amount: 6500,
    status: 'Confirmed',
    paymentStatus: 'Paid',
    shipmentStatus: 'Packed',
    trackingSteps: [
      { label: 'Booking Confirmed', done: true, time: '2026-07-20 10:12 AM' },
      { label: 'Team Assigned', done: true, time: '2026-07-21 09:00 AM' },
      { label: 'Packed', done: true, time: '2026-07-22 08:30 AM' },
      { label: 'In Transit', done: false, time: '' },
      { label: 'Delivered', done: false, time: '' },
    ],
  },
  {
    id: 'BK-10198',
    customerId: 'cust-1',
    providerId: 'prov-2',
    serviceId: 'svc-4',
    fromAddress: 'Pune',
    toAddress: 'Ahmedabad',
    date: '2026-07-10',
    amount: 9200,
    status: 'Completed',
    paymentStatus: 'Paid',
    shipmentStatus: 'Delivered',
    trackingSteps: [
      { label: 'Booking Confirmed', done: true, time: '2026-07-05 11:00 AM' },
      { label: 'Team Assigned', done: true, time: '2026-07-06 09:00 AM' },
      { label: 'Packed', done: true, time: '2026-07-09 08:30 AM' },
      { label: 'In Transit', done: true, time: '2026-07-09 06:00 PM' },
      { label: 'Delivered', done: true, time: '2026-07-10 03:20 PM' },
    ],
  },
  {
    id: 'BK-10301',
    customerId: 'cust-2',
    providerId: 'prov-1',
    serviceId: 'svc-2',
    fromAddress: 'Nagpur',
    toAddress: 'Pune',
    date: '2026-07-28',
    amount: 18500,
    status: 'Pending',
    paymentStatus: 'Pending',
    shipmentStatus: 'Not Started',
    trackingSteps: [
      { label: 'Booking Confirmed', done: true, time: '2026-07-21 04:45 PM' },
      { label: 'Team Assigned', done: false, time: '' },
      { label: 'Packed', done: false, time: '' },
      { label: 'In Transit', done: false, time: '' },
      { label: 'Delivered', done: false, time: '' },
    ],
  },
]

export const seedFeedback = [
  { id: 'fb-1', bookingId: 'BK-10198', customerId: 'cust-1', rating: 5, comment: 'Very careful with the car, delivered a day early. Great communication throughout.', date: '2026-07-11' },
]

export const seedDisputes = [
  {
    id: 'DSP-501',
    bookingId: 'BK-10198',
    customerId: 'cust-1',
    providerId: 'prov-2',
    subject: 'Minor scratch on car bumper',
    description: 'Found a small scratch on the rear bumper after delivery, not present at pickup.',
    status: 'Under Review',
    date: '2026-07-11',
  },
]

export const seedNotifications = [
  { id: 'n1', title: 'Booking confirmed', body: 'BK-10245 has been confirmed for 25 Jul 2026.', time: '2 hrs ago', read: false },
  { id: 'n2', title: 'Payment received', body: '₹9,200 received for BK-10198 via Razorpay.', time: '1 day ago', read: true },
]
