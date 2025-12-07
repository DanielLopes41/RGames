export function isCloudinaryUrl(url: string): boolean {
  try {
    const parsedUrl = new URL(url)
    return parsedUrl.hostname === 'res.cloudinary.com'
  } catch {
    return false
  }
}
