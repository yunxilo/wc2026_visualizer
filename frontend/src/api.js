const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return response.json();
}

export function getHealth() {
  return request('/api/health');
}

export function getTeams() {
  return request('/api/wc2026/teams');
}

export function getGroups() {
  return request('/api/wc2026/groups');
}

export function getFixtures() {
  return request('/api/wc2026/fixtures');
}

export function getLiveMatches() {
  return request('/api/wc2026/live');
}

export function getStandings() {
  return request('/api/wc2026/standings');
}

export function createPrediction(payload) {
  return request('/api/predictions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updatePrediction(id, payload) {
  return request(`/api/predictions/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}
