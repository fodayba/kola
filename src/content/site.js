// Everything visitors read or see lives in this file.
// Swap the brand, contact details and photos here; the design adapts automatically.

const photo = (id, width = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
const still = (id, width = 1600) =>
  `https://images.pexels.com/videos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`

// PLACEHOLDERS: replace with her real business details.
export const brand = {
  name: 'Kola',
  fullName: 'Kola Events',
  tagline: 'Celebrations, made in Salone.',
  city: 'Freetown, Sierra Leone',
  email: 'hello@kolaevents.sl',
  phoneDisplay: '+232 76 000 000',
  phoneHref: '+23276000000',
  whatsapp: '23276000000',
  instagram: '', // e.g. 'https://instagram.com/kolaevents' (hidden while empty)
}

export const hero = {
  kicker: 'Event planning and design · Freetown',
  title: ['Life is worth', 'celebrating.'],
  body: 'Birthdays, children’s parties, corporate events, family traditions and weddings. We plan them, design them and run them, so you can simply enjoy them.',
  image: photo('9188450', 2000),
  alt: 'The sun setting over the Atlantic from a Freetown beach',
}

export const dayIntro = {
  title: 'One day, five celebrations.',
  body: 'A launch in the morning, a birthday party by lunch, a wedding at sunset. This is what a day with us can look like.',
}

// One day, five different events. Each chapter quietly shows part of the service.
export const chapters = [
  {
    id: 'morning',
    moment: 'Morning',
    icon: 'sunrise',
    tone: 'light',
    background: 'cream',
    event: 'Corporate events',
    title: 'Doors open at nine.',
    story:
      'Name badges laid out, the projector tested twice, coffee hot before the first guest arrives. Launches, conferences and staff days that make your brand look as good as it is.',
    handles: ['Venue, stage and AV', 'Guest registration', 'Branding and signage', 'Catering and coffee breaks'],
    images: [
      { src: photo('15621210'), alt: 'A banquet hall set in navy and gold for a corporate dinner' },
      { src: photo('29811325', 900), alt: 'Glasses of champagne ready for a toast' },
    ],
    layout: 'image-left',
  },
  {
    id: 'midday',
    moment: 'Midday',
    icon: 'sun',
    tone: 'light',
    background: 'apricot',
    event: 'Children’s parties',
    title: 'Small guests, big expectations.',
    story:
      'Balloons, games, a cake taller than the birthday girl, and parents who actually get to sit down. We plan children’s parties with the same care as everything else.',
    handles: ['Themes, décor and balloons', 'Entertainers and games', 'Cakes and child-friendly menus', 'Safety and supervision'],
    images: [{ src: still('7331508'), alt: 'A little girl holding a balloon at her birthday party' }],
    layout: 'image-right',
  },
  {
    id: 'afternoon',
    moment: 'Afternoon',
    icon: 'sun',
    tone: 'light',
    background: 'sunset',
    event: 'Family traditions',
    title: 'Two families, one celebration.',
    story:
      'A Put Stop engagement, a Pull Na Doe naming ceremony, a family thanksgiving. We work with your elders so every tradition is honoured and every guest is fed.',
    handles: ['Ceremony order and protocol', 'Matching family fabrics', 'Gifts and the calabash', 'Food for the whole compound'],
    images: [
      { src: photo('32126247'), alt: 'A couple in traditional attire standing together' },
      { src: photo('30110240', 900), alt: 'A mother in a printed dress holding her young son' },
    ],
    layout: 'image-left',
  },
  {
    id: 'evening',
    moment: 'Sunset',
    icon: 'sunset',
    tone: 'light',
    background: 'sunset',
    event: 'Weddings',
    title: 'The light, the vows, the moment.',
    story:
      'We time the ceremony to the sunset, dress the room while you say your vows, and have dinner ready the moment the photos are done.',
    handles: ['Venue sourcing', 'Design, florals and lighting', 'Catering and bar', 'Coordination on the day'],
    images: [
      { src: photo('34100932'), alt: 'A bride and groom smiling together on their wedding day' },
      { src: photo('28719725', 900), alt: 'A groom kissing his bride’s hand' },
    ],
    layout: 'image-right',
  },
  {
    id: 'night',
    moment: 'Night',
    icon: 'moon',
    tone: 'dark',
    background: 'indigo',
    event: 'Birthdays and parties',
    title: 'And then, the party.',
    story:
      'Thirtieths, sixtieths, anniversaries and nights out with no reason at all. Gumbe, Afrobeats and the song everybody waits for. We keep the floor full and the lights on.',
    handles: ['DJs, bands and performers', 'Sound, stage and lighting', 'Backup power at every event', 'Guest transport home'],
    images: [
      { src: photo('10165858'), alt: 'Friends gathered around a birthday cake with candles' },
      { src: photo('35372396', 900), alt: 'String lights glowing in the trees at night' },
    ],
    layout: 'image-left',
  },
]

// Replace with a real before-and-after pair from the same venue.
export const magic = {
  moment: 'Behind the magic',
  title: 'From an empty space to the place everyone remembers.',
  body: 'Drag across the photo. Most of our work happens before anyone arrives.',
  before: { src: photo('30767131'), alt: 'Rows of plain white chairs on a lawn before setup' },
  after: {
    src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=2000&q=85',
    alt: 'An outdoor aisle lined with chairs and towering pink and white floral arrangements',
  },
}

export const day = {
  moment: 'Behind the scenes',
  title: 'While you celebrate, we work.',
  body: 'Any event day, seen two ways.',
  rows: [
    {
      when: 'Morning',
      you: 'You sleep in. Seriously.',
      us: 'The décor arrives, the generators are tested and the flowers go into water.',
    },
    {
      when: 'Midday',
      you: 'You get ready without checking your phone.',
      us: 'Tables are dressed, the sound is checked and the caterers are on site.',
    },
    {
      when: 'Guests arrive',
      you: 'You greet the people you love.',
      us: 'We run the door, the seating and the welcome drinks.',
    },
    {
      when: 'The big moment',
      you: 'You cut the cake, give the speech or say I do.',
      us: 'We cue the music, cue the photographer and keep the programme on time.',
    },
    {
      when: 'Late',
      you: 'You dance until your feet hurt.',
      us: 'We look after the bar, the power and the cars home.',
    },
    {
      when: 'After',
      you: 'You go home happy.',
      us: 'We pack down, pay the vendors and hand the venue back spotless.',
    },
  ],
}

export const interlude = {
  title: 'Tomorrow, we do it all again.',
  body: 'Different people, different celebrations. The same care every time.',
}

export const celebrations = {
  moment: 'Next morning',
  title: 'Every kind of celebration.',
  body: 'If it brings people together, we can plan it.',
  items: [
    { name: 'Corporate events', text: 'Launches, conferences, retreats, staff parties and client dinners.', image: photo('15621210', 900) },
    { name: 'Birthdays and milestones', text: 'Thirtieths, sixtieths, anniversaries and graduations, big or intimate.', image: photo('10165858', 900) },
    { name: 'Children’s parties', text: 'Themed birthdays with games, entertainers and safety built in.', image: still('7331508', 900) },
    { name: 'Pull Na Doe', text: 'Naming ceremonies that welcome a new baby into the family.', image: photo('30110240', 900) },
    { name: 'Put Stop', text: 'The traditional engagement, arranged with the respect it deserves.', image: photo('32126247', 900) },
    { name: 'Weddings', text: 'Church, mosque, beach or garden, from the ceremony to the after-party.', image: photo('34100932', 900) },
    { name: 'December homecomings', text: 'Reunions and parties for everyone coming home for the holidays.', image: photo('17273200', 900) },
  ],
}

export const services = {
  title: 'Ways to work with us.',
  body: 'Choose as much or as little help as you need.',
  note: 'Every event is quoted individually. Tell us about yours and we will send a clear, itemised quote.',
  items: [
    {
      name: 'Full planning',
      summary: 'From the first idea to the last guest.',
      bestFor: 'Large celebrations, corporate events and anyone planning from abroad.',
      includes: ['Budget, timeline and planning calls', 'Venue and vendor sourcing', 'Design, décor and styling', 'Invitations and guest list', 'Full coordination on the day'],
    },
    {
      name: 'Partial planning',
      summary: 'You have started. We will help you finish.',
      bestFor: 'Hosts with a venue booked and a few vendors in place.',
      includes: ['A review of your plans so far', 'Trusted vendor recommendations', 'Design support', 'Coordination for the final weeks'],
    },
    {
      name: 'Day-of coordination',
      summary: 'You planned it. We will run it.',
      bestFor: 'Hosts who want to enjoy the day instead of managing it.',
      includes: ['A detailed run-of-show', 'Vendor confirmations in the final week', 'Our team on site all day', 'Setup and pack-down'],
    },
    {
      name: 'Design and styling',
      summary: 'Make the room unforgettable.',
      bestFor: 'Events that already have an organiser but need a creative eye.',
      includes: ['Concept and mood board', 'Décor, florals and balloons', 'Lighting design', 'Installation on the day'],
    },
  ],
}

export const places = {
  title: 'Where we celebrate.',
  body: 'Freetown and the Peninsula are full of beautiful places to gather. A few of our favourites:',
  items: [
    { name: 'Lumley Beach', text: 'Sunset parties and beachfront receptions.' },
    { name: 'Aberdeen', text: 'Waterfront hotels, restaurants and rooftop dinners.' },
    { name: 'Hill Station', text: 'Garden parties with views over the city.' },
    { name: 'River No. 2', text: 'White sand and a river mouth for intimate gatherings.' },
    { name: 'Tokeh and Lakka', text: 'Team retreats and beach weekends outside the city.' },
    { name: 'Banana Islands', text: 'Boat-in celebrations for the adventurous.' },
    { name: 'Hotels and halls', text: 'Conferences, galas and launches in the city.' },
    { name: 'The family home', text: 'Compound gatherings, naming ceremonies and Put Stop.' },
  ],
}

export const abroad = {
  title: 'Planning from London, Washington or Toronto?',
  body: 'Many of our clients are coming home to celebrate. We become your team on the ground.',
  points: [
    { title: 'Calls on your schedule', text: 'Video planning sessions that work with your time zone.' },
    { title: 'Vendors checked in person', text: 'We visit venues and meet suppliers so you never have to guess.' },
    { title: 'Clear budgets', text: 'Itemised costs and a receipt for every payment.' },
    { title: 'Guests looked after', text: 'Airport pickups from Lungi, water-taxi transfers and help with places to stay.' },
  ],
  note: 'December dates book up fast. If you are coming home for the holidays, start early.',
}

export const faqs = [
  {
    q: 'How far ahead should we book?',
    a: 'Birthdays, children’s parties and corporate events can often be planned in a few weeks. For large events and weddings, six to twelve months is ideal. December fills up first.',
  },
  {
    q: 'Do you plan corporate events?',
    a: 'Yes. Launches, conferences, retreats, staff parties and client dinners. We provide proper quotes and invoices for your finance team.',
  },
  {
    q: 'Do you plan children’s parties?',
    a: 'Yes, and we love them. We handle themes, décor, cakes, entertainers and games, and we always plan for supervision and safety.',
  },
  {
    q: 'Can you plan traditional ceremonies?',
    a: 'Yes. We regularly plan Put Stop engagements and naming ceremonies, and we work closely with your elders to get the protocol right.',
  },
  {
    q: 'Do you work outside Freetown?',
    a: 'Yes. We plan across the Peninsula and beyond. Travel and accommodation for our team are included in your quote.',
  },
  {
    q: 'What happens if the power goes out?',
    a: 'Every event we run has backup power and a fuel plan. Most guests never notice.',
  },
  {
    q: 'What if it rains?',
    a: 'Rainy season runs roughly from May to October. For outdoor events we always plan tents or an indoor backup.',
  },
  {
    q: 'How do payments work?',
    a: 'A deposit secures your date. The rest is paid in stages agreed up front, with an itemised breakdown for every payment.',
  },
]

export const enquiry = {
  moment: 'Let’s talk',
  title: 'Tell us what you’re celebrating.',
  body: 'A few details are enough to start. Your message opens in WhatsApp or email, so nothing is sent until you press send.',
  eventTypes: ['Birthday', 'Children’s party', 'Corporate', 'Wedding', 'Put Stop', 'Pull Na Doe', 'Something else'],
  guestOptions: ['Under 30', '30 to 100', '100 to 250', '250 to 500', 'More than 500', 'Not sure yet'],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

// Each page lives at a different time of day, so the site keeps the feeling of the homepage.
export const pages = {
  events: {
    moment: 'Midday',
    icon: 'sun',
    sky: '#f9e4b4',
    sun: { x: 74, y: 30, size: 240, color: '#ffecb0' },
    kicker: 'Events',
    title: 'Every kind of celebration.',
    body: 'Corporate mornings, children’s parties, family traditions, weddings and birthdays. If it brings people together, we can plan it.',
  },
  services: {
    moment: 'Afternoon',
    icon: 'sun',
    sky: '#f4c190',
    sun: { x: 78, y: 42, size: 280, color: '#ffbe62' },
    kicker: 'Services',
    title: 'As much help as you need.',
    body: 'Full planning, a helping hand, or someone to run the day. Here is exactly what each option includes and how we work.',
  },
  about: {
    moment: 'Sunset',
    icon: 'sunset',
    sky: '#e2734a',
    sun: { x: 76, y: 88, size: 440, color: '#ff9445' },
    kicker: 'About',
    title: 'Made in Salone, with care.',
    body: 'A Freetown event studio for people who want their celebrations to feel personal, look beautiful and run on time.',
  },
  contact: {
    tone: 'dark',
    moment: 'Tonight',
    icon: 'moonStar',
    sky: '#10133a',
    sun: null,
    kicker: 'Contact',
    title: 'Let’s plan something.',
    body: 'Tell us what you’re celebrating. We reply to every message, usually within a day.',
  },
}

// The detail behind each event type, shown in full on the Events page.
export const events = [
  {
    id: 'corporate',
    cta: 'Plan a corporate event',
    name: 'Corporate events',
    enquiry: 'Corporate',
    short: 'Launches, conferences, retreats, staff parties and client dinners.',
    text: 'Events that make your organisation look as good as it is. We handle the logistics, the guests and the details, and give your finance team proper quotes and invoices.',
    handles: ['Venue, stage and AV', 'Guest registration and name badges', 'Branding and signage', 'Catering and coffee breaks', 'Speakers and programme timing', 'Itemised invoices'],
    image: photo('15621210', 1200),
    alt: 'A banquet hall set in navy and gold for a corporate dinner',
  },
  {
    id: 'birthdays',
    cta: 'Plan a birthday',
    name: 'Birthdays and milestones',
    enquiry: 'Birthday',
    short: 'Thirtieths, sixtieths, anniversaries and graduations.',
    text: 'From an intimate dinner to a party for three hundred. We find the venue, build the theme and keep the night going, so you can enjoy your own celebration.',
    handles: ['Themes and décor', 'Cakes and catering', 'DJs, bands and MCs', 'Photography', 'Backup power', 'Guest transport home'],
    image: photo('10165858', 1200),
    alt: 'Friends gathered around a birthday cake with candles',
  },
  {
    id: 'kids',
    cta: 'Plan a children’s party',
    name: 'Children’s parties',
    enquiry: 'Children’s party',
    short: 'Themed birthdays with games, entertainers and safety built in.',
    text: 'Balloons, games, a cake taller than the birthday girl, and parents who actually get to sit down. We plan children’s parties with the same care as everything else.',
    handles: ['Themes, décor and balloons', 'Entertainers and games', 'Cakes and child-friendly menus', 'Party bags', 'Safety and supervision', 'Setup and clean-up'],
    image: still('7331508', 1200),
    alt: 'A little girl holding a balloon at her birthday party',
  },
  {
    id: 'pull-na-doe',
    cta: 'Plan a Pull Na Doe',
    name: 'Pull Na Doe',
    enquiry: 'Pull Na Doe',
    short: 'Naming ceremonies that welcome a new baby into the family.',
    text: 'Elders seated in the shade, breakfast laid out, and the whole family gathered to hear the new name. We take care of the arrangements so the parents can be fully present.',
    handles: ['Family protocol and elders', 'Seating, shade and comfort', 'Breakfast and refreshments', 'Matching family fabrics', 'Photography', 'Gifts and keepsakes'],
    image: photo('30110240', 1200),
    alt: 'A mother in a printed dress holding her young son',
  },
  {
    id: 'put-stop',
    cta: 'Plan a Put Stop',
    name: 'Put Stop',
    enquiry: 'Put Stop',
    short: 'The traditional engagement, arranged with the respect it deserves.',
    text: 'The calabash is carried in, the families take their places and the negotiations begin. We work with your elders to get every part of the tradition right.',
    handles: ['Ceremony order and protocol', 'Gifts and the calabash', 'Matching family fabrics', 'Catering for both families', 'Seating and décor', 'Photography'],
    image: photo('32126247', 1200),
    alt: 'A couple in traditional attire standing together',
  },
  {
    id: 'weddings',
    cta: 'Plan a wedding',
    name: 'Weddings',
    enquiry: 'Wedding',
    short: 'Church, mosque, beach or garden, from the ceremony to the after-party.',
    text: 'We time the ceremony to the light, dress the room while you say your vows, and have dinner ready the moment the photos are done.',
    handles: ['Venue sourcing', 'Design, florals and lighting', 'Catering and bar', 'Music and entertainment', 'Guest list and RSVPs', 'Coordination on the day'],
    image: photo('34100932', 1200),
    alt: 'A bride and groom smiling together on their wedding day',
  },
  {
    id: 'homecomings',
    cta: 'Plan a homecoming',
    name: 'December homecomings',
    enquiry: 'Something else',
    short: 'Reunions and parties for everyone coming home for the holidays.',
    text: 'December is when the whole family is finally in one place. We plan reunions, parties and get-togethers around everyone’s flights, and we start early because the month fills up fast.',
    handles: ['Planning from abroad', 'Venue and catering', 'Airport pickups from Lungi', 'Family reunions and parties', 'Photography', 'Help with places to stay'],
    image: photo('17273200', 1200),
    alt: 'Women in matching traditional dress at a family celebration',
  },
]

export const process = [
  { title: 'Tell us your plans', text: 'Send a message with the date, the occasion and roughly how many guests. A rough idea is enough.' },
  { title: 'Get a clear quote', text: 'We call to understand what you want, then send an itemised quote with no hidden extras.' },
  { title: 'We plan it together', text: 'A deposit secures your date. We book vendors and keep you updated at every step.' },
  { title: 'You enjoy the day', text: 'Our team runs everything on the day, from setup to the last car home.' },
]

export const alwaysIncluded = [
  { title: 'Backup power', text: 'Generators and a fuel plan at every event.' },
  { title: 'A rain plan', text: 'Tents or an indoor backup for anything outdoors.' },
  { title: 'Trusted vendors', text: 'Caterers, decorators and DJs we have worked with before.' },
  { title: 'Itemised costs', text: 'A clear breakdown and a receipt for every payment.' },
]

export const payments = {
  title: 'How payments work.',
  points: [
    'A deposit secures your date.',
    'The balance is paid in stages agreed before we begin.',
    'Every payment comes with an itemised breakdown and a receipt.',
    'Corporate clients receive formal invoices.',
  ],
}

// PLACEHOLDER: replace with her own words.
export const about = {
  story: {
    title: 'Hello, I’m the one behind Kola.',
    paragraphs: [
      'I grew up in Freetown surrounded by celebrations. Naming ceremonies in the compound, weddings that spilled into the street, aunties cooking for three hundred people without breaking a sweat.',
      'I started Kola because I love bringing people together, and because I believe every celebration, big or small, deserves to be planned with care.',
      'Today we plan corporate events, children’s parties, family traditions and weddings across Freetown and the Peninsula. Every one of them gets the same attention to detail.',
    ],
    image: photo('17273200', 1200),
    alt: 'Women in matching traditional dress at a family celebration',
  },
  values: [
    { title: 'Personal', text: 'Your event should feel like you, not like the last one we planned.' },
    { title: 'Calm', text: 'We stay unflustered so you can relax. Problems get solved quietly.' },
    { title: 'Honest', text: 'Clear prices, realistic timelines and straight answers.' },
    { title: 'Rooted', text: 'We know Freetown’s venues, vendors, traditions and weather.' },
  ],
  roots: {
    title: 'Why gara?',
    text: 'The pattern you see across this site comes from gara, the hand-dyed cloth Sierra Leone is famous for. Every piece is made by hand and no two are the same. That is how we think about events.',
  },
}

// The three questions people ask first, answered right on the homepage.
export const goodToKnow = [
  { title: 'Do you plan more than weddings?', text: 'Yes. Corporate events, birthdays, children’s parties and family traditions make up most of what we do.' },
  { title: 'What if the power goes out?', text: 'Every event we run has backup power and a fuel plan. Most guests never notice.' },
  { title: 'How far ahead should I book?', text: 'Smaller events can often be planned in a few weeks. For big ones, aim for six months. December fills up first.' },
]
