import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/common/StatCard'
import { getAll as getAO } from '../services/appelOffreService'
import { getAll as getRessources } from '../services/ressourceService'
import { getAll as getFournisseurs } from '../services/fournisseurService'
import { getMesBesoins } from '../services/besoinService'
import { getMesRessources } from '../services/ressourceService'

export default function DashboardPage() {
  const { user, hasRole } = useAuth()
  const [stats, setStats] = useState({})

  useEffect(() => {
    async function load() {
      try {
        if (hasRole('RESPONSABLE')) {
          const [ao, res, f] = await Promise.all([getAO(), getRessources(), getFournisseurs()])
          setStats({
            ao: ao.data.data?.length || 0,
            ressources: res.data.data?.length || 0,
            fournisseurs: f.data.data?.length || 0,
          })
        } else if (hasRole('ENSEIGNANT', 'CHEF_DEPARTEMENT')) {
          const [besoins, ressources] = await Promise.all([getMesBesoins(), getMesRessources()])
          setStats({
            besoins: besoins.data.data?.length || 0,
            ressources: ressources.data.data?.length || 0,
          })
        }
      } catch {}
    }
    load()
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Bonjour, {user?.nom || user?.email} 👋
        </h1>
        <p className="text-gray-500 mt-1">
          {new Date().toLocaleDateString('fr-FR', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
        </p>
      </div>

      {hasRole('RESPONSABLE') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard label="Appels d'offre" value={stats.ao ?? '...'} icon="📋" color="blue" />
          <StatCard label="Ressources" value={stats.ressources ?? '...'} icon="💻" color="purple" />
          <StatCard label="Fournisseurs" value={stats.fournisseurs ?? '...'} icon="🏢" color="teal" />
        </div>
      )}

      {hasRole('ENSEIGNANT', 'CHEF_DEPARTEMENT') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <StatCard label="Mes besoins" value={stats.besoins ?? '...'} icon="📝" color="amber" />
          <StatCard label="Mes ressources" value={stats.ressources ?? '...'} icon="💻" color="blue" />
        </div>
      )}

      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Accès rapides</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {hasRole('RESPONSABLE') && <>
            <QuickLink href="/appels-offre" icon="📋" label="Appels d'offre" />
            <QuickLink href="/ressources" icon="💻" label="Ressources" />
            <QuickLink href="/fournisseurs" icon="🏢" label="Fournisseurs" />
            <QuickLink href="/maintenance" icon="🔧" label="Maintenance" />
            <QuickLink href="/besoins" icon="📝" label="Besoins" />
            <QuickLink href="/affectations" icon="🔗" label="Affectations" />
          </>}
          {hasRole('ENSEIGNANT') && <>
            <QuickLink href="/besoins/nouveau" icon="➕" label="Nouveau besoin" />
            <QuickLink href="/mes-ressources" icon="💻" label="Mes ressources" />
            <QuickLink href="/maintenance/signaler" icon="⚠️" label="Signaler panne" />
          </>}
          {hasRole('CHEF_DEPARTEMENT') && <>
            <QuickLink href="/besoins" icon="📝" label="Besoins dept." />
            <QuickLink href="/mes-ressources" icon="💻" label="Ressources dept." />
          </>}
          {hasRole('FOURNISSEUR') && <>
            <QuickLink href="/appels-offre" icon="📋" label="Appels d'offre" />
            <QuickLink href="/mes-offres" icon="📨" label="Mes offres" />
          </>}
          {hasRole('TECHNICIEN') && <>
            <QuickLink href="/maintenance" icon="🔧" label="Pannes à traiter" />
          </>}
        </div>
      </div>
    </div>
  )
}

function QuickLink({ href, icon, label }) {
  return (
    <a href={href} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-blue-50 hover:border-blue-200 transition-colors">
      <span className="text-xl">{icon}</span>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </a>
  )
}