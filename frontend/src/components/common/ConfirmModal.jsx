import Modal from './Modal'
export default function ConfirmModal({ open, onClose, onConfirm, title, message, danger }) {
  return (
    <Modal open={open} onClose={onClose} title={title}
      footer={<>
        <button onClick={onClose} className="btn-secondary">Annuler</button>
        <button onClick={onConfirm} className={danger ? 'btn-danger' : 'btn-primary'}>Confirmer</button>
      </>}>
      <p className="text-gray-600">{message}</p>
    </Modal>
  )
}