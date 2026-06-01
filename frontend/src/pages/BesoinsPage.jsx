import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/layout/PageHeader'
import Modal from '../components/common/Modal'
import Badge from '../components/common/Badge'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import * as besoinService from '../services/besoinService'
import { getAll as getAOs } from '../services/appelOffreService'
import toast from 'react-hot-toast'

const emptyForm = { typeRessource: 'ORDINATEUR', marque:'', cpu:'', ram:'', disqueDur:'', ecran:'', vitesseImpression:'', resolution:'', justification:'', quantite:1 }

export default function BesoinsPage() {
  const { hasRole, user } = useAuth()
  const [besoins, setBesoins] = useState([])
  const [aos, setAos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [rattacherModal, setRattacherModal] = useState(null)
  const [selectedAO, setSelectedAO] = useState('')

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const [b, ao] = await Promise.all([
        hasRole('RESPONSABLE') ? besoinService.getEnAttente() : besoinService.getMesBesoins(),
        getAOs()
      ])
      setBesoins(b.data.data || [])
      setAos(ao.data.data || [])
    } finally { setLoading(false) }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try { await besoinService.soumettre(form); toast.success('Besoin soumis'); setShowCreate(false); load() } catch {}
  }

  const handleRattacher = async () => {
    if (!selectedAO) return
    try { await besoinService.rattacherAO(rattacherModal, selectedAO); toast.success('Besoin rattaché à l\'AO'); setRattacherModal(null); load() } catch {}
  }

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <PageHeader title="Besoins en ressources" subtitle={`${besoins.length} besoin(s)`}
        action={!hasRole('RESPONSABLE') && (
          <button className="btn-primary" onClick={() => setShowCreate(true)}>+ Soumettre besoin</button>
        )} />

      {besoins.length === 0 ? <EmptyState title="Aucun besoin" icon="📝" description={hasRole('RESPONSABLE') ? 'Aucun besoin en attente' : 'Soumettez votre premier besoin'} /> : (
        <div className="grid gap-4">
          {besoins.map(b => (
            <div key={b.id} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <Badge value={b.typeRessource} />
                    <Badge value={b.statut} />
                    <span className="text-sm font-medium text-gray-900">{b.marque || 'Toute marque'}</span>
                  </div>
                  {b.justification && <p className="text-sm text-gray-500 mt-1">{b.justification}</p>}
                  <div className="flex gap-4 text-xs text-gray-400 mt-2">
                    <span>👤 {b.demandeur?.nom} {b.demandeur?.prenom}</span>
                    <span>🏛️ {b.departement}</span>
                    <span>Qté : {b.quantite}</span>
                  </div>
                  {b.typeRessource === 'ORDINATEUR' && (
                    <div className="flex gap-3 text-xs text-gray-400 mt-1">
                      {b.cpu && <span>CPU: {b.cpu}</span>}
                      {b.ram && <span>RAM: {b.ram}</span>}
                      {b.disqueDur && <span>HDD: {b.disqueDur}</span>}
                    </div>
                  )}
                </div>
                {hasRole('RESPONSABLE') && b.statut === 'EN_ATTENTE' && (
                  <button className="btn-secondary text-xs px-3 py-1.5" onClick={() => setRattacherModal(b.id)}>
                    🔗 Rattacher à un AO
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal créer besoin */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Soumettre un besoin"
        footer={<>
          <button className="btn-secondary" onClick={() => setShowCreate(false)}>Annuler</button>
          <button className="btn-primary" form="b-form" type="submit">Soumettre</button>
        </>}>
        <form id="b-form" onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Type</label>
              <select className="input" value={form.typeRessource}
                onChange={e => setForm({...form, typeRessource: e.target.value})}>
                <option value="ORDINATEUR">Ordinateur</option>
                <option value="IMPRIMANTE">Imprimante</option>
              </select>
            </div>
            <div>
              <label className="label">Quantité</label>
              <input type="number" min="1" className="input" value={form.quantite}
                onChange={e => setForm({...form, quantite: +e.target.value})} />
            </div>
          </div>
          <div>
            <label className="label">Marque souhaitée</label>
            <input className="input" value={form.marque} placeholder="Optionnel"
              onChange={e => setForm({...form, marque: e.target.value})} />
          </div>
          {form.typeRessource === 'ORDINATEUR' ? (
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">CPU</label><input className="input" value={form.cpu} placeholder="ex: i7-12e gen" onChange={e => setForm({...form, cpu: e.target.value})} /></div>
              <div><label className="label">RAM</label><input className="input" value={form.ram} placeholder="ex: 16 GB" onChange={e => setForm({...form, ram: e.target.value})} /></div>
              <div><label className="label">Disque dur</label><input className="input" value={form.disqueDur} placeholder="ex: 512 GB SSD" onChange={e => setForm({...form, disqueDur: e.target.value})} /></div>
              <div><label className="label">Écran</label><input className="input" value={form.ecran} placeholder="ex: 24 pouces" onChange={e => setForm({...form, ecran: e.target.value})} /></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Vitesse (ppm)</label><input type="number" className="input" value={form.vitesseImpression} onChange={e => setForm({...form, vitesseImpression: +e.target.value})} /></div>
              <div><label className="label">Résolution (dpi)</label><input className="input" value={form.resolution} onChange={e => setForm({...form, resolution: e.target.value})} /></div>
            </div>
          )}
          <div>
            <label className="label">Justification</label>
            <textarea className="input" rows={3} value={form.justification}
              onChange={e => setForm({...form, justification: e.target.value})}
              placeholder="Expliquez pourquoi ce matériel est nécessaire..." />
          </div>
        </form>
      </Modal>

      {/* Modal rattacher AO */}
      <Modal open={!!rattacherModal} onClose={() => setRattacherModal(null)} title="Rattacher à un appel d'offre"
        footer={<>
          <button className="btn-secondary" onClick={() => setRattacherModal(null)}>Annuler</button>
          <button className="btn-primary" onClick={handleRattacher}>Rattacher</button>
        </>}>
        <div className="space-y-3">
          <p className="text-sm text-gray-600">Sélectionnez l'appel d'offre auquel rattacher ce besoin.</p>
          <select className="input" value={selectedAO} onChange={e => setSelectedAO(e.target.value)}>
            <option value="">— Sélectionner un AO —</option>
            {aos.filter(a => a.statut === 'OUVERT').map(a => (
              <option key={a.id} value={a.id}>{a.reference}</option>
            ))}
          </select>
        </div>
      </Modal>
    </div>
  )
}