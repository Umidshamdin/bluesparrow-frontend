export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5090'
).replace(/\/+$/, '');

export async function apiRequest(path, options = {}) {
  const {
    method = 'GET',
    body,
    token,
    signal,
    headers = {},
  } = options;

  const isFormData = body instanceof FormData;

  const requestHeaders = {
    ...(body !== undefined && !isFormData ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: requestHeaders,
      body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
      signal,
      credentials: 'omit',
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;

    throw new Error(
      'Backend ilə əlaqə yaratmaq mümkün olmadı. API-nin işlədiyini və CORS ayarlarını yoxlayın.'
    );
  }

  const responseText = await response.text();

  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok) {
    const message =
      data?.message ||
      data?.title ||
      (typeof data === 'string' ? data : null) ||
      `API xətası: HTTP ${response.status}`;

    const error = new Error(message);
    error.status = response.status;
    error.details = data;

    throw error;
  }

  return data;
}

export function getImageUrl(imageUrl) {
  if (!imageUrl) return '';

  if (imageUrl.startsWith('https://') || imageUrl.startsWith('http://')) {
    return imageUrl;
  }

  return `${API_BASE_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`;
}