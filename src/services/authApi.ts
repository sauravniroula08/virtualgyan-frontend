import { api } from './api'
import type { AuthenticatedUser } from '../types'

export type { AuthenticatedUser, UserRole } from '../types'

export async function login(email: string, password: string, remember: boolean) {
  const { data } = await api.post<{ user: AuthenticatedUser }>('/auth/login', {
    username: email,
    password,
    remember,
    portal: 'admin',
  })
  return data.user
}

export async function currentUser() {
  const { data } = await api.get<{ user: AuthenticatedUser }>('/auth/me')
  return data.user
}

export async function logout() {
  await api.post('/auth/logout')
}
