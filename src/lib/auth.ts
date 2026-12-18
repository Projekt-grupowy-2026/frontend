import { UserManager } from 'oidc-client-ts'
import { env } from '@/config/env'

export const userManager = new UserManager({
  authority: env.oidcAuthority,
  client_id: env.oidcClientId,
  redirect_uri: `${window.location.origin}/`,
})

export function getReturnPath(state: unknown) {
  const isAppPath = typeof state === 'string' && state.startsWith('/') && !state.startsWith('//')
  return isAppPath ? state : '/'
}
