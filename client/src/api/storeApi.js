const API_URL = '/api';
const STORE_API_KEY = 'novastore-client';

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  const body = await response.json();

  if (!response.ok) {
    const message = Array.isArray(body.message)
      ? body.message.join(', ')
      : body.message;
    throw new Error(message || 'Request failed');
  }

  return body.data;
}

export function fetchProducts({ category = 'All', search = '' } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'All') {
    params.set('category', category);
  }
  if (search.trim()) {
    params.set('search', search.trim());
  }
  const query = params.toString();
  return apiRequest(`/products${query ? `?${query}` : ''}`);
}

export function fetchReviews() {
  return apiRequest('/reviews');
}

export function createReview(payload) {
  return apiRequest('/reviews', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': STORE_API_KEY,
    },
    body: JSON.stringify(payload),
  });
}

export function fetchOrders() {
  return apiRequest('/orders');
}

export function createOrder(payload) {
  return apiRequest('/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': STORE_API_KEY,
    },
    body: JSON.stringify(payload),
  });
}
