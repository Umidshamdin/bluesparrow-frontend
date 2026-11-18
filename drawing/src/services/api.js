export const BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5090').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export function imageUrl(value) {
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;

  return BASE_URL + (value.startsWith('/') ? value : `/${value}`);
}

export function queryString(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      query.set(key, String(value));
    }
  });

  const result = query.toString();

  return result ? `?${result}` : '';
}

export async function request(path, { token, body, signal, method = 'GET', ...rest } = {}) {
  const isForm = body instanceof FormData;
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      signal,
      ...rest,
      headers: {
        ...(isForm || body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(rest.headers || {})
      },
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body)
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;

    throw new ApiError('network', 0, null);
  }

  const raw = await response.text();
  let data = null;

  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = raw;
  }

  if (!response.ok) {
    const details = data?.errors ? Object.values(data.errors).flat().join(' ') : '';

    throw new ApiError(
      data?.message || details || data?.title || (typeof data === 'string' ? data : '') || `HTTP ${response.status}`,
      response.status,
      data
    );
  }

  return data;
}

export const api = {
  health: signal =>
    request('/health', { signal }),

  artworks: ({ search, sort, saleStatus, page, pageSize, lang } = {}, signal) =>
    request(`/api/public/artworks${queryString({ search, sort, saleStatus, page, pageSize, lang })}`, { signal }),

  artwork: (id, lang, signal) =>
    request(`/api/public/artworks/${encodeURIComponent(id)}${queryString({ lang })}`, { signal }),

  sliders: (lang, signal) =>
    request(`/api/public/sliders${queryString({ lang })}`, { signal }),

  carousels: (lang, signal) =>
    request(`/api/public/carousels${queryString({ lang })}`, { signal }),

  carousel: (slug, lang, signal) =>
    request(`/api/public/carousels/${encodeURIComponent(slug)}${queryString({ lang })}`, { signal }),

  register: body =>
    request('/api/auth/artists/register', { method: 'POST', body }),

  verifyRegistration: body =>
    request('/api/auth/artists/verify-email', { method: 'POST', body }),

  resendRegistration: body =>
    request('/api/auth/artists/resend-code', { method: 'POST', body }),

  artistLogin: (email, password) =>
    request('/api/auth/artists/login', { method: 'POST', body: { email, password } }),

  requestPasswordReset: email =>
    request('/api/auth/artists/password/request-reset', { method: 'POST', body: { email } }),

  resetPassword: (email, code, newPassword) =>
    request('/api/auth/artists/password/reset', { method: 'POST', body: { email, code, newPassword } }),

  placeOrder: body =>
    request('/api/public/orders', { method: 'POST', body }),

  me: token =>
    request('/api/auth/me', { token }),

  artistProfile: token =>
    request('/api/artist/profile', { token }),

  uploadImage: (file, token) => {
    const body = new FormData();

    body.append('file', file);

    return request('/api/media/images', { method: 'POST', token, body });
  }
};