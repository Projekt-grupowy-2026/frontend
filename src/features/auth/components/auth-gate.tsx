import type { ReactNode } from 'react'
import { useAutoSignin } from 'react-oidc-context'

type AuthGateProps = {
  children: ReactNode
}

export function AuthGate({ children }: AuthGateProps) {
  const { isAuthenticated, error } = useAutoSignin({
    signinArgs: { state: `${window.location.pathname}${window.location.search}` },
  })

  if (isAuthenticated) {
    return children
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-1 p-6 text-center">
      {error ? (
        <>
          <h1 className="text-lg font-semibold">Nie udało się zalogować</h1>
          <p className="text-muted-foreground">
            Odśwież stronę. Jeśli to nie pomoże, sprawdź, czy działa serwer logowania.
          </p>
        </>
      ) : (
        <p className="text-muted-foreground">Trwa logowanie</p>
      )}
    </main>
  )
}
