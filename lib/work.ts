export type ClientId = 'lagoon' | 'kandy' | 'brillia' | 'pourhouse'
export type PointId = 'do' | 'how' | 'made' | 'contact'

export const POINTS: { id: PointId; label: string }[] = [
  { id: 'do', label: 'What they do' },
  { id: 'how', label: 'How they work' },
  { id: 'made', label: 'What they’ve made' },
  { id: 'contact', label: 'How to reach them' },
]

export type Client = {
  id: ClientId
  name: string
  type: string
  url: string
  points: Record<PointId, string>
  result: { stat: string; label: string }
  quote: string
  person: string
  role: string
}

export const CLIENTS: Client[] = [
  {
    id: 'lagoon',
    name: 'Lagoon Stays',
    type: 'Booking site',
    url: 'lagoonstays.lk',
    points: {
      do: 'Four private villas on the quiet end of Mirissa, made for slow beach holidays.',
      how: 'Private chef, airport pickup and free cancellation, answered before guests ask.',
      made: 'Every villa, room by room, so guests can picture their stay before they book.',
      contact: 'Dates and guests in one bar. Two taps to a booking request.',
    },
    result: { stat: '2×', label: 'direct bookings in the first three months' },
    quote: 'Our bookings doubled. Guests now arrive already knowing which villa they want.',
    person: 'Nadia Fernando',
    role: 'Owner, Lagoon Stays',
  },
  {
    id: 'kandy',
    name: 'Kandy Clay',
    type: 'Online store',
    url: 'kandyclay.com',
    points: {
      do: 'Small-batch stoneware, thrown by hand in a studio in Kandy.',
      how: 'Thrown, glazed and fired in-house, then shipped island-wide in three days.',
      made: 'The current collection, with real prices and what’s still in stock.',
      contact: 'Studio hours for visitors, and a WhatsApp button for custom orders.',
    },
    result: { stat: '38%', label: 'of all sales now come from the online store' },
    quote: 'People message us saying they felt like they’d visited the studio before buying.',
    person: 'Ravi Perera',
    role: 'Founder, Kandy Clay',
  },
  {
    id: 'brillia',
    name: 'Brillia',
    type: 'Consulting',
    url: 'brillia.co',
    points: {
      do: 'A strategy studio that writes growth plans teams can actually ship.',
      how: 'Audit, plan, ship: a fixed 30-day method, laid out step by step.',
      made: 'Results from past clients, in numbers, not adjectives.',
      contact: 'A free 20-minute call, booked straight into the founder’s calendar.',
    },
    result: { stat: '24', label: 'discovery calls booked in the first month' },
    quote: 'Super reliable, super fast. The site explains our method better than I do on calls.',
    person: 'Amaya Gunasekara',
    role: 'Founder, Brillia',
  },
  {
    id: 'pourhouse',
    name: 'Pour House',
    type: 'Ordering site',
    url: 'pourhouse.lk',
    points: {
      do: 'A neighbourhood specialty café in Colombo 07.',
      how: 'Single-origin beans from Nuwara Eliya, roasted every Monday.',
      made: 'Today’s menu and prices, the same as the board behind the counter.',
      contact: 'Order ahead and pick up in eight minutes, or find them on the map.',
    },
    result: { stat: '41%', label: 'of morning orders are now placed ahead online' },
    quote: 'No surprises at launch. Regulars were ordering ahead within the first week.',
    person: 'Dinesh Silva',
    role: 'Co-owner, Pour House',
  },
]
