import http from './axios'

export const getCategories = () => http.get('/categories')
export const createCategory = (data) => http.post('/categories/create', data)
export const updateCategory = (data) => http.post('/categories/update', data)
export const deleteCategory = (id) => http.post('/categories/delete', { id })
