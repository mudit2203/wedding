/*
 * The first big picture on each page. index.html asks for it the moment the
 * page is opened, before the site's code has even arrived (see vite.config.js),
 * and src/routes.js asks for it when a guest reaches for a link. Each page's
 * <img> uses the same srcSet and sizes, so the browser picks the same file
 * and the early download is the one it uses.
 *
 * Plain data only: vite.config.js imports this file at build time and writes
 * `leadByPath` into index.html as window.__leadPictures, which the site's own
 * code reads too (src/routes.js), so this data stays out of the main bundle.
 */
import { profiles } from './couple.js'
import { heroPalace } from './hero.js'
import { photoSources } from './photos.js'
import { storyStack } from './story.js'
import { venuePhotos, venueSources } from './travel.js'

const widths = (base, list) => list.map((width) => `${base}-${width}.webp ${width}w`).join(', ')

export const lead = {
  home: heroPalace,
  story: { srcSet: photoSources(storyStack[0]).srcSet, sizes: '16rem' },
  couple: { srcSet: photoSources(profiles[0].photos[0]).srcSet, sizes: '(min-width: 52rem) 22rem, 70vw' },
  venue: { srcSet: venueSources(venuePhotos[0]).srcSet, sizes: '(min-width: 60rem) 60vw, 100vw' },
  celebrations: {
    srcSet: widths('/images/gathbandhan/scene', [900, 1350, 1800]),
    sizes: '(min-width: 52rem) 56rem, 110vw',
  },
}

/** Which picture to fetch early for each address. */
export const leadByPath = {
  '/': lead.home,
  '/story': lead.story,
  '/couple': lead.couple,
  '/venue': lead.venue,
  '/celebrations': lead.celebrations,
}
