// All site content lives here. Edit this file to change names, dates, photos and lists.

export const couple = {
  names: 'Brian & Sandra',
  initials: 'B & S',
  hashtag: '#BrianAndSandra2027',
  roomCode: 'BRIANSANDRA27',
  venue: 'Lakeview Estate',
  town: 'Niagara-on-the-Lake',
  dateLong: 'Saturday, 11 September 2027',
  dateShort: '11 September 2027',
  rsvpBy: '1 August 2027',
}

export const weddingDate = new Date('2027-09-11T16:30:00')
export const rsvpDeadline = new Date('2027-08-01T23:59:59')

// Placeholder photo: a gold-on-dark card with a label.
// To use real photos, put files in public/images/ and replace ph('…') with '/images/your-file.jpg'.
const ph = (label, hue) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},25%,22%)"/><stop offset="1" stop-color="hsl(${hue},20%,8%)"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><rect x="24" y="24" width="752" height="552" fill="none" stroke="#C9A961" stroke-opacity=".5"/><text x="400" y="315" text-anchor="middle" font-family="Georgia,serif" font-size="44" fill="#E6D3A0">${label}</text></svg>`,
  )

export const photos = {
  bride: '/images/bride.jpg',
  groom: '/images/groom.jpg',
  together: '/images/together.jpg',
  met: '/images/met.jpg',
  proposal: '/images/proposal.jpg',
  forever: '/images/florence-8.jpg',
  guest1: ph('Guest Photo 1', 260),
  guest2: ph('Guest Photo 2', 160),
  guest3: ph('Guest Photo 3', 60),
  guest4: ph('Guest Photo 4', 300),
}

// Home hero background. `pos` is the CSS object-position that keeps faces in frame on wide screens.
export const carousel = [
  { src: '/images/florence-6.jpg', pos: '50% 59%', alt: 'Brian and Sandra holding hands in front of the Florence Duomo' },
  { src: '/images/florence-1.jpg', pos: '50% 66%', alt: 'Brian lifting Sandra in a cobbled Florence street' },
  { src: '/images/florence-7.jpg', pos: '50% 32%', alt: 'Brian and Sandra sitting on a bridge over the Arno' },
  { src: '/images/florence-4.jpg', pos: '50% 85%', alt: 'Brian and Sandra walking hand in hand toward the Duomo' },
  { src: '/images/florence-2.jpg', pos: '50% 28%', alt: 'Brian and Sandra about to kiss beside a studded wooden door' },
  { src: '/images/florence-3.jpg', pos: '50% 80%', alt: 'Brian twirling Sandra in Piazza della Signoria at golden hour' },
  { src: '/images/florence-8.jpg', pos: '50% 32%', alt: 'Brian and Sandra posing on the bridge wall by the river' },
  { src: '/images/florence-5.jpg', pos: '50% 27%', alt: 'Close-up of Sandra’s hands, engagement ring and beaded shoes' },
]

export const gallery = [
  photos.bride, photos.groom, photos.together, photos.met, photos.proposal, photos.forever,
  photos.guest1, photos.guest2, photos.guest3,
]

export const attireLooks = [photos.met, photos.proposal, photos.forever]

export const guestPhotos = [
  { src: photos.guest1, me: true, fav: false },
  { src: photos.guest2, me: false, fav: true },
  { src: photos.guest3, me: true, fav: false },
  { src: photos.guest4, me: false, fav: false },
]

export const story = [
  {
    img: photos.met,
    title: 'How We Met',
    text: 'A rainy Tuesday, one umbrella, and a bookshop in Kensington Market. Sandra reached for the last copy — Brian was already holding it. They split the book, then coffee, then the whole afternoon.',
  },
  {
    img: photos.proposal,
    title: 'The Proposal',
    text: 'Three years later, back in that same bookshop, Brian hid the ring inside a hollowed-out copy of their book. Sandra said yes before he finished the question.',
  },
]

// Demo invitations: RSVP and guest photos look guests up by email or phone.
export const guests = [
  { name: 'Alex Morgan', email: 'alex@example.com', phone: '4165550123', plusOne: true },
  { name: 'Priya Shah', email: 'priya@example.com', phone: '4165550456', plusOne: false },
  { name: 'Jordan Lee', email: 'jordan@example.com', phone: '4165550789', plusOne: true },
]

export const seating = {
  alex: 'Table 4 — Garden Row',
  priya: 'Table 2 — Lakeside',
  jordan: 'Table 7 — Terrace',
  sandra: 'Head Table',
  brian: 'Head Table',
}

export const schedule = [
  {
    day: 'Friday 10 Sep',
    items: [
      { time: '6:00 PM', title: 'Welcome Drinks', venue: 'The Garden Terrace', dress: 'Casual chic', date: '20270910', hm: '1800', mins: 120 },
    ],
  },
  {
    day: 'Saturday 11 Sep — Wedding Day',
    items: [
      { time: '4:30 PM', title: 'Ceremony', venue: 'Lakeview Estate Lawn', dress: 'Garden formal', date: '20270911', hm: '1630', mins: 60 },
      { time: '5:30 PM', title: 'Cocktail Hour', venue: 'The Terrace', dress: 'Garden formal', date: '20270911', hm: '1730', mins: 90 },
      { time: '7:00 PM', title: 'Reception & Dinner', venue: 'The Grand Hall', dress: 'Garden formal', date: '20270911', hm: '1900', mins: 240 },
      { time: '11:00 PM', title: 'Dancing & After-Party', venue: 'The Grand Hall', dress: '', date: '20270911', hm: '2300', mins: 120 },
    ],
  },
  {
    day: 'Sunday 12 Sep',
    items: [
      { time: '10:00 AM', title: 'Farewell Brunch', venue: 'Lakeview Bistro', dress: 'Casual', date: '20270912', hm: '1000', mins: 120 },
    ],
  },
]

export const entrees = [
  'Herb-crusted chicken',
  'Pan-seared salmon',
  'Beef tenderloin',
  'Wild mushroom risotto (vegetarian)',
]

export const gifts = [
  { n: 'Stand Mixer — West Elm', price: 565, raised: 565, star: false },
  { n: 'Dinnerware Set for 12 — Fable', price: 904, raised: 620, star: true },
  { n: 'Espresso Machine', price: 1356, raised: 300, star: true },
  { n: 'Luggage Set — Quince', price: 452, raised: 452, star: false },
  { n: 'Cookware Set — Misen', price: 678, raised: 120, star: false },
  { n: 'Linen Bedding Set', price: 395, raised: 80, star: false },
]

export const honeymoon = [
  { n: 'Flights to Santorini', price: 1800, raised: 900 },
  { n: 'Sunset Dinner in Oia', price: 250, raised: 250 },
  { n: 'Catamaran Excursion', price: 400, raised: 140 },
]

export const houseFund = { n: 'House Fund', price: 10000, raised: 4200 }
export const eTransferEmail = 'gifts@example.com'

export const palette = [
  ['Sage', '#A8B09A'], ['Blush', '#E3C5C5'], ['Dusty Blue', '#A9BCCB'], ['Champagne', '#D9C7A5'],
  ['Terracotta', '#C08552'], ['Cream', '#F1EAD8'], ['Olive', '#6B7052'], ['Charcoal', '#3A3A36'],
]

export const attireEncourage = ['Light linen & breathable fabrics', 'Pastels & garden florals', 'Block heels, loafers, dress sandals']
export const attireAvoid = ['White, ivory & cream', 'Black & heavy fabrics', 'Neons', 'Sage & blush (reserved for the wedding party)']

export const faq = [
  ['Are children invited?', 'This is an adults-only celebration, except for children in the wedding party.'],
  ['What is the RSVP deadline?', 'Please reply by 1 August 2027. You can edit your RSVP and menu choice any time before then.'],
  ['Can I book outside the room block?', 'Yes — but the block rate is guaranteed until 15 July 2027 and shuttles only run from the block hotel.'],
  ['What if I cannot attend?', 'We will miss you! Please RSVP “declines” so we can plan, and raise a glass with us from afar.'],
  ['Is there parking?', 'Free valet parking at the estate from 3:30 PM.'],
  ['Can I take photos?', 'The ceremony is unplugged; after that, snap away and upload to Guest Photos!'],
]

export const thingsToDo = [
  ['Beach & Water', 'Niagara Beach Day', 'Swim, paddleboard and picnic at Sunset Beach.'],
  ['Food & Wine', 'Winery Tour', 'Tastings at three estate wineries on the Niagara Wine Route.'],
  ['Culture', 'Old Town Stroll', 'Boutiques, galleries and the Shaw Festival theatre.'],
  ['Spa', 'Estate Spa Morning', 'Massages and the thermal pools — book ahead.'],
  ['Adventure', 'Jet Boat Tour', 'Whirlpool Rapids jet boats from the dock.'],
  ['Day Trip', 'Niagara Falls', '30 minutes away — falls, Clifton Hill and the gondola.'],
]
export const thingCategories = ['All', 'Beach & Water', 'Food & Wine', 'Culture', 'Spa', 'Adventure', 'Day Trip']

export const spotifyPlaylist = 'https://open.spotify.com/embed/playlist/37i9dQZF1DX3PIPIT6lEg5?utm_source=generator'

// Page order drives the nav, the hub cards and the previous/next links.
export const pages = [
  { id: 'home', label: 'Home', icon: 'house' },
  { id: 'story', label: 'Our Story', short: 'Story', icon: 'book' },
  { id: 'gallery', label: 'Gallery', icon: 'frame' },
  { id: 'guestphotos', label: 'Guest Photos', icon: 'camera' },
  { id: 'schedule', label: 'Schedule', icon: 'calendar' },
  { id: 'rsvp', label: 'RSVP', icon: 'envelope' },
  { id: 'menu', label: 'Menu', icon: 'cutlery' },
  { id: 'registry', label: 'Registry', icon: 'gift' },
  { id: 'travel', label: 'Travel & Stay', short: 'Travel', icon: 'compass' },
  { id: 'attire', label: 'Attire', icon: 'hanger' },
  { id: 'things', label: 'Things To Do', icon: 'sprig' },
  { id: 'seating', label: 'Find Your Table', icon: 'chair' },
  { id: 'faq', label: 'FAQ', icon: 'question' },
  { id: 'guestbook', label: 'Guest Book', icon: 'quill' },
]
// Shown directly in the desktop nav; the rest go under "More".
export const mainNav = ['home', 'story', 'gallery', 'schedule', 'rsvp', 'registry', 'travel']
