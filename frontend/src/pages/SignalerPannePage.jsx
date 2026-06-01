import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/layout/PageHeader'
import { getMesRessources } from '../services/ressourceService'
import { signalerPanne } from '../services/maintenanceService'
import toast from 'react-hot-toast'

export default function SignalerPannePage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [ressources, setRessources] = useState([])
  const [form, setForm] = useState({ ressourceId:'', description:'', dateApparition:'', frequence:'RARE', ordre:'MATERIEL' })
  const [loading, setLoading] = useState(false)
  const [selectedType, setSelectedType] = useState('')

  useEffect(() => {
    getMesRessources().then(res => {
      const aff = res.data.data || []
      setRessources(aff.map(a => a.ressource).filter(Boolean))
    }).catch(() => {})
  }, [])

  const handleRessourceChange = (id) => {
    const r = ressources.find(r => String(r.id) === id)
    setSelectedType(r?.typeRessource || '')
    setForm({...form, ressourceId: id, ordre: r?.typeRessource === 'IMPRIMANTE' ? 'MATERIEL' : form.ordre})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await signalerPanne(form)
      toast.success('Panne signalée avec succès')
      navigate('/mes-pannes')
    } finally { setLoading(false) }
  }

  return (
    <div>
      <PageHeader title="Signaler une panne" />
      <div className="card max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">Ressource concernée</label>
            <select className="input" required value={form.ressourceId}
              onChange={e => handleRessourceChange(e.target.value)}>
              <option value="">— Sélectionner votre ressource —</option>
              {ressources.map(r => (
                <option key={r.id} value={r.id}>{r.numInventaire} — {r.marque} ({r.typeRessource})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Description de la panne</label>
            <textarea className="input" rows={4} required value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
              placeholder="Décrivez le problème rencontré..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Date d'apparition</label>
              <input type="date" className="input" value={form.dateApparition}
                onChange={e => setForm({...form, dateApparition: e.target.value})} />
            </div>
            <div>
              <label className="label">Fréquence</label>
              <select className="input" value={form.frequence}
                onChange={e => setForm({...form, frequence: e.target.value})}>
                <option value="RARE">Rare</option>
                <option value="FREQUENTE">Fréquente</option>
                <option value="PERMANENTE">Permanente</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Ordre</label>
            <select className="input" value={form.ordre} disabled={selectedType === 'IMPRIMANTE'}
              onChange={e => setForm({...form, ordre: e.target.value})}>
              <option value="MATERIEL">Matériel</option>
              {selectedType !== 'IMPRIMANTE' && <option value="LOGICIEL">Logiciel</option>}
            </select>
            {selectedType === 'IMPRIMANTE' && (
              <p className="text-xs text-amber-600 mt-1">⚠️ Les pannes d'imprimante sont uniquement d'ordre matériel</p>
            )}
          </div>
          <div className="flex gap-3 justify-end">
            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Annuler</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Envoi...' : 'Signaler la panne'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}