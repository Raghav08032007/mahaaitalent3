// Every photo is stored at 1280, 2560 and 3840 (4K) pixels wide, as name-width.webp.
const files = import.meta.glob('./assets/photos/*.webp', { eager: true, import: 'default' })

export const PHOTOS = {}
for (const [path, url] of Object.entries(files)) {
  const [, name, width] = path.match(/([\w-]+)-(\d+)\.webp$/)
  const photo = (PHOTOS[name] ??= { src: '', sizes: [] })
  photo.sizes.push(`${url} ${width}w`)
  if (width === '1280') photo.src = url
}
