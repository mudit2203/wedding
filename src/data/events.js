/*
 * The celebrations, split into the bride's side and the groom's side. Each
 * side lists its own days; the events at Roop Garh Palace on 26 and 27 January
 * are shared, so they are written once below and placed on both sides.
 *
 * `sky` sets the colour of the painted sky behind each event card to match its
 * time of day. `dressCode` is the dress code, as plain text; when it is one of
 * `dressPalettes` below, its colour dots show beside it. `venue` is one of
 * `venues` below.
 *
 * `art` (optional) puts a picture on the event card in place of the painted
 * sky: add public/images/celebrations/<art>-640.webp, -1080.webp and -1280.webp
 * (1080 is the size most phones get), run `python3 scripts/placeholders.py`, then set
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

/*
 * The colour dots beside each dress code, from the couple's wardrobe guide,
 * keyed by the dress code text. `finish` dresses the dots: 'bandhej' prints
 * tie-dye dots on them, 'shimmer' gives them a soft sparkle.
 */
export const dressPalettes = {
  'Emerald Mehendi': {
    colours: [
      { name: 'Lime', hex: '#9eff1f' },
      { name: 'Leaf', hex: '#7ed957' },
      { name: 'Parrot green', hex: '#4ca626' },
      { name: 'Olive', hex: '#457a00' },
    ],
  },
  'Bandhani Swirls': {
    finish: 'bandhej',
    colours: [
      { name: 'Bandhani red', hex: '#b3262e' },
      { name: 'Kesariya orange', hex: '#e46a1f' },
      { name: 'Rani pink', hex: '#c8306e' },
      { name: 'Royal blue', hex: '#2b4fa8' },
    ],
  },
  'Sequins & Sparkles': {
    finish: 'shimmer',
    colours: [
      { name: 'Gold', hex: '#d7c559' },
      { name: 'Deep purple', hex: '#410f57' },
      { name: 'Pink shimmer', hex: '#e2bfd2' },
      { name: 'Silver', hex: '#939393' },
    ],
  },
  'Shades of Orange': {
    colours: [
      { name: 'Peach', hex: '#ffc099' },
      { name: 'Apricot', hex: '#f6a554' },
      { name: 'Tangerine', hex: '#f28836' },
      { name: 'Marigold', hex: '#f9b04a' },
    ],
  },
  'Timeless Traditional': {
    colours: [
      { name: 'Coral', hex: '#ff5757' },
      { name: 'Maroon', hex: '#b33b49' },
      { name: 'Rani pink', hex: '#ee248b' },
      { name: 'Black', hex: '#000000' },
    ],
  },
}

const palace = { venue: venues.palace }
const brideHome = { venue: venues.hornstays }
const gulabiNagari = { venue: venues.gulabiNagari }
const groomHome = { venue: venues.groomHome }

/* Both Mamayro Maan (Chak Bhat) cards share one picture. */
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
  dressCode: 'Sequins & Sparkles',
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
  name: 'Marigold Muse',
  hindi: 'हल्दी',
  side: 'Both families',
  time: '10:30 AM',
  ...palace,
  about: 'Turmeric, marigolds and a morning of colour to bless the couple before the wedding.',
  dressCode: 'Shades of Orange',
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
  dressCode: 'Timeless Traditional',
  art: { src: 'panigrahan-couple', alt: 'Illustration of the bride in a red sari holding the groom’s arm, both wearing wedding garlands', focus: '50% 58%' },
  sky: ['#2a2238', '#4b2530'],
  night: true,
}

/* The groom leaves home with his baraat; the bride's family waits to welcome it. */
const baraat = {
  ...palace,
  time: '5:30 PM',
  dressCode: 'Timeless Traditional',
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
          dressCode: 'Suits & Salwars',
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
          dressCode: 'Emerald Mehendi',
          hindi: 'मेहंदी',
          side: 'Bride’s family',
          time: '10:00 AM',
          ...brideHome,
          art: { src: 'bride-mehendi', alt: 'Illustration of the bride and her friends putting on mehendi on a terrace' },
          about: 'Henna for the bride and every hand that wants it, with folk songs, chai and a lot of laughter.',
          sky: ['#f4e3c9', '#e9c9a0'],
        },
      ]),
      day('day-25', '25 January 2027', '२५ जनवरी २०२७', 'Monday', [
        {
          id: 'chak-bhat-bride',
          name: 'Mamayro Maan',
          hindi: 'चाक भात',
          side: 'Bride’s family',
          time: '11:00 AM',
          ...brideHome,
          dressCode: 'Bandhani Swirls',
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
          dressCode: 'Suits & Salwars',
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
          dressCode: 'Emerald Mehendi',
          hindi: 'मेहंदी',
          side: 'Groom’s family',
          time: '10:00 AM',
          ...gulabiNagari,
          about: 'The groom’s side gathers for its own morning of henna and music.',
          art: { src: 'mehendi-groom', alt: 'Illustration of the groom at the Mehendi, with family seated under a marigold tent', focus: 'center 64%' },
          sky: ['#f6ead3', '#e8cfa6'],
        },
      ]),
      day26([
        {
          id: 'chak-bhat-groom',
          name: 'Mamayro Maan',
          hindi: 'चाक भात',
          side: 'Groom’s family',
          time: '11:00 AM',
          ...palace,
          dressCode: 'Bandhani Swirls',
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
