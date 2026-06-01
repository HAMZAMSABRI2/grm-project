import api from './api'
export const soumettre = (data) => api.post('/besoins', data)
export const getMesBesoins = () => api.get('/besoins/mes-besoins')
export const getParDepartement = (dept) => api.get(`/besoins/departement/${dept}`)
export const getEnAttente = () => api.get('/besoins/en-attente')
export const rattacherAO = (besoinId, aoId) => api.post(`/besoins/${besoinId}/rattacher/${aoId}`)