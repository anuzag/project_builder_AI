import { createClient } from '@insforge/sdk'

const baseUrl = import.meta.env.VITE_INSFORGE_API_BASE_URL
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY

if (!baseUrl || !anonKey) {
  console.error("Missing InsForge credentials in .env")
}

export const insforge = createClient({
  baseUrl: baseUrl || '',
  anonKey: anonKey || ''
})
