import { useEffect } from 'react'
import { useSession } from '../lib/useSession.js'

// Shows its page only to logged-in users; everyone else goes to the landing login.
function RequireAuth({ children }) {
  const session = useSession()

  useEffect(() => {
    if (session === null) window.location.replace('/landing.html#login')
  }, [session])

  if (!session) return <p className="page-status">Cargando…</p>
  return children(session)
}

export default RequireAuth
