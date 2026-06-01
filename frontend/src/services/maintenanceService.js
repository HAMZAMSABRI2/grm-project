import api from './api'
export const signalerPanne = (data) => api.post('/maintenance/pannes', data)
export const getAll = () => api.get('/maintenance/pannes')
export const getNonTraitees = () => api.get('/maintenance/pannes/non-traitees')
export const getMesPannes = () => api.get('/maintenance/pannes/mes-pannes')
export const getById = (id) => api.get(`/maintenance/pannes/${id}`)
export const redigerConstat = (id, data) => api.put(`/maintenance/pannes/${id}/constat`, data)
export const decider = (id, decision) => api.put(`/maintenance/pannes/${id}/decision`, { decision })