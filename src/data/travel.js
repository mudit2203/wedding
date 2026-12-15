/*
 * Venue & Travel page content. Weather figures are typical late-January
 * values for Jaipur. Distances and recommendations are placeholders to confirm.
 */
export const venuePhotos = [
  { file: 'palace-front', alt: 'The white façade of Roop Garh Palace', ratio: '4 / 3', maxWidth: 1280 },
  { file: 'palace-evening', alt: 'Roop Garh Palace terraces and lawn at dusk', ratio: '3 / 2', maxWidth: 1280 },
  { file: 'grounds', alt: 'The palace grounds and stepped amphitheatre', ratio: '1 / 1', maxWidth: 700 },
]

/** The two sizes each venue picture is saved at, as an <img> srcSet. */
export function venueSources(photo) {
  const small = `/images/venue/${photo.file}-640.webp`
  const large = `/images/venue/${photo.file}-1280.webp`
  return { src: photo.maxWidth > 640 ? large : small, srcSet: `${small} 640w, ${large} ${photo.maxWidth}w` }
}

export const gettingThere = [
  {
    title: 'By air',
    text: 'Fly into Jaipur International Airport (JAI). It has direct flights from most major Indian cities.',
  },
  {
    title: 'By train',
    text: 'Jaipur Junction is well connected to Delhi, Mumbai and Ahmedabad. Gandhinagar Jaipur is a quieter alternative.',
  },
  {
    title: 'By road',
    text: 'Jaipur is about five hours from Delhi on the expressway. Parking is available at the palace.',
  },
]

export const weather = {
  day: '22°C',
  night: '8°C',
  note: 'Typical for Jaipur in late January, not a forecast: bright, dry days and cold nights. Pack a shawl or jacket for the evening events.',
}

/* Small comforts at the venue, shown beside the weather under Good to know. */
export const comforts = [
  { icon: 'makeup', title: 'Makeup', text: 'Makeup for women available.' },
  { icon: 'iron', title: 'Ironing', text: 'Ironing available.' },
  { icon: 'chai', title: 'Chai & Maggi', text: '24x7 chai, coffee and your favourite steaming Maggi.' },
]

export const explore = [
  { kind: 'See', name: 'Amer Fort', note: 'Go early, before the crowds and the heat.' },
  { kind: 'See', name: 'Hawa Mahal', note: 'Best seen from the rooftop cafés across the road.' },
  { kind: 'See', name: 'Jal Mahal', note: 'A quiet stop at sunset on the way back from Amer.' },
  { kind: 'Eat', name: 'Old city kachori', note: 'Pyaaz kachori for breakfast. Trust us.' },
  { kind: 'Shop', name: 'Johari & Bapu Bazaar', note: 'Jewellery, bandhani, juttis and block prints.' },
  { kind: 'Pray', name: 'Govind Dev Ji Temple', note: 'Our family’s blessing; the morning aarti is beautiful.' },
]

export const faqs = [
  {
    question: 'Where should we stay?',
    answer: 'Rooms at Roop Garh Palace are reserved for family on 26 and 27 January. We will share details with you directly.',
  },
  {
    question: 'Will there be transport between events?',
    answer: 'Yes. Shuttles will run between the hotels and the palace. Timings will be shared closer to the date.',
  },
  {
    question: 'Are children welcome?',
    answer: 'Of course. It wouldn’t be a family wedding without them.',
  },
  {
    question: 'Who do we call if we get lost?',
    answer: 'Call or WhatsApp any of the family contacts on the Contact page. Someone will always pick up.',
  },
]
