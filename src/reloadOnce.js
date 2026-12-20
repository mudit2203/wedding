const KEY = 'mh-reloaded-at'

/**
 * When the site is updated while a guest has it open, their page still asks
 * for the old version's files, which no longer exist. Reloading once picks up
 * the new version. Returns false if we already reloaded in the last half
 * minute, so a real outage can't cause a reload loop.
 */
export function reloadOnce() {
  try {
    const last = Number(sessionStorage.getItem(KEY))
    if (last && Date.now() - last < 30000) return false
    sessionStorage.setItem(KEY, String(Date.now()))
  } catch {
    return false
  }
  window.location.reload()
  return true
}
