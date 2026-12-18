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

  return {
    name,
    roleLabel,
    signOut: () => void signoutRedirect(),
  }
}
