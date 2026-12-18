import { useAuth } from 'react-oidc-context'
import { getRealmRoles } from '@/lib/auth'

const ROLE_LABELS: Record<string, string> = {
  dispatcher: 'dyspozytor',
  driver: 'kierowca',
  client: 'klient',
}

export function useCurrentUser() {
  const { user, signoutRedirect } = useAuth()

  const name = user?.profile.name ?? user?.profile.preferred_username ?? ''
  const roles = user ? getRealmRoles(user.access_token) : []
  const roleLabel = roles.map((role) => ROLE_LABELS[role]).find(Boolean) ?? ''
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

  return {
    name,
    initials,
    roleLabel,
    signOut: () => void signoutRedirect(),
  }
}
