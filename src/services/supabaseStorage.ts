import { API_URL, csrfHeaders } from './requests'

export function createPendingMarkdownImageToken(file: File) {
  return `pending-image://${file.name.replace(/[^a-zA-Z0-9.-]/g, '-')}-${crypto.randomUUID()}`
}

export async function uploadMarkdownImage(file: File, deckId?: number) {
  if (!deckId) throw new Error('Select a saved deck before uploading an image.')
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
    throw new Error('Choose a PNG, JPEG or WebP image smaller than 2 MB.')
  }
  const body = new FormData()
  body.append('file', file)
  body.append('deckId', String(deckId))
  const response = await fetch(`${API_URL}/api/teacher/images`, {
    method: 'POST', credentials: 'include', headers: await csrfHeaders(), body,
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Image upload failed. Please try later.')
  return data.url as string
}

export function resolveMarkdownImageUrl(source: string) {
  // New uploads are public URLs from the backend. No privileged storage keys reach the browser.
  return source
}

export async function getMarkdownImageUrl(source: string) {
  return resolveMarkdownImageUrl(source)
}
