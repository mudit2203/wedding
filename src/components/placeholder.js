/**
 * Inline style that shows a picture's tiny blurred preview (from
 * src/data/placeholders, made by scripts/placeholders.py) behind it while it
 * loads, cropped the same way as the picture itself.
 */
export function placeholder(preview, position) {
  if (!preview) return undefined
  return {
    backgroundImage: `url(${preview})`,
    backgroundSize: 'cover',
    backgroundPosition: position ?? 'center',
  }
}
