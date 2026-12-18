import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context'

export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div className="app-loading">Loading administrator portal…</div>
  if (!user || user.role !== 'admin') return <Navigate to="/admin/login" replace state={{ from: location }} />
  return <Outlet />
}
