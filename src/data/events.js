/*
 * The celebrations, split into the bride's side and the groom's side. Each
 * side lists its own days; the events at Roop Garh Palace on 26 and 27 January
 * are shared, so they are written once below and placed on both sides.
 *
 * `sky` sets the colour of the painted sky behind each event card to match its
 * time of day. `dressCode` links to an entry in dressCodes.js. `venue` is one
 * of `venues` below.
 *
 * `art` (optional) puts a picture on the event card in place of the painted
 * sky: add public/images/celebrations/<art>-640.webp and -1280.webp, then set
 * `art: { src: '<art>', alt: 'what it shows' }` on the event. Add
 * `focus: 'center 80%'` to keep a low-placed subject in view when cropped, and
 * `wide: true` for a landscape picture: the card then takes the full row.
 */
import { wedding } from './wedding.js'

/* Every venue once. `directions` is a Google Maps link. */
export const venues = {
  palace: {
    id: 'palace',
    name: wedding.venue.name,
    area: wedding.venue.address,
    directions: wedding.venue.directionsUrl,
  },
  hornstays: {
    id: 'hornstays',
    name: '12 Hornstays',
    area: 'Ashok Vihar, Jhotwara Road, Jaipur',
    directions: 'https://share.google/ZQHajDK35hli1iIY8',
  },
  gulabiNagari: {
    id: 'gulabi-nagari',
    name: 'Gulabi Nagari Restaurant & Banquet',
    area: 'Bani Park, Jaipur',
    directions: 'https://maps.app.goo.gl/eoN1PtH26cVhWYZx9',
  },
  groomHome: {
    id: 'groom-home',
    name: 'The groom’s residence',
    area: 'C49 Ram Nagar, Shastri Nagar, Jaipur',
    directions: 'https://maps.app.goo.gl/usJAsq42vfr4rf5v9',
  },
}

const palace = { venue: venues.palace }
const brideHome = { venue: venues.hornstays }
const gulabiNagari = { venue: venues.gulabiNagari }
const groomHome = { venue: venues.groomHome }

/* Both Chak Bhats share one picture. */
const chakBhatArt = { src: 'chak-bhat', alt: 'Illustration of the couple under a floral arch with lanterns, welcoming family', focus: 'center 88%' }

/* The palace events both families share. */
const sangeet = {
  id: 'sangeet',
  name: 'Sangeet & Dinner',
  hindi: 'संगीत संध्या',
  side: 'Both families',
  time: '7:00 PM onwards',
  ...palace,
  about: 'Both families take the stage. Expect rehearsed dances, unrehearsed dances and a late night.',
  dressCode: 'sangeet',
  art: { src: 'sangeet', alt: 'Watercolour of the families dancing to dhol under marigold garlands' },
  sky: ['#1f2a4a', '#3a3556'],
  night: true,
}

const tilak = {
  id: 'tilak',
  name: 'Tilak',
  hindi: 'तिलक',
  side: 'Both families',
  time: '5:00 PM',
  ...palace,
  about: 'The bride’s family marks the groom’s forehead with tilak and welcomes him as their own.',
  art: { src: 'tilak', alt: 'Watercolour of the couple standing together under a peach pavilion', focus: 'center 68%' },
  sky: ['#f6c79a', '#d9828f'],
}

const haldi = {
  id: 'haldi',
  name: 'Haldi Carnival',
  hindi: 'हल्दी',
  side: 'Both families',
  time: '10:30 AM',
  ...palace,
  about: 'Turmeric, marigolds and a morning of colour to bless the couple before the wedding.',
  dressCode: 'haldi',
  art: { src: 'haldi', alt: 'Illustration of the couple on lotus seats in a pond, sharing haldi', focus: 'center 78%' },
  sky: ['#fff1c9', '#f6c453'],
}

const panigrahan = {
  id: 'panigrahan',
  name: 'Panigrahan Sanskar',
  hindi: 'पाणिग्रहण संस्कार',
  side: 'Everyone',
  time: 'Midnight',
  ...palace,
  about: 'The bride’s hand is placed in the groom’s, and seven pheras around the sacred fire seal seven promises for life.',
  dressCode: 'wedding',
  art: { src: 'panigrahan', alt: 'Illustration of the bride and groom seen from behind, beside a brass lamp and lotus flowers', focus: '60% 92%' },
  sky: ['#2a2238', '#4b2530'],
  night: true,
}

/* The groom leaves home with his baraat; the bride's family waits to welcome it. */
const baraat = {
  ...palace,
  time: '5:30 PM',
  dressCode: 'wedding',
  art: { src: 'baraat', alt: 'Paper-cut illustration of the groom on a white horse with his dancing baraat', wide: true },
  sky: ['#f6c79a', '#d9828f'],
}

const day = (id, date, dateHindi, weekday, events, extra = {}) => ({ id, date, dateHindi, weekday, events, ...extra })

const day26 = (events) =>
  // Folk musicians beside the day's heading, for Sangeet night.
  day('day-26', '26 January 2027', '२६ जनवरी २०२७', 'Tuesday', events, { art: 'musicians' })

const day27 = (events) => day('day-27', '27 January 2027', '२७ जनवरी २०२७', 'Wednesday', events)

export const sides = {
  bride: {
    id: 'bride',
    name: 'Bride’s side',
    hindi: 'वधू पक्ष',
    family: 'Manubha’s family',
    dates: '23 – 27 January',
    days: [
      day('day-23', '23 January 2027', '२३ जनवरी २०२७', 'Saturday', [
        {
          id: 'bhajan-bride',
          name: 'Bhajan Jamming',
          hindi: 'भजन संध्या',
          side: 'Bride’s family',
          time: '3:00 PM',
          ...brideHome,
          about: 'The celebrations open with devotion: bhajans, a harmonium and every voice in the family joining in.',
          art: { src: 'bhajan', alt: 'Illustration of a woman singing bhajans with dholak and harmonium players' },
          sky: ['#f6e7cf', '#ecc79a'],
        },
      ]),
      day('day-24', '24 January 2027', '२४ जनवरी २०२७', 'Sunday', [
        {
          id: 'mehendi-bride',
          name: 'Mehendi',
          hindi: 'मेहंदी',
          side: 'Bride’s family',
          time: '10:00 AM',
          ...brideHome,
          dressCode: 'mehendi',
          art: { src: 'bride-mehendi', alt: 'Illustration of the bride and her friends putting on mehendi on a terrace' },
          about: 'Henna for the bride and every hand that wants it, with folk songs, chai and a lot of laughter.',
          sky: ['#f4e3c9', '#e9c9a0'],
        },
      ]),
      day('day-25', '25 January 2027', '२५ जनवरी २०२७', 'Monday', [
        {
          id: 'chak-bhat-bride',
          name: 'Chak Bhat',
          hindi: 'चाक भात',
          side: 'Bride’s family',
          time: '11:00 AM',
          ...brideHome,
          dressCode: 'chak-bhat',
          about:
            'The potter’s wheel is worshipped and the maternal family is welcomed with gifts, an old Rajasthani blessing for a new home.',
          art: chakBhatArt,
          sky: ['#efe0c4', '#d9b88a'],
        },
      ]),
      day26([tilak, sangeet]),
      day27([
        haldi,
        {
          ...baraat,
          id: 'baraat',
          name: 'Baraat Aagman',
          hindi: 'बारात आगमन',
          side: 'Everyone',
          about: 'The groom arrives with dhol, band and dancing, and is welcomed by the bride’s family.',
        },
        panigrahan,
      ]),
    ],
  },

  groom: {
    id: 'groom',
    name: 'Groom’s side',
    hindi: 'वर पक्ष',
    family: 'Himanshu’s family',
    dates: '24 – 27 January',
    days: [
      day('day-24', '24 January 2027', '२४ जनवरी २०२७', 'Sunday', [
        {
          id: 'bhajan-groom',
          name: 'Bhajan Jamming',
          hindi: 'भजन संध्या',
          side: 'Groom’s family',
          time: '7:00 PM',
          ...groomHome,
          about: 'An evening of bhajans at home, to begin the wedding days with blessings.',
          art: { src: 'bhajan', alt: 'Illustration of a woman singing bhajans with dholak and harmonium players' },
          sky: ['#3b3a5a', '#6b4f63'],
          night: true,
        },
      ]),
      day('day-25', '25 January 2027', '२५ जनवरी २०२७', 'Monday', [
        {
          id: 'mehendi-groom',
          name: 'Mehendi',
          hindi: 'मेहंदी',
          side: 'Groom’s family',
          time: '10:00 AM',
          ...gulabiNagari,
          dressCode: 'mehendi',
          about: 'The groom’s side gathers for its own morning of henna and music.',
          art: { src: 'mehendi-groom', alt: 'Illustration of the groom at the Mehendi, with family seated under a marigold tent', focus: 'center 64%' },
          sky: ['#f6ead3', '#e8cfa6'],
        },
      ]),
      day26([
        {
          id: 'chak-bhat-groom',
          name: 'Chak Bhat',
          hindi: 'चाक भात',
          side: 'Groom’s family',
          time: '11:00 AM',
          ...palace,
          dressCode: 'mayara',
          about:
            'The potter’s wheel is worshipped, and the maternal uncles arrive with the bhat: gifts and blessings that honour a mother and her brothers.',
          art: chakBhatArt,
          sky: ['#fbe9c8', '#f1c27d'],
        },
        tilak,
        sangeet,
      ]),
      day27([
        haldi,
        {
          ...baraat,
          id: 'baraat',
          name: 'Nikasi & Baraat',
          hindi: 'निकासी एवं बारात',
          side: 'Everyone',
          about: 'The groom rides out with dhol, band and dancing, and the baraat makes its way to the bride.',
        },
        panigrahan,
      ]),
    ],
  },
}

export const sideOrder = ['groom', 'bride']

/* The venues one side's guests will visit, in the order they first come up. */
export const venuesFor = (side) => [
  ...new Map(side.days.flatMap((day) => day.events.map((event) => [event.venue.id, event.venue]))).values(),
]

/*
 * Every event once, in date order, for the RSVP form. Shared events appear on
 * both sides under the same id, so they are only listed once.
 */
export const allEvents = (() => {
  const seen = new Map()
  for (const key of sideOrder) {
    for (const { date, events } of sides[key].days) {
      for (const event of events) {
        if (!seen.has(event.id)) seen.set(event.id, { ...event, date })
      }
    }
  }
  return [...seen.values()].sort((a, b) => parseInt(a.date) - parseInt(b.date))
})()
