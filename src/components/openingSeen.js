// The diya opening shows once per visit; a reload or a new page skips it.
const SEEN_KEY = 'mh-opening-seen'

/** True once the guest has lit the diya in this visit. Blocked storage counts as not yet. */
export function openingSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

export function markOpeningSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Private mode or blocked storage: the opening simply shows again next time.
  }
}
