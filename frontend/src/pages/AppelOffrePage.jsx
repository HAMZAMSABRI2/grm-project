import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/layout/PageHeader'
import Modal from '../components/common/Modal'
import Badge from '../components/common/Badge'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import * as aoService from '../services/appelOffreService'
import toast from 'react-hot-toast'

export default function AppelOffrePage() {
  const { hasRole } = useAuth()
  const [aos, setAos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [selected, setSelected] = useState(null)
  const [offres, setOffres] = useState([])
  const [form, setForm] = useState({ dateDebut: '', dateFin: '', description: '' })

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const fn = hasRole('RESPONSABLE') ? aoService.getAll : aoService.getOuverts
      const res = await fn()
      setAos(res.data.data || [])
    } finally { setLoading(false) }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await aoService.creer(form)
      toast.success("Appel d'offre créé")
      setShowCreate(false)
      setForm({ dateDebut: '', dateFin: '', description: '' })
      load()
    } catch {}
  }

  const openDetail = async (ao) => {
    setSelected(ao)
    if (hasRole('RESPONSABLE')) {
      const res = await aoService.getOffres(ao.id)
      setOffres(res.data.data || [])
    }
  }

  const selectionner = async (offreId) => {
    try {
      await aoService.selectionnerOffre(offreId)
      toast.success('Fournisseur sélectionné, notifications envoyées')
      openDetail(selected)
      load()
    } catch {}
  }

  const eliminer = async (offreId) => {
    const motif = prompt('Motif d\'élimination :')
    if (!motif) return
    try {
      await aoService.eliminerOffre(offreId, motif)
      toast.success('Offre éliminée')
      openDetail(selected)
    } catch {}
  }

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Appels d'offre"
        subtitle={`${aos.length} appel(s) d'offre`}
        action={hasRole('RESPONSABLE') && (
          <button className="btn-primary" onClick={() => setShowCreate(true)}>+ Créer un AO</button>
        )} />

      {aos.length === 0 ? (
        <EmptyState title="Aucun appel d'offre" description="Créez votre premier appel d'offre" icon="📋" />
      ) : (
        <div className="grid gap-4">
          {aos.map(ao => (
            <div key={ao.id} className="card hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => openDetail(ao)}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-gray-900">{ao.reference}</h3>
                    <Badge value={ao.statut} />
                  </div>
                  {ao.description && <p className="text-sm text-gray-500 mb-2">{ao.description}</p>}
                  <div className="flex gap-4 text-xs text-gray-400">
                    <span>📅 Début : {new Date(ao.dateDebut).toLocaleDateString('fr-FR')}</span>
                    <span>📅 Fin : {new Date(ao.dateFin).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
                <span className="text-gray-300 text-xl">›</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal création AO */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Créer un appel d'offre"
        footer={<>
          <button className="btn-secondary" onClick={() => setShowCreate(false)}>Annuler</button>
          <button className="btn-primary" form="ao-form" type="submit">Créer</button>
        </>}>
        <form id="ao-form" onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Date de début</label>
              <input type="date" className="input" value={form.dateDebut} required
                onChange={e => setForm({...form, dateDebut: e.target.value})} />
            </div>
            <div>
              <label className="label">Date de fin</label>
              <input type="date" className="input" value={form.dateFin} required
                onChange={e => setForm({...form, dateFin: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="input" rows={3} value={form.description}
              onChange={e => setForm({...form, description: e.target.value})} />
          </div>
        </form>
      </Modal>

      {/* Modal détail AO + offres */}
      <Modal open={!!selected} onClose={() => setSelected(null)}
        title={selected?.reference || ''}>
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-400">Statut</span><div className="mt-1"><Badge value={selected.statut} /></div></div>
              <div><span className="text-gray-400">Période</span>
                <p className="font-medium">{new Date(selected.dateDebut).toLocaleDateString('fr-FR')} → {new Date(selected.dateFin).toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
            {hasRole('RESPONSABLE') && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Offres reçues ({offres.length})</h4>
                {offres.length === 0 ? (
                  <p className="text-sm text-gray-400">Aucune offre soumise</p>
                ) : (
                  <div className="space-y-3">
                    {offres.map(o => (
                      <div key={o.id} className="border rounded-lg p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-sm">{o.fournisseur?.nomSociete}</p>
                            <p className="text-xs text-gray-400 mt-0.5">
                              💰 {o.prixTotal?.toLocaleString()} MAD · 📅 Livraison {new Date(o.dateLivraison).toLocaleDateString('fr-FR')} · 🛡 {o.dureeGarantie} mois
                            </p>
                          </div>
                          <Badge value={o.statut} />
                        </div>
                        {o.statut === 'EN_ATTENTE' && selected.statut === 'OUVERT' && (
                          <div className="flex gap-2 mt-3">
                            <button className="btn-success text-xs px-3 py-1" onClick={() => selectionner(o.id)}>✓ Sélectionner</button>
                            <button className="btn-danger text-xs px-3 py-1" onClick={() => eliminer(o.id)}>✗ Éliminer</button>
                          </div>
                        )}
                        {o.motifRejet && <p className="text-xs text-red-500 mt-1">Motif : {o.motifRejet}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}