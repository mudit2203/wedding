import previews from './placeholders/photos.js'

/*
 * The couple's photos. Each is served as WebP at 480px and 960px wide from
 * /public/images/photos/<id>-<width>.webp. `focus` is the CSS object-position
 * that keeps faces in frame when a photo is cropped.
 *
 * To add a photo: export it at both widths with the same id, add an entry, then
 * run `python3 scripts/placeholders.py` for its blurred loading preview.
 */
export const photos = {
  roka: {
    alt: 'Manubha and Himanshu showing their rings in front of white flowers and pampas grass',
    ratio: '3 / 4',
    focus: '50% 35%',
  },
  bougainvilleaBench: {
    file: 'bougainvillea-bench',
    alt: 'Manubha offering Himanshu a flower on a bench below a stone arch covered in bougainvillea',
    ratio: '9 / 16',
    focus: '50% 100%',
  },
  garden: {
    alt: 'Himanshu and Manubha smiling in a garden',
    ratio: '9 / 16',
    focus: '50% 30%',
  },
  festiveLights: {
    file: 'festive-lights',
    alt: 'Manubha in sage green and Himanshu in wine, in a hall of light',
    ratio: '3 / 4',
    focus: '50% 40%',
  },
  proposal: {
    alt: 'Himanshu on one knee, putting a ring on Manubha’s finger',
    ratio: '3 / 4',
    focus: '55% 45%',
  },
  pampas: {
    alt: 'Manubha and Himanshu standing between pampas grass',
    ratio: '3 / 4',
    focus: '45% 55%',
  },
  seaLaugh: {
    file: 'sea-laugh',
    alt: 'Manubha laughing beside Himanshu by the sea',
    ratio: '4 / 3',
    focus: '40% 50%',
  },
  seaClose: {
    file: 'sea-close',
    alt: 'Manubha hiding a laugh while Himanshu smiles, by the sea',
    ratio: '3 / 4',
    focus: '50% 45%',
  },
  traditional: {
    alt: 'Himanshu and Manubha in cream and gold traditional clothes',
    ratio: '9 / 16',
    focus: '50% 35%',
  },
  manubhaBlue: {
    file: 'manubha-blue',
    alt: 'Manubha smiling in a blue halter top among bamboo',
    ratio: '3 / 4',
    focus: '50% 30%',
  },
  manubhaLights: {
    file: 'manubha-lights',
    alt: 'Manubha in sunglasses on steps below a tall Christmas tree strung with lights',
    ratio: '1 / 1',
    focus: '50% 45%',
  },
  manubhaStreet: {
    file: 'manubha-street',
    alt: 'Manubha in a pink cap and floral kimono on a tree-lined street',
    ratio: '1 / 1',
    focus: '45% 35%',
  },
  himanshuBoat: {
    file: 'himanshu-boat',
    alt: 'Himanshu in sunglasses at the wheel of a speedboat, mountains behind',
    ratio: '3 / 4',
    focus: '60% 35%',
  },
  himanshuDhoti: {
    file: 'himanshu-dhoti',
    alt: 'Himanshu in a cream dhoti and kurta, arms folded, under a thatched roof',
    ratio: '1 / 1',
    focus: '50% 30%',
  },
  himanshuSunset: {
    file: 'himanshu-sunset',
    alt: 'Himanshu in a black tee beside a lake at sunset',
    ratio: '1 / 1',
    focus: '70% 30%',
  },
}

export function photoSources(id) {
  const photo = photos[id]
  if (!photo) return null
  const file = photo.file ?? id
  return {
    ...photo,
    preview: previews[file],
    src: `/images/photos/${file}-960.webp`,
    srcSet: `/images/photos/${file}-480.webp 480w, /images/photos/${file}-960.webp 960w`,
  }
}
