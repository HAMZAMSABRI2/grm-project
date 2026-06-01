import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/layout/PageHeader'
import Modal from '../components/common/Modal'
import Badge from '../components/common/Badge'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import * as aoService from '../services/appelOffreService'
import toast from 'react-hot-toast'

export default function MesOffresPage() {
  const { user } = useAuth()
  const [aos, setAos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [selectedAO, setSelectedAO] = useState(null)
  const [form, setForm] = useState({ appelOffreId:'', dateLivraison:'', dureeGarantie:12, prixTotal:'', lignes:[{ typeRessource:'ORDINATEUR', marque:'', quantite:1, prixUnitaire:'', dureeGarantie:12 }] })

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const res = await aoService.getOuverts()
      setAos(res.data.data || [])
    } finally { setLoading(false) }
  }

  const openSoumettre = (ao) => {
    setSelectedAO(ao)
    setForm({ appelOffreId: ao.id, dateLivraison:'', dureeGarantie:12, prixTotal:'',
      lignes:[{ typeRessource:'ORDINATEUR', marque:'', quantite:1, prixUnitaire:'', dureeGarantie:12 }] })
    setShowModal(true)
  }

  const addLigne = () => setForm({...form, lignes:[...form.lignes, { typeRessource:'ORDINATEUR', marque:'', quantite:1, prixUnitaire:'', dureeGarantie:12 }]})
  const removeLigne = (i) => setForm({...form, lignes: form.lignes.filter((_,idx) => idx !== i)})
  const updateLigne = (i, field, val) => {
    const lignes = [...form.lignes]
    lignes[i] = {...lignes[i], [field]: val}
    setForm({...form, lignes})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await aoService.soumettreOffre(form)
      toast.success('Offre soumise avec succès')
      setShowModal(false); load()
    } catch {}
  }

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Appels d'offre ouverts" subtitle="Consultez et soumettez vos offres" />

      {aos.length === 0 ? (
        <EmptyState title="Aucun appel d'offre ouvert" description="Revenez plus tard pour consulter les nouveaux appels d'offre" icon="📋" />
      ) : (
        <div className="grid gap-4">
          {aos.map(ao => (
            <div key={ao.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900 text-lg">{ao.reference}</h3>
                    <Badge value={ao.statut} />
                  </div>
                  {ao.description && <p className="text-sm text-gray-500 mb-3">{ao.description}</p>}
                  <div className="flex gap-6 text-sm text-gray-400">
                    <span>📅 Début : <strong className="text-gray-600">{new Date(ao.dateDebut).toLocaleDateString('fr-FR')}</strong></span>
                    <span>📅 Clôture : <strong className="text-gray-600">{new Date(ao.dateFin).toLocaleDateString('fr-FR')}</strong></span>
                  </div>
                </div>
                <button className="btn-primary text-sm" onClick={() => openSoumettre(ao)}>
                  📨 Soumettre offre
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)}
        title={`Offre pour ${selectedAO?.reference}`}
        footer={<>
          <button className="btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
          <button className="btn-primary" form="offre-form" type="submit">Soumettre l'offre</button>
        </>}>
        <form id="offre-form" onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Date de livraison</label>
              <input type="date" className="input" required value={form.dateLivraison}
                onChange={e => setForm({...form, dateLivraison: e.target.value})} />
            </div>
            <div>
              <label className="label">Garantie globale (mois)</label>
              <input type="number" min="1" className="input" value={form.dureeGarantie}
                onChange={e => setForm({...form, dureeGarantie: +e.target.value})} />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="label mb-0">Articles de l'offre</label>
              <button type="button" className="text-blue-600 text-sm hover:underline" onClick={addLigne}>+ Ajouter article</button>
            </div>
            <div className="space-y-3">
              {form.lignes.map((l, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-3 relative">
                  {form.lignes.length > 1 && (
                    <button type="button" className="absolute top-2 right-2 text-red-400 hover:text-red-600 text-lg"
                      onClick={() => removeLigne(i)}>×</button>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label text-xs">Type</label>
                      <select className="input text-sm" value={l.typeRessource}
                        onChange={e => updateLigne(i, 'typeRessource', e.target.value)}>
                        <option value="ORDINATEUR">Ordinateur</option>
                        <option value="IMPRIMANTE">Imprimante</option>
                      </select>
                    </div>
                    <div>
                      <label className="label text-xs">Marque</label>
                      <input className="input text-sm" value={l.marque} placeholder="ex: Dell"
                        onChange={e => updateLigne(i, 'marque', e.target.value)} />
                    </div>
                    <div>
                      <label className="label text-xs">Quantité</label>
                      <input type="number" min="1" className="input text-sm" value={l.quantite}
                        onChange={e => updateLigne(i, 'quantite', +e.target.value)} />
                    </div>
                    <div>
                      <label className="label text-xs">Prix unitaire (MAD)</label>
                      <input type="number" className="input text-sm" value={l.prixUnitaire}
                        onChange={e => updateLigne(i, 'prixUnitaire', +e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Prix total (MAD)</label>
            <input type="number" className="input" required value={form.prixTotal}
              onChange={e => setForm({...form, prixTotal: +e.target.value})} />
          </div>
        </form>
      </Modal>
    </div>
  )
}