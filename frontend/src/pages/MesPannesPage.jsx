import { useEffect, useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import Badge from '../components/common/Badge'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import { getMesPannes } from '../services/maintenanceService'

export default function MesPannesPage() {
  const [pannes, setPannes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMesPannes().then(res => setPannes(res.data.data || [])).finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Mes pannes signalées" subtitle={`${pannes.length} panne(s)`} />
      {pannes.length === 0 ? <EmptyState title="Aucune panne signalée" icon="✅" description="Aucun problème signalé" /> : (
        <div className="space-y-4">
          {pannes.map(p => (
            <div key={p.id} className="card">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold">{p.ressource?.numInventaire} — {p.ressource?.marque}</span>
                  <Badge value={p.traitee ? 'TRAITE' : 'EN_ATTENTE'} />
                  {p.frequence && <Badge value={p.frequence} />}
                </div>
                <span className="text-xs text-gray-400">{p.createdAt ? new Date(p.createdAt).toLocaleDateString('fr-FR') : ''}</span>
              </div>
              <p className="text-sm text-gray-600">{p.description}</p>
              {p.constats && (
                <div className="mt-2 bg-amber-50 p-2 rounded text-xs text-amber-800">
                  <strong>Constat :</strong> {p.constats}
                </div>
              )}
              {p.decisionResponsable && (
                <div className="mt-2 bg-blue-50 p-2 rounded text-xs text-blue-800">
                  <strong>Décision :</strong> {p.decisionResponsable}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}