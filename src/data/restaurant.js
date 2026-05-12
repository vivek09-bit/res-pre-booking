export const slots = ['12:30 PM', '1:15 PM', '2:00 PM', '7:00 PM', '8:15 PM', '9:00 PM']

export const preorderItems = [
  {
    id: 'starter-platter',
    name: 'Tandoori Starter Platter',
    price: 499,
    serves: 'Serves 2',
    category: 'Starter',
    note: 'Best with mint chutney',
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    price: 279,
    serves: 'Vegetarian',
    category: 'Starter',
    note: 'Smoky tandoor paneer with peppers',
  },
  {
    id: 'hara-bhara-kebab',
    name: 'Hara Bhara Kebab',
    price: 249,
    serves: 'Light bite',
    category: 'Starter',
    note: 'Spinach and peas kebab with chutney',
  },
  {
    id: 'chicken-malai-tikka',
    name: 'Chicken Malai Tikka',
    price: 329,
    serves: 'Non-veg',
    category: 'Starter',
    note: 'Creamy grilled chicken pieces',
  },
]

export const dishes = [
  {
    name: 'Dum Biryani',
    price: 'Rs. 349',
    tag: 'Chef special',
    image:
      'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Paneer Tikka',
    price: 'Rs. 279',
    tag: 'Vegetarian',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Butter Chicken',
    price: 'Rs. 399',
    tag: 'North Indian',
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Masala Kulfi',
    price: 'Rs. 169',
    tag: 'Dessert',
    image:
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80',
  },
]

export const gallery = [
  {
    title: 'North Indian thali',
    tag: 'Signature spread',
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Fresh samosa service',
    tag: 'Evening snacks',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Spice-led kitchen',
    tag: 'Prepared daily',
    image:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Street-style favourites',
    tag: 'Weekend special',
    image:
      'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Family table setting',
    tag: 'Group dining',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Warm restaurant ambience',
    tag: 'Dinner mood',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
]

export const reviews = [
  {
    name: 'Aarav Mehta',
    text: 'Booked a family dinner in under a minute. The ambience and thali spread were both excellent.',
  },
  {
    name: 'Priya Nair',
    text: 'Loved the easy time-slot selection and the festive food presentation. Perfect for weekend plans.',
  },
  {
    name: 'Kabir Sharma',
    text: 'Great demo flow for table booking. Clean, quick, and very Indian customer friendly.',
  },
]

export const dashboardStats = [
  { label: 'Today bookings', value: '42' },
  { label: 'Pending preorders', value: '16' },
  { label: 'Tables available', value: '08' },
]

export const staffStats = [
  { label: 'Arrivals today', value: '18', tone: 'gold' },
  { label: 'Tables free', value: '08', tone: 'green' },
  { label: 'Preorders pending', value: '06', tone: 'red' },
  { label: 'Next 30 min', value: '04', tone: 'dark' },
]

export const staffBookings = [
  {
    guest: 'Aarav Mehta',
    phone: '+91 98765 43210',
    time: '7:00 PM',
    guests: 4,
    table: 'T-04',
    seating: 'Family area',
    status: 'Arrived',
  },
  {
    guest: 'Priya Nair',
    phone: '+91 91234 56780',
    time: '7:30 PM',
    guests: 2,
    table: 'T-08',
    seating: 'Window side',
    status: 'Upcoming',
  },
  {
    guest: 'Kabir Sharma',
    phone: '+91 99887 76655',
    time: '8:15 PM',
    guests: 6,
    table: 'T-12',
    seating: 'Indoor',
    status: 'Seated',
  },
  {
    guest: 'Ritika Jain',
    phone: '+91 90909 80808',
    time: '9:00 PM',
    guests: 3,
    table: 'T-02',
    seating: 'Outdoor',
    status: 'Upcoming',
  },
]

export const tableStatus = [
  { table: 'T-01', seats: 2, status: 'Available' },
  { table: 'T-02', seats: 4, status: 'Reserved' },
  { table: 'T-03', seats: 4, status: 'Cleaning' },
  { table: 'T-04', seats: 6, status: 'Occupied' },
  { table: 'T-08', seats: 2, status: 'Reserved' },
  { table: 'T-12', seats: 8, status: 'Occupied' },
]

export const preorderQueue = [
  { guest: 'Aarav Mehta', item: 'Tandoori Starter Platter', time: '7:00 PM', status: 'Ready' },
  { guest: 'Priya Nair', item: 'Paneer Tikka', time: '7:30 PM', status: 'Preparing' },
  { guest: 'Kabir Sharma', item: 'Chicken Malai Tikka', time: '8:15 PM', status: 'Pending' },
]

export const managerStats = [
  { label: 'Bookings today', value: '42', detail: '+12% vs yesterday' },
  { label: 'Guests expected', value: '126', detail: 'Dinner peak at 8 PM' },
  { label: 'Preorder revenue', value: 'Rs. 18.4k', detail: 'Starters only' },
  { label: 'No-shows', value: '03', detail: 'Below weekly avg' },
]

export const revenueBreakdown = [
  { label: 'Booking fees', value: 'Rs. 6,258', percent: 62 },
  { label: 'Starter preorders', value: 'Rs. 18,420', percent: 82 },
  { label: 'Cancelled value', value: 'Rs. 1,047', percent: 18 },
]

export const staffShifts = [
  { name: 'Rohan', role: 'Host', shift: '6 PM - 11 PM', status: 'Active' },
  { name: 'Meena', role: 'Floor lead', shift: '5 PM - 11 PM', status: 'Active' },
  { name: 'Imran', role: 'Kitchen runner', shift: '7 PM - 12 AM', status: 'Break' },
  { name: 'Anika', role: 'Cashier', shift: '6 PM - 10 PM', status: 'Active' },
]

export const topStarters = [
  { item: 'Tandoori Starter Platter', orders: 18, revenue: 'Rs. 8,982' },
  { item: 'Chicken Malai Tikka', orders: 14, revenue: 'Rs. 4,606' },
  { item: 'Paneer Tikka', orders: 12, revenue: 'Rs. 3,348' },
  { item: 'Hara Bhara Kebab', orders: 6, revenue: 'Rs. 1,494' },
]
