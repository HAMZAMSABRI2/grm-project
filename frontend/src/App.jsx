import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout from './components/layout/Layout'
import Spinner from './components/common/Spinner'

import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import AppelOffrePage from './pages/AppelOffrePage'
import RessourcesPage from './pages/RessourcesPage'
import AffectationsPage from './pages/AffectationsPage'
import MesRessourcesPage from './pages/MesRessourcesPage'
import FournisseursPage from './pages/FournisseursPage'
import MaintenancePage from './pages/MaintenancePage'
import SignalerPannePage from './pages/SignalerPannePage'
import MesPannesPage from './pages/MesPannesPage'
import BesoinsPage from './pages/BesoinsPage'
import MesOffresPage from './pages/MesOffresPage'

function ProtectedRoute({ children, roles }) {
  const { user, loading, hasRole } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center"><Spinner size="lg" /></div>
  if (!user) return <Navigate to="/login" replace />
  if (roles && !hasRole(...roles)) return <Navigate to="/dashboard" replace />
  return <Layout>{children}</Layout>
}

function AppRoutes() {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center"><Spinner size="lg" /></div>

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />

      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

      {/* Appels d'offre */}
      <Route path="/appels-offre" element={
        <ProtectedRoute roles={['RESPONSABLE','FOURNISSEUR']}><AppelOffrePage /></ProtectedRoute>} />

      {/* Ressources */}
      <Route path="/ressources" element={
        <ProtectedRoute roles={['RESPONSABLE','CHEF_DEPARTEMENT']}><RessourcesPage /></ProtectedRoute>} />
      <Route path="/affectations" element={
        <ProtectedRoute roles={['RESPONSABLE']}><AffectationsPage /></ProtectedRoute>} />
      <Route path="/mes-ressources" element={
        <ProtectedRoute roles={['ENSEIGNANT','CHEF_DEPARTEMENT']}><MesRessourcesPage /></ProtectedRoute>} />

      {/* Fournisseurs */}
      <Route path="/fournisseurs" element={
        <ProtectedRoute roles={['RESPONSABLE']}><FournisseursPage /></ProtectedRoute>} />

      {/* Maintenance */}
      <Route path="/maintenance" element={
        <ProtectedRoute roles={['RESPONSABLE','TECHNICIEN']}><MaintenancePage /></ProtectedRoute>} />
      <Route path="/maintenance/signaler" element={
        <ProtectedRoute roles={['ENSEIGNANT','CHEF_DEPARTEMENT']}><SignalerPannePage /></ProtectedRoute>} />
      <Route path="/mes-pannes" element={
        <ProtectedRoute roles={['ENSEIGNANT','CHEF_DEPARTEMENT']}><MesPannesPage /></ProtectedRoute>} />

      {/* Besoins */}
      <Route path="/besoins" element={
        <ProtectedRoute roles={['RESPONSABLE','CHEF_DEPARTEMENT','ENSEIGNANT']}><BesoinsPage /></ProtectedRoute>} />
      <Route path="/besoins/nouveau" element={
        <ProtectedRoute roles={['ENSEIGNANT','CHEF_DEPARTEMENT']}><BesoinsPage /></ProtectedRoute>} />

      {/* Fournisseur : offres */}
      <Route path="/mes-offres" element={
        <ProtectedRoute roles={['FOURNISSEUR']}><MesOffresPage /></ProtectedRoute>} />

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{ duration: 3500,
          style: { borderRadius: '10px', background: '#1f2937', color: '#fff' }
        }} />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}