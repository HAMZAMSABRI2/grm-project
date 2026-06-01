import api from './api'
export const getAll = () => api.get('/fournisseurs')
export const getById = (id) => api.get(`/fournisseurs/${id}`)
export const register = (data) => api.post('/fournisseurs/register', data)
export const update = (id, data) => api.put(`/fournisseurs/${id}`, data)
export const ajouterListeNoire = (id, motif) => api.post(`/fournisseurs/${id}/liste-noire`, { motif })
export const retirerListeNoire = (id) => api.delete(`/fournisseurs/${id}/liste-noire`)