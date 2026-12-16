// Empty base means same origin in production; Vite proxies /api during local development.
export const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? ''

export async function csrfHeaders(): Promise<Record<string, string>> {
  const response = await fetch(`${API_URL}/api/public/csrf`, { credentials: 'include', cache: 'no-store' })
  if (!response.ok) throw new Error('Could not establish a secure session. Please reload and try again.')
  const data = await response.json() as { token: string; headerName: string }
  return { [data.headerName]: data.token }
}

export type DemoConfig = { demo: boolean; aiEnabled: boolean; uploadsEnabled: boolean }
export async function getDemoConfig(): Promise<DemoConfig> {
  const response = await fetch(`${API_URL}/api/public/config`, { credentials: 'include', cache: 'no-store' })
  if (!response.ok) throw new Error('Demo configuration is unavailable.')
  return response.json()
}
