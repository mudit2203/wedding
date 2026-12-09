/*
 * The celebrations, split into the bride's side and the groom's side. Each
 * side lists its own days; the events at Roop Garh Palace on 26 and 27 January
 * are shared, so they are written once below and placed on both sides.
 *
 * `sky` sets the colour of the painted sky behind each event card to match its
 * time of day. `dressCode` links to an entry in dressCodes.js. `directions` is
 * a Google Maps link, or null where there is none.
 */
import { wedding } from './wedding.js'

const palace = { venue: wedding.venue.name, directions: wedding.venue.directionsUrl }
const brideHome = {
  venue: '12 Hornstays, Ashok Vihar, Jhotwara Road, Jaipur',
  directions: 'https://share.google/ZQHajDK35hli1iIY8',
}
const gulabiNagari = {
  venue: 'Gulabi Nagari Restaurant & Banquet, Bani Park, Jaipur',
  directions: 'https://maps.app.goo.gl/eoN1PtH26cVhWYZx9',
}
const groomHome = { venue: 'At the groom’s residence', directions: null }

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
  sky: ['#1f2a4a', '#3a3556'],
  night: true,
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
  sky: ['#fff1c9', '#f6c453'],
}

const dinner = {
  id: 'dinner',
  name: 'Dinner',
  hindi: 'प्रीतिभोज',
  side: 'Everyone',
  time: '8:00 PM',
  ...palace,
  about: 'A wedding feast under the palace lights, while the evening settles in.',
  dressCode: 'wedding',
  sky: ['#8c5a6e', '#3f3550'],
  night: true,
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
  sky: ['#2a2238', '#4b2530'],
  night: true,
}

/* The groom leaves home with his baraat; the bride's family waits to welcome it. */
const baraat = {
  ...palace,
  time: '5:30 PM',
  dressCode: 'wedding',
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
    figure: 'bride',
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
          sky: ['#efe0c4', '#d9b88a'],
        },
      ]),
      day26([sangeet]),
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
        dinner,
        panigrahan,
      ]),
    ],
  },

  groom: {
    id: 'groom',
    name: 'Groom’s side',
    hindi: 'वर पक्ष',
    family: 'Himanshu’s family',
    figure: 'groom',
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
          sky: ['#fbe9c8', '#f1c27d'],
        },
        {
          id: 'tilak',
          name: 'Tilak',
          hindi: 'तिलक',
          side: 'Groom’s family',
          time: '5:00 PM',
          ...palace,
          about: 'The bride’s family marks the groom’s forehead with tilak and welcomes him as their own.',
          sky: ['#f6c79a', '#d9828f'],
        },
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
        dinner,
        panigrahan,
      ]),
    ],
  },
}

export const sideOrder = ['groom', 'bride']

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
