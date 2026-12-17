import { Link } from 'react-router-dom'
import RequireAuth from '../components/RequireAuth.jsx'
import { useProfile } from '../lib/profile.js'

// Portal de entrada: first stop after sign-up. The placement survey will start here.
function PortalContent({ session }) {
  const profile = useProfile(session.user.id)

  return (
    <main className="page">
      <h1>Bienvenido a GRADIENT, {profile?.nombre ?? '…'}</h1>
      <p>Antes de empezar, una encuesta corta medirá tu nivel en cada materia para armar tu plan.</p>
      <p className="page-muted">La encuesta llega pronto.</p>
      <Link to="/dashboard" className="page-button">Ir a mi panel</Link>
    </main>
  )
}

function Portal() {
  return <RequireAuth>{(session) => <PortalContent session={session} />}</RequireAuth>
}

export default Portal
