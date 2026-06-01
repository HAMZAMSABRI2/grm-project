import api from './api'
export const getAll = () => api.get('/appels-offre')
export const getOuverts = () => api.get('/appels-offre/ouverts')
export const getById = (id) => api.get(`/appels-offre/${id}`)
export const creer = (data) => api.post('/appels-offre', data)
export const getOffres = (id) => api.get(`/appels-offre/${id}/offres`)
export const soumettreOffre = (data) => api.post('/appels-offre/offres', data)
export const selectionnerOffre = (id) => api.post(`/appels-offre/offres/${id}/selectionner`)
export const eliminerOffre = (id, motif) => api.post(`/appels-offre/offres/${id}/eliminer`, { motif })