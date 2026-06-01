import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/layout/PageHeader'
import Badge from '../components/common/Badge'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import { getMesRessources, getAffectationsDept } from '../services/ressourceService'

export default function MesRessourcesPage() {
  const { user, hasRole } = useAuth()
  const [affectations, setAffectations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        let res
        if (hasRole('CHEF_DEPARTEMENT')) {
          res = await getAffectationsDept(user.departement || 'Informatique')
        } else {
          res = await getMesRessources()
        }
        setAffectations(res.data.data || [])
      } finally { setLoading(false) }
    }
    load()
  }, [])

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Mes ressources" subtitle={`${affectations.length} ressource(s) affectée(s)`} />
      {affectations.length === 0 ? <EmptyState title="Aucune ressource affectée" icon="💻" /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {affectations.map(a => (
            <div key={a.id} className="card">
              <div className="flex items-start justify-between mb-3">
                <Badge value={a.ressource?.typeRessource} />
                <span className="text-xs text-gray-400 font-mono">{a.ressource?.numInventaire}</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{a.ressource?.marque}</h3>
              {a.ressource?.typeRessource === 'ORDINATEUR' ? (
                <div className="space-y-1 text-xs text-gray-500">
                  {a.ressource.cpu && <p>🖥 CPU : {a.ressource.cpu}</p>}
                  {a.ressource.ram && <p>💾 RAM : {a.ressource.ram}</p>}
                  {a.ressource.disqueDur && <p>💿 Disque : {a.ressource.disqueDur}</p>}
                </div>
              ) : (
                <div className="space-y-1 text-xs text-gray-500">
                  {a.ressource?.vitesseImpression && <p>⚡ Vitesse : {a.ressource.vitesseImpression} ppm</p>}
                  {a.ressource?.resolution && <p>🔍 Résolution : {a.ressource.resolution}</p>}
                </div>
              )}
              <p className="text-xs text-gray-400 mt-3">
                Affecté le : {a.dateAffectation ? new Date(a.dateAffectation).toLocaleDateString('fr-FR') : '—'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}