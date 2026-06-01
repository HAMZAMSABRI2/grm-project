const map = {
  OUVERT: 'badge-success', FERME: 'badge-gray', SELECTIONNE: 'badge-info', ANNULE: 'badge-danger',
  EN_ATTENTE: 'badge-warning', ACCEPTEE: 'badge-success', REJETEE: 'badge-danger', ELIMINEE: 'badge-danger',
  ORDINATEUR: 'badge-info', IMPRIMANTE: 'badge-info',
  RARE: 'badge-success', FREQUENTE: 'badge-warning', PERMANENTE: 'badge-danger',
  MATERIEL: 'badge-warning', LOGICIEL: 'badge-info',
  ENVOYE: 'badge-info', TRAITE: 'badge-success',
  true: 'badge-danger', false: 'badge-gray',
}
const labels = {
  OUVERT:'Ouvert', FERME:'Fermé', SELECTIONNE:'Sélectionné', ANNULE:'Annulé',
  EN_ATTENTE:'En attente', ACCEPTEE:'Acceptée', REJETEE:'Rejetée', ELIMINEE:'Éliminée',
  ORDINATEUR:'Ordinateur', IMPRIMANTE:'Imprimante',
  RARE:'Rare', FREQUENTE:'Fréquente', PERMANENTE:'Permanente',
  MATERIEL:'Matériel', LOGICIEL:'Logiciel',
  ENVOYE:'Envoyé', TRAITE:'Traité',
}
export default function Badge({ value }) {
  const cls = map[String(value)] || 'badge-gray'
  const label = labels[String(value)] || String(value)
  return <span className={cls}>{label}</span>
}