import http from './axios'

export const getTodos = (params) => http.get('/todos', { params })
export const getTodoById = (id) => http.get(`/todos/${id}`)
export const createTodo = (data) => http.post('/todos/create', data)
export const updateTodo = (data) => http.post('/todos/update', data)
export const deleteTodo = (id) => http.post('/todos/delete', { id })
export const updateTodoStatus = (id, status) =>
  http.post('/todos/updateStatus', { id, status })
