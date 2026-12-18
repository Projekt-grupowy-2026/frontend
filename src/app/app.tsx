import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import type { User } from 'oidc-client-ts'
import { AuthProvider } from 'react-oidc-context'
import { AuthGate } from '@/features/auth/components/auth-gate'
import { getReturnPath, userManager } from '@/lib/auth'
import { queryClient } from '@/lib/query-client'
import { router } from './router'

function returnToRequestedPage(user: User | undefined) {
  router.history.replace(getReturnPath(user?.state))
}

export function App() {
  return (
    <AuthProvider userManager={userManager} onSigninCallback={returnToRequestedPage}>
      <QueryClientProvider client={queryClient}>
        <AuthGate>
          <RouterProvider router={router} />
        </AuthGate>
      </QueryClientProvider>
    </AuthProvider>
  )
}
