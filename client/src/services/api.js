const TOKEN_KEY = 'pz_token'
const GUEST_KEY = 'pz_guest'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

export function getGuestToken() {
  return localStorage.getItem(GUEST_KEY)
}

export function setGuestToken(token) {
  if (token) localStorage.setItem(GUEST_KEY, token)
}

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) }
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  const guest = getGuestToken()
  if (guest) headers['X-Guest-Token'] = guest

  const res = await fetch(`/api${path}`, { ...options, headers })
  const guestHeader = res.headers.get('X-Guest-Token')
  if (guestHeader) setGuestToken(guestHeader)

  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  if (!res.ok) {
    const err = new Error(data?.error || 'İstek başarısız')
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body) }),
  del: (path) => request(path, { method: 'DELETE' }),
}
