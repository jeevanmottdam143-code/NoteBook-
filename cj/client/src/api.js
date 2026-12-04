// All calls to the backend live here, so the screens stay clean.
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, method = 'GET', body) {
  const token = localStorage.getItem('cj_token');
  const res = await fetch(BASE + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const api = {
  register: (b) => request('/auth/register', 'POST', b),
  login: (b) => request('/auth/login', 'POST', b),
  getNotes: () => request('/notes'),
  getNote: (id) => request('/notes/' + id),
  createNote: (b) => request('/notes', 'POST', b),
  updateNote: (id, b) => request('/notes/' + id, 'PUT', b),
  deleteNote: (id) => request('/notes/' + id, 'DELETE'),
};
