import { useEffect, useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import Modal from '../components/common/Modal'
import Badge from '../components/common/Badge'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import ConfirmModal from '../components/common/ConfirmModal'
import * as ressourceService from '../services/ressourceService'
import * as fournisseurService from '../services/fournisseurService'
import toast from 'react-hot-toast'

const emptyForm = { numInventaire:'', typeRessource:'ORDINATEUR', marque:'', dureeGarantie:0, fournisseurId:'', cpu:'', ram:'', disqueDur:'', ecran:'', vitesseImpression:'', resolution:'' }

export default function RessourcesPage() {
  const [ressources, setRessources] = useState([])
  const [fournisseurs, setFournisseurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteId, setDeleteId] = useState(null)
  const [filter, setFilter] = useState('')

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const [r, f] = await Promise.all([ressourceService.getAll(), fournisseurService.getAll()])
      setRessources(r.data.data || [])
      setFournisseurs(f.data.data || [])
    } finally { setLoading(false) }
  }

  const openCreate = () => { setEditItem(null); setForm(emptyForm); setShowModal(true) }
  const openEdit = (r) => {
    setEditItem(r)
    setForm({ numInventaire: r.numInventaire, typeRessource: r.typeRessource, marque: r.marque,
      dureeGarantie: r.dureeGarantie, fournisseurId: r.fournisseur?.id || '',
      cpu: r.cpu||'', ram: r.ram||'', disqueDur: r.disqueDur||'', ecran: r.ecran||'',
      vitesseImpression: r.vitesseImpression||'', resolution: r.resolution||'' })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editItem) { await ressourceService.update(editItem.id, form); toast.success('Ressource modifiée') }
      else { await ressourceService.creer(form); toast.success('Ressource créée') }
      setShowModal(false); load()
    } catch {}
  }

  const handleDelete = async () => {
    try { await ressourceService.supprimer(deleteId); toast.success('Ressource supprimée'); setDeleteId(null); load() } catch {}
  }

  const filtered = ressources.filter(r =>
    !filter || r.numInventaire.toLowerCase().includes(filter.toLowerCase()) ||
    r.marque.toLowerCase().includes(filter.toLowerCase())
  )

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Ressources" subtitle={`${ressources.length} ressource(s)`}
        action={<button className="btn-primary" onClick={openCreate}>+ Nouvelle ressource</button>} />

      <div className="card mb-6">
        <input className="input max-w-sm" placeholder="🔍 Rechercher par inventaire ou marque..."
          value={filter} onChange={e => setFilter(e.target.value)} />
      </div>

      {filtered.length === 0 ? <EmptyState title="Aucune ressource" icon="💻" /> : (
        <div className="card p-0 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="table-th">N° Inventaire</th>
                <th className="table-th">Type</th>
                <th className="table-th">Marque</th>
                <th className="table-th">Détails</th>
                <th className="table-th">Garantie</th>
                <th className="table-th">Fournisseur</th>
                <th className="table-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id} className="table-tr">
                  <td className="table-td font-mono text-xs font-medium text-blue-700">{r.numInventaire}</td>
                  <td className="table-td"><Badge value={r.typeRessource} /></td>
                  <td className="table-td font-medium">{r.marque}</td>
                  <td className="table-td text-xs text-gray-500">
                    {r.typeRessource === 'ORDINATEUR'
                      ? `${r.cpu || ''} · ${r.ram || ''}`
                      : `${r.vitesseImpression || ''} ppm · ${r.resolution || ''}`}
                  </td>
                  <td className="table-td text-xs">{r.dureeGarantie} mois</td>
                  <td className="table-td text-xs">{r.fournisseur?.nomSociete || '—'}</td>
                  <td className="table-td">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:underline text-xs" onClick={() => openEdit(r)}>✏️</button>
                      <button className="text-red-500 hover:underline text-xs" onClick={() => setDeleteId(r.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)}
        title={editItem ? 'Modifier ressource' : 'Nouvelle ressource'}
        footer={<>
          <button className="btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
          <button className="btn-primary" form="r-form" type="submit">{editItem ? 'Modifier' : 'Créer'}</button>
        </>}>
        <form id="r-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">N° Inventaire</label>
              <input className="input" value={form.numInventaire} required
                disabled={!!editItem}
                onChange={e => setForm({...form, numInventaire: e.target.value})} />
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={form.typeRessource}
                onChange={e => setForm({...form, typeRessource: e.target.value})}>
                <option value="ORDINATEUR">Ordinateur</option>
                <option value="IMPRIMANTE">Imprimante</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Marque</label>
              <input className="input" value={form.marque} required
                onChange={e => setForm({...form, marque: e.target.value})} />
            </div>
            <div>
              <label className="label">Garantie (mois)</label>
              <input className="input" type="number" value={form.dureeGarantie}
                onChange={e => setForm({...form, dureeGarantie: +e.target.value})} />
            </div>
          </div>
          <div>
            <label className="label">Fournisseur</label>
            <select className="input" value={form.fournisseurId}
              onChange={e => setForm({...form, fournisseurId: e.target.value})}>
              <option value="">— Sélectionner —</option>
              {fournisseurs.map(f => <option key={f.id} value={f.id}>{f.nomSociete}</option>)}
            </select>
          </div>
          {form.typeRessource === 'ORDINATEUR' ? (
            <div className="grid grid-cols-2 gap-4">
              <div><label className="label">CPU</label><input className="input" value={form.cpu} onChange={e => setForm({...form, cpu: e.target.value})} /></div>
              <div><label className="label">RAM</label><input className="input" value={form.ram} onChange={e => setForm({...form, ram: e.target.value})} /></div>
              <div><label className="label">Disque dur</label><input className="input" value={form.disqueDur} onChange={e => setForm({...form, disqueDur: e.target.value})} /></div>
              <div><label className="label">Écran</label><input className="input" value={form.ecran} onChange={e => setForm({...form, ecran: e.target.value})} /></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div><label className="label">Vitesse (ppm)</label><input className="input" type="number" value={form.vitesseImpression} onChange={e => setForm({...form, vitesseImpression: +e.target.value})} /></div>
              <div><label className="label">Résolution (dpi)</label><input className="input" value={form.resolution} onChange={e => setForm({...form, resolution: e.target.value})} /></div>
            </div>
          )}
        </form>
      </Modal>

      <ConfirmModal open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Supprimer la ressource" message="Voulez-vous vraiment supprimer cette ressource ?" danger />
    </div>
  )
}