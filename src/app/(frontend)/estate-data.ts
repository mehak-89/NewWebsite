export const nav = ['Home', 'Properties', 'Services', 'About', 'Blog', 'Contact']
export const categories = ['All Properties', 'Apartments', 'Villas', 'Plots', 'Commercial']
export const phone = '+91 92783 00001'
export const email = 'hello@firstkeyestate.com'
const phoneDigits = phone.replace(/\s/g, '')
export const call = `tel:${phoneDigits}`
export const whatsapp = `https://wa.me/${phoneDigits.slice(1)}`
export const address = 'First Key Estate · Golf Course Road, Sector 54, Gurugram, Haryana'
export const estateImg = (name: string) => `/estate/${name}.webp`

export type Property = { slug: string; title: string; type: string; location: string; intent: 'Buy' | 'Rent'; price: number; amount: string; beds?: number; baths?: number; area: string; image: string; badge: string; description: string; amenities: string[] }
export const properties: Property[] = [
  { slug: 'the-emerald-residences', title: 'The Emerald Residences', type: 'Apartments', location: 'Golf Course Road, Gurugram', intent: 'Buy', price: 24500000, amount: '₹2.45 Cr', beds: 3, baths: 3, area: '1,850 sq ft', image: 'listing-0', badge: 'FEATURED', description: 'A light-filled corner residence with wraparound balconies, landscaped courtyards, and easy access to the Rapid Metro. The open living and dining rooms overlook the gardens.', amenities: ['Landscaped courtyard', 'Fitness studio', 'Covered parking', '24-hour security'] },
  { slug: 'the-terrace-villa', title: 'The Terrace Villa', type: 'Villas', location: 'DLF Phase 1, Gurugram', intent: 'Buy', price: 58000000, amount: '₹5.80 Cr', beds: 4, baths: 5, area: '3,600 sq ft', image: 'listing-1', badge: 'FOR SALE', description: 'A contemporary four-bedroom home built around its private garden. Large sliding doors connect the ground floor to a shaded terrace for outdoor dining.', amenities: ['Private garden', 'Roof terrace', 'Two-car parking', 'Utility room'] },
  { slug: 'skyline-business-centre', title: 'Skyline Business Centre', type: 'Commercial', location: 'Cyber City, Gurugram', intent: 'Rent', price: 125000, amount: '₹1.25 L / mo', area: '2,400 sq ft', image: 'listing-2', badge: 'FOR LEASE', description: 'A bright, flexible office suite in a well-connected business district. The floor plate supports both meeting rooms and an open workspace.', amenities: ['Power backup', 'Visitor parking', 'Elevator access', 'Reception desk'] },
  { slug: 'aravalli-garden-plot', title: 'Aravalli Garden Plot', type: 'Plots', location: 'Sohna, Gurugram', intent: 'Buy', price: 16500000, amount: '₹1.65 Cr', area: '2,250 sq ft', image: 'team-0', badge: 'FOR SALE', description: 'A level residential plot on a quiet landscaped street with room to design a house and garden. Site dimensions and local building rules are available on request.', amenities: ['Gated community', 'Paved access road', 'Water connection nearby', 'Neighborhood park'] },
  { slug: 'the-parkview-suite', title: 'The Parkview Suite', type: 'Apartments', location: 'Golf Course Road, Gurugram', intent: 'Rent', price: 85000, amount: '₹85,000 / mo', beds: 2, baths: 2, area: '1,420 sq ft', image: 'listing-3', badge: 'FOR RENT', description: 'A furnished apartment with leafy views and a thoughtfully laid-out living area, a short walk from shops and the Rapid Metro.', amenities: ['Furnished interiors', 'Balcony', 'Covered parking', '24-hour security'] },
]

export const services = [
  ['home', 'Buy a Property', 'Find a home that fits how you live, with curated shortlists and guided visits.'],
  ['tag', 'Sell a Property', 'Get an informed valuation and a clear plan to reach the right buyers.'],
  ['key', 'Rent a Property', 'Find a rental that fits your needs and get help reviewing the lease.'],
  ['building', 'Property Management', 'Keep your property in good hands with tenant and maintenance coordination.'],
  ['trend', 'Investment Advisory', 'Compare neighborhoods, rental yields, and long-term potential before you invest.'],
  ['document', 'Legal & Documentation', 'Know which documents to verify and what to expect at closing.'],
] as const

export const articles = [
  { title: 'A first-time buyer’s guide to Gurugram', category: 'BUYING GUIDE', time: '6 min read', image: 'listing-0', intro: 'Start with the commute you’re willing to make, not the largest home your budget allows. Visit your shortlisted neighborhoods on a weekday and a weekend.', detail: 'Ask for the RERA registration, approved floor plan, and an itemized cost sheet. Budget for stamp duty, registration, maintenance deposits, and moving costs in addition to the purchase price. Have a local lawyer check the agreement before you sign.' },
  { title: 'What to look for in a rental investment', category: 'INVESTMENT', time: '5 min read', image: 'listing-2', intro: 'Look beyond the advertised yield. A property with reliable occupancy and low running costs can outperform one that rents for more on paper.', detail: 'Compare signed rents for similar properties and account for vacancies, repairs, and society fees. Check nearby employment hubs and transport access, then calculate your yield after costs to compare opportunities on equal terms.' },
  { title: 'Five things to check on a property visit', category: 'PROPERTY TIPS', time: '4 min read', image: 'listing-3', intro: 'A good visit tells you how a home feels beyond the listing photos. Plan enough time to check daylight, ventilation, and noise.', detail: 'Look for water stains and open a few windows to check airflow. Test water pressure, check mobile reception, and walk from the property to nearby transport or shops. Ask what fixtures and parking spaces are included before you leave.' },
]
