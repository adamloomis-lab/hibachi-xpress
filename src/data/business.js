// Single source of truth for Hibachi Xpress business facts (NAP, hours, links).
// Cutover-ready: change SITE_URL to the live domain when DNS is moved.

export const SITE_URL = 'https://hibachixpresscuyahogafalls.com'

export const business = {
  name: 'Hibachi Xpress',
  tagline: 'Fresh Off the Flame',
  description:
    'Authentic Japanese hibachi cooked fresh to order in Cuyahoga Falls, Ohio. Steak, chicken, shrimp, salmon and scallops grilled over the flame with rice, veggies and our famous homemade YumYum sauce.',
  phone: '(234) 312-9513',
  phoneHref: 'tel:+12343129513',
  email: '', // owner email pending — drop in for the mailto + Netlify notification
  address: {
    street: '920 Munroe Falls Ave',
    city: 'Cuyahoga Falls',
    state: 'OH',
    zip: '44221',
    full: '920 Munroe Falls Ave, Cuyahoga Falls, OH 44221',
  },
  geo: { lat: 41.1339, lng: -81.4846 },
  priceRange: '$$',
  // Monday 3:00 PM – 10:00 PM; Tue–Sun 1:00 PM – 10:00 PM
  hours: [
    { day: 'Monday', hours: '3:00 PM - 10:00 PM' },
    { day: 'Tuesday', hours: '1:00 PM - 10:00 PM' },
    { day: 'Wednesday', hours: '1:00 PM - 10:00 PM' },
    { day: 'Thursday', hours: '1:00 PM - 10:00 PM' },
    { day: 'Friday', hours: '1:00 PM - 10:00 PM' },
    { day: 'Saturday', hours: '1:00 PM - 10:00 PM' },
    { day: 'Sunday', hours: '1:00 PM - 10:00 PM' },
  ],
  // Schema.org openingHours format
  schemaHours: [
    'Mo 15:00-22:00',
    'Tu-Su 13:00-22:00',
  ],
  rating: { value: 3.7, count: 69 },
  order: {
    // Primary: the restaurant's own online ordering (their POS) — no third-party fees
    direct:
      'https://fromtherestaurant.com/hibachi-xpress-restaurants/menu/920-Munroe-Falls-Ave/',
    grubhub:
      'https://www.grubhub.com/restaurant/hibachi-xpress-cuyahoga-falls-920-munroe-falls-ave-cuyahoga-falls/8146712',
    doordash:
      'https://www.doordash.com/store/hibachi-xpress-cuyahoga-falls-cuyahoga-falls-28719498/',
    ubereats:
      'https://www.ubereats.com/store/hibachi-xpress-cuyahoga-falls/UGkjeNwKX7S17Mf4_l_0Qw',
    postmates:
      'https://postmates.com/store/hibachi-xpress-cuyahoga-falls/UGkjeNwKX7S17Mf4_l_0Qw',
  },
  mapsLink:
    'https://www.google.com/maps/dir/?api=1&destination=920+Munroe+Falls+Ave+Cuyahoga+Falls+OH+44221',
  mapEmbed:
    'https://www.google.com/maps?q=920+Munroe+Falls+Ave,+Cuyahoga+Falls,+OH+44221&output=embed',
}

// Today-aware open/closed helper (client-side only)
export function todayStatus(now = new Date()) {
  const dow = now.getDay() // 0 Sun .. 6 Sat
  const mins = now.getHours() * 60 + now.getMinutes()
  const open = (dow === 1 ? 15 : 13) * 60 // Monday opens 3:00 PM, else 1:00 PM
  const close = 22 * 60
  const openLabel = dow === 1 ? 'Opens at 3:00 PM' : 'Opens at 1:00 PM'
  if (mins < open) return { open: false, label: openLabel }
  if (mins >= close) return { open: false, label: 'Closed for the day' }
  return { open: true, label: 'Open now · until 10:00 PM' }
}
