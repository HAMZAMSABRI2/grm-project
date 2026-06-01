import { useEffect, useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import Modal from '../components/common/Modal'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import ConfirmModal from '../components/common/ConfirmModal'
import * as fournisseurService from '../services/fournisseurService'
import toast from 'react-hot-toast'

export default function FournisseursPage() {
  const [fournisseurs, setFournisseurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [motif, setMotif] = useState('')
  const [showMotifModal, setShowMotifModal] = useState(null)

  useEffect(() => { load() }, [])
  const load = async () => {
    setLoading(true)
    try { const res = await fournisseurService.getAll(); setFournisseurs(res.data.data || []) }
    finally { setLoading(false) }
  }

  const ajouterListeNoire = async () => {
    try {
      await fournisseurService.ajouterListeNoire(showMotifModal, motif)
      toast.success('Fournisseur ajouté à la liste noire')
      setShowMotifModal(null); setMotif(''); load()
    } catch {}
  }

  const retirerListeNoire = async (id) => {
    try { await fournisseurService.retirerListeNoire(id); toast.success('Fournisseur retiré de la liste noire'); load() } catch {}
  }

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Fournisseurs" subtitle={`${fournisseurs.length} fournisseur(s)`} />

      {fournisseurs.length === 0 ? <EmptyState title="Aucun fournisseur" icon="🏢" /> : (
        <div className="card p-0 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="table-th">Société</th>
                <th className="table-th">Email</th>
                <th className="table-th">Gérant</th>
                <th className="table-th">Adresse</th>
                <th className="table-th">Site</th>
                <th className="table-th">Statut</th>
                <th className="table-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {fournisseurs.map(f => (
                <tr key={f.id} className="table-tr">
                  <td className="table-td font-semibold">{f.nomSociete}</td>
                  <td className="table-td text-xs">{f.email}</td>
                  <td className="table-td text-sm">{f.gerant || '—'}</td>
                  <td className="table-td text-xs">{f.adresse || '—'}</td>
                  <td className="table-td text-xs">
                    {f.siteInternet ? <a href={f.siteInternet} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{f.siteInternet}</a> : '—'}
                  </td>
                  <td className="table-td">
                    {f.listeNoire ? (
                      <div>
                        <span className="badge-danger">Liste noire</span>
                        {f.motifListeNoire && <p className="text-xs text-gray-400 mt-0.5">{f.motifListeNoire}</p>}
                      </div>
                    ) : <span className="badge-success">Actif</span>}
                  </td>
                  <td className="table-td">
                    <div className="flex gap-2">
                      {f.listeNoire ? (
                        <button className="text-green-600 text-xs hover:underline" onClick={() => retirerListeNoire(f.id)}>✓ Réhabiliter</button>
                      ) : (
                        <button className="text-red-500 text-xs hover:underline" onClick={() => setShowMotifModal(f.id)}>🚫 Liste noire</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={!!showMotifModal} onClose={() => setShowMotifModal(null)}
        title="Motif de mise en liste noire"
        footer={<>
          <button className="btn-secondary" onClick={() => setShowMotifModal(null)}>Annuler</button>
          <button className="btn-danger" onClick={ajouterListeNoire}>Confirmer</button>
        </>}>
        <div className="space-y-3">
          <p className="text-sm text-gray-600">Indiquez le motif d'élimination de ce fournisseur.</p>
          <textarea className="input" rows={3} value={motif} required
            onChange={e => setMotif(e.target.value)}
            placeholder="Ex: Non-respect des délais de livraison..." />
        </div>
      </Modal>
    </div>
  )
}