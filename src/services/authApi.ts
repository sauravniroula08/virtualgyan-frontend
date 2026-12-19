import { api } from './api'
import type { AuthenticatedUser } from '../types'

export type { AuthenticatedUser, UserRole } from '../types'

export async function login(
  identifier: string,
  password: string,
  remember: boolean,
  portal: 'admin' | 'student' = 'admin',
) {
  const { data } = await api.post<{ user: AuthenticatedUser }>('/auth/login', {
    username: identifier,
    password,
    remember,
    portal,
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
