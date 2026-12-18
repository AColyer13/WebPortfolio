/** Build `<picture>` sources from a public image path that has -640/-1280 variants. */
export function stripImageExtension(path: string): string {
  return path.replace(/\.(png|jpe?g|webp|avif)$/i, '')
}

export function projectPictureBase(imageUrl: string): string {
  return stripImageExtension(imageUrl)
}
