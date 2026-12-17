import RequireAuth from '../components/RequireAuth.jsx'
import { signOut, useProfile } from '../lib/profile.js'

function DashboardContent({ session }) {
  const profile = useProfile(session.user.id)

  return (
    <main className="page">
      <h1>Hola, {profile?.nombre ?? '…'}</h1>
      <p className="page-muted">{session.user.email}</p>
      <p>Aquí verás tus módulos, quizzes y métricas.</p>
      <button type="button" className="page-button" onClick={signOut}>Cerrar sesión</button>
    </main>
  )
}

function Dashboard() {
  return <RequireAuth>{(session) => <DashboardContent session={session} />}</RequireAuth>
}

export default Dashboard
