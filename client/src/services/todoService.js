import api from './api.js';

export const getTodos = async (filter = '') => {
  const params = filter ? { filter } : {};
  const response = await api.get('/todos', { params });
  return response.data;
};

export const createTodo = async (title) => {
  const response = await api.post('/todos', { title });
  return response.data;
};

export const updateTodo = async (id, updates) => {
  const response = await api.put(`/todos/${id}`, updates);
  return response.data;
};

export const deleteTodo = async (id) => {
  const response = await api.delete(`/todos/${id}`);
  return response.data;
};
