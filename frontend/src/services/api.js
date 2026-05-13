// Phase 2: fetches from the Express backend via Nginx proxy.
// All hooks and components are unchanged from Phase 1.

const BASE = '/api'

async function fetchJSON(path) {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`HTTP ${res.status} – ${path}`)
  return res.json()
}

export async function getProfile()  { return fetchJSON('/profile') }
export async function getProjects() { return fetchJSON('/projects') }
export async function getSkills()   { return fetchJSON('/skills') }

export async function submitContact(payload) {
  const res = await fetch(`${BASE}/contact`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
