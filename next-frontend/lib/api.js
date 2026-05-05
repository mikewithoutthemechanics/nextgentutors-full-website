const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

async function fetchAPI(endpoint, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || 'Failed to fetch API');
  }

  return res.json();
}

export const api = {
  // Tutor Search
  searchTutors: (query) => fetchAPI(`/tutors/search?${new URLSearchParams(query)}`),
  
  // Dashboard Data
  getDashboard: (token) => fetchAPI('/dashboard', { token }),
  
  // Sessions
  getSessions: (token) => fetchAPI('/sessions', { token }),
  
  // Ratings
  submitRating: (data, token) => fetchAPI('/ratings', { method: 'POST', body: data, token }),
};
