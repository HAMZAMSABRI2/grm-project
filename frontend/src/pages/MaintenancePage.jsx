import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/layout/PageHeader'
import Modal from '../components/common/Modal'
import Badge from '../components/common/Badge'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import * as maintenanceService from '../services/maintenanceService'
import { getAll as getRessources } from '../services/ressourceService'
import toast from 'react-hot-toast'

export default function MaintenancePage() {
  const { hasRole } = useAuth()
  const [pannes, setPannes] = useState([])
  const [ressources, setRessources] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [constatForm, setConstatForm] = useState({ constats:'', frequence:'RARE', ordre:'MATERIEL' })
  const [showConstat, setShowConstat] = useState(false)
  const [decisionForm, setDecisionForm] = useState('')
  const [showDecision, setShowDecision] = useState(false)

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const [p, r] = await Promise.all([
        hasRole('RESPONSABLE', 'TECHNICIEN') ? maintenanceService.getAll() : maintenanceService.getMesPannes(),
        getRessources()
      ])
      setPannes(p.data.data || [])
      setRessources(r.data.data || [])
    } finally { setLoading(false) }
  }

  const submitConstat = async (e) => {
    e.preventDefault()
    try {
      await maintenanceService.redigerConstat(selected.id, constatForm)
      toast.success('Constat rédigé')
      setShowConstat(false); load()
    } catch {}
  }

  const submitDecision = async (e) => {
    e.preventDefault()
    try {
      await maintenanceService.decider(selected.id, decisionForm)
      toast.success('Décision enregistrée')
      setShowDecision(false); load()
    } catch {}
  }

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Maintenance" subtitle={`${pannes.length} panne(s)`} />

      {pannes.length === 0 ? <EmptyState title="Aucune panne signalée" icon="✅" /> : (
        <div className="space-y-4">
          {pannes.map(p => (
            <div key={p.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="font-semibold text-gray-900">
                      {p.ressource?.numInventaire} — {p.ressource?.marque}
                    </span>
                    <Badge value={p.traitee ? 'TRAITE' : 'EN_ATTENTE'} />
                    {p.frequence && <Badge value={p.frequence} />}
                    {p.ordre && <Badge value={p.ordre} />}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{p.description}</p>
                  {p.constats && (
                    <div className="bg-amber-50 rounded-lg p-3 text-sm text-amber-800 mb-2">
                      <p className="font-medium text-xs mb-1">Constat technicien :</p>
                      {p.constats}
                    </div>
                  )}
                  {p.decisionResponsable && (
                    <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                      <p className="font-medium text-xs mb-1">Décision responsable :</p>
                      {p.decisionResponsable}
                    </div>
                  )}
                  <div className="flex gap-4 text-xs text-gray-400 mt-2">
                    <span>📅 {p.createdAt ? new Date(p.createdAt).toLocaleDateString('fr-FR') : '—'}</span>
                    <span>👤 {p.signalePar?.nom} {p.signalePar?.prenom}</span>
                    {p.technicien && <span>🔧 {p.technicien.nom} {p.technicien.prenom}</span>}
                  </div>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  {hasRole('TECHNICIEN') && !p.traitee && (
                    <button className="btn-secondary text-xs px-3 py-1.5" onClick={() => { setSelected(p); setShowConstat(true) }}>
                      📝 Rédiger constat
                    </button>
                  )}
                  {hasRole('RESPONSABLE') && p.constats && !p.traitee && (
                    <button className="btn-primary text-xs px-3 py-1.5" onClick={() => { setSelected(p); setShowDecision(true) }}>
                      ⚖️ Décision
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={showConstat} onClose={() => setShowConstat(false)} title="Rédiger un constat"
        footer={<>
          <button className="btn-secondary" onClick={() => setShowConstat(false)}>Annuler</button>
          <button className="btn-primary" form="constat-form" type="submit">Soumettre</button>
        </>}>
        <form id="constat-form" onSubmit={submitConstat} className="space-y-4">
          <div>
            <label className="label">Description détaillée</label>
            <textarea className="input" rows={4} required value={constatForm.constats}
              onChange={e => setConstatForm({...constatForm, constats: e.target.value})}
              placeholder="Décrivez la panne en détail..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Fréquence</label>
              <select className="input" value={constatForm.frequence}
                onChange={e => setConstatForm({...constatForm, frequence: e.target.value})}>
                <option value="RARE">Rare</option>
                <option value="FREQUENTE">Fréquente</option>
                <option value="PERMANENTE">Permanente</option>
              </select>
            </div>
            <div>
              <label className="label">Ordre</label>
              <select className="input" value={constatForm.ordre}
                onChange={e => setConstatForm({...constatForm, ordre: e.target.value})}>
                <option value="MATERIEL">Matériel</option>
                <option value="LOGICIEL">Logiciel</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>

      <Modal open={showDecision} onClose={() => setShowDecision(false)} title="Décision de maintenance"
        footer={<>
          <button className="btn-secondary" onClick={() => setShowDecision(false)}>Annuler</button>
          <button className="btn-primary" form="decision-form" type="submit">Enregistrer</button>
        </>}>
        <form id="decision-form" onSubmit={submitDecision} className="space-y-4">
          <div>
            <label className="label">Décision</label>
            <select className="input" value={decisionForm} required
              onChange={e => setDecisionForm(e.target.value)}>
              <option value="">— Choisir —</option>
              <option value="REPARATION_FOURNISSEUR">Renvoyer au fournisseur pour réparation</option>
              <option value="REMPLACEMENT_FOURNISSEUR">Renvoyer au fournisseur pour remplacement</option>
              <option value="REPARATION_INTERNE">Réparation interne</option>
              <option value="MISE_AU_REBUT">Mise au rebut</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  )
}