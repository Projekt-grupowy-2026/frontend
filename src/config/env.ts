function requireEnv(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`Brak zmiennej środowiskowej ${name}. Skopiuj plik .env.example jako .env.`)
  }
  return value
}

export const env = {
  oidcAuthority: requireEnv('VITE_OIDC_AUTHORITY', import.meta.env.VITE_OIDC_AUTHORITY),
  oidcClientId: requireEnv('VITE_OIDC_CLIENT_ID', import.meta.env.VITE_OIDC_CLIENT_ID),
}
