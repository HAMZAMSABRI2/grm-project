import { useEffect, useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import Modal from '../components/common/Modal'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import * as ressourceService from '../services/ressourceService'
import * as utilisateurService from '../services/api'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function AffectationsPage() {
  const [affectations, setAffectations] = useState([])
  const [ressources, setRessources] = useState([])
  const [utilisateurs, setUtilisateurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ ressourceId:'', type:'PERSONNE', personneId:'', departement:'' })

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const [aff, res, users] = await Promise.all([
        ressourceService.getAffectations(),
        ressourceService.getAll(),
        api.get('/utilisateurs')
      ])
      setAffectations(aff.data.data || [])
      setRessources(res.data.data || [])
      setUtilisateurs(users.data.data || [])
    } catch {} finally { setLoading(false) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await ressourceService.affecter(form)
      toast.success('Ressource affectée avec succès')
      setShowModal(false)
      setForm({ ressourceId:'', type:'PERSONNE', personneId:'', departement:'' })
      load()
    } catch {}
  }

  const handleSupprimer = async (id) => {
    if (!confirm('Désactiver cette affectation ?')) return
    try {
      await ressourceService.supprimerAffectation(id)
      toast.success('Affectation supprimée')
      load()
    } catch {}
  }

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Affectations" subtitle={`${affectations.length} affectation(s)`}
        action={<button className="btn-primary" onClick={() => setShowModal(true)}>+ Affecter ressource</button>} />

      {affectations.length === 0 ? <EmptyState title="Aucune affectation" icon="🔗" /> : (
        <div className="card p-0 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="table-th">Ressource</th>
                <th className="table-th">Type</th>
                <th className="table-th">Bénéficiaire</th>
                <th className="table-th">Département</th>
                <th className="table-th">Date</th>
                <th className="table-th">Statut</th>
                <th className="table-th">Action</th>
              </tr>
            </thead>
            <tbody>
              {affectations.map(a => (
                <tr key={a.id} className="table-tr">
                  <td className="table-td font-mono text-xs text-blue-700">{a.ressource?.numInventaire}</td>
                  <td className="table-td text-xs">{a.type}</td>
                  <td className="table-td text-sm">{a.personne ? `${a.personne.nom} ${a.personne.prenom}` : '—'}</td>
                  <td className="table-td text-sm">{a.departement || '—'}</td>
                  <td className="table-td text-xs">{a.dateAffectation ? new Date(a.dateAffectation).toLocaleDateString('fr-FR') : '—'}</td>
                  <td className="table-td">
                    <span className={a.actif ? 'badge-success' : 'badge-gray'}>{a.actif ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td className="table-td">
                    {a.actif && <button className="text-red-500 text-xs hover:underline" onClick={() => handleSupprimer(a.id)}>Désactiver</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Affecter une ressource"
        footer={<>
          <button className="btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
          <button className="btn-primary" form="aff-form" type="submit">Affecter</button>
        </>}>
        <form id="aff-form" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Ressource</label>
            <select className="input" required value={form.ressourceId}
              onChange={e => setForm({...form, ressourceId: e.target.value})}>
              <option value="">— Sélectionner —</option>
              {ressources.map(r => <option key={r.id} value={r.id}>{r.numInventaire} — {r.marque}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Type d'affectation</label>
            <select className="input" value={form.type}
              onChange={e => setForm({...form, type: e.target.value})}>
              <option value="PERSONNE">Personne</option>
              <option value="DEPARTEMENT">Département</option>
            </select>
          </div>
          {form.type === 'PERSONNE' ? (
            <div>
              <label className="label">Personne</label>
              <select className="input" value={form.personneId}
                onChange={e => setForm({...form, personneId: e.target.value})}>
                <option value="">— Sélectionner —</option>
                {utilisateurs.map(u => <option key={u.id} value={u.id}>{u.nom} {u.prenom} ({u.role})</option>)}
              </select>
            </div>
          ) : (
            <div>
              <label className="label">Département</label>
              <input className="input" value={form.departement}
                onChange={e => setForm({...form, departement: e.target.value})} placeholder="ex: Informatique" />
            </div>
          )}
        </form>
      </Modal>
    </div>
  )
}