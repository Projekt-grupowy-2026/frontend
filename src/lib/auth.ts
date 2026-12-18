import { UserManager } from 'oidc-client-ts'
import { env } from '@/config/env'

export const userManager = new UserManager({
  authority: env.oidcAuthority,
  client_id: env.oidcClientId,
  redirect_uri: `${window.location.origin}/`,
  post_logout_redirect_uri: `${window.location.origin}/`,
})

export function getReturnPath(state: unknown) {
  const isAppPath = typeof state === 'string' && state.startsWith('/') && !state.startsWith('//')
  return isAppPath ? state : '/'
}

export function getRealmRoles(accessToken: string): string[] {
  try {
    const payload = accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const roles: unknown = JSON.parse(atob(payload)).realm_access?.roles
    return Array.isArray(roles) ? roles.filter((role) => typeof role === 'string') : []
  } catch {
    return []
  }
}
