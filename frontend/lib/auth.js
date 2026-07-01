export const getToken = () => typeof window !== 'undefined' ? localStorage.getItem('token') : null

export const getUser = () => {
  if (typeof window === 'undefined') return null
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

export const setAuth = (token, user) => {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
  document.cookie = `token=${token}; path=/; max-age=604800;  SameSite=Lax`
//SameSite=Lax est un attribut de sécurité des cookies.
}

export const clearAuth = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  document.cookie = 'token=; path=/; max-age=0; SameSite=Lax'
}

export const isAuthenticated = () => !!getToken()