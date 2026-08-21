const API_BASE_URL = '/api';

export function getAuthToken() {
  return localStorage.getItem('techmart_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('techmart_token', token);
  } else {
    localStorage.removeItem('techmart_token');
  }
}

async function request(endpoint, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API Request failed');
  }

  return data;
}

export const api = {
  // Auth
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password, address) => request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password, address }) }),
  getCurrentUser: () => request('/auth/me'),

  // Products
  getProducts: (query = '', category = 'All', sort = '') => {
    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (category && category !== 'All') params.append('category', category);
    if (sort) params.append('sort', sort);
    return request(`/products?${params.toString()}`);
  },
  getProductById: (id) => request(`/products/${id}`),

  // Orders
  createOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  getUserOrders: (userId) => request(`/orders/user/${userId}`),
};
