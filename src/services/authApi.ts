export type UserRole = 'admin' | 'teacher' | 'student'

export interface AuthenticatedUser {
  id: string
  username: string
  email: string | null
  role: UserRole
}

const apiBaseUrl =
  import.meta.env.VITE_API_URL ?? `http://${window.location.hostname}:5000/api`

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseUser(value: unknown): AuthenticatedUser | null {
  if (!isRecord(value)) {
    return null
  }

  const { id, username, email, role } = value
  const isValidRole = role === 'admin' || role === 'teacher' || role === 'student'

  if (
    typeof id !== 'string' ||
    typeof username !== 'string' ||
    !(typeof email === 'string' || email === null) ||
    !isValidRole
  ) {
    return null
  }

  return { id, username, email, role }
}

export async function login(
  username: string,
  password: string,
  remember: boolean,
): Promise<AuthenticatedUser> {
  const response = await fetch(`${apiBaseUrl}/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, remember }),
  })
  const body: unknown = await response.json()

  if (!response.ok) {
    const errorMessage =
      isRecord(body) && typeof body.error === 'string'
        ? body.error
        : 'Sign-in failed. Please try again.'
    throw new Error(errorMessage)
  }

  const user = isRecord(body) ? parseUser(body.user) : null

  if (!user) {
    throw new Error('The server returned an invalid sign-in response.')
  }

  return user
}
