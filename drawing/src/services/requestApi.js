const API_URL = (
  import.meta.env.VITE_API_URL ||
  'http://localhost:5090'
).trim().replace(/\/+$/, '');

export class RequestApiError extends Error {
  constructor(message, status, details = null) {
    super(message);

    this.name = 'RequestApiError';
    this.status = status;
    this.details = details;
  }
}

function getErrorMessage(data, status) {
  if (data?.errors) {
    const errors = Object.values(data.errors)
      .flat()
      .filter(Boolean);

    if (errors.length) {
      return errors.join('\n');
    }
  }

  if (typeof data?.message === 'string') {
    return data.message;
  }

  if (typeof data?.detail === 'string') {
    return data.detail;
  }

  if (typeof data?.title === 'string') {
    return data.title;
  }

  if (typeof data === 'string' && data.trim()) {
    return data;
  }

  return `Request failed (${status})`;
}

async function request(path, body, signal) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method: 'POST',

      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(body),

      signal
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }

    throw new RequestApiError(
      'Unable to connect to the server',
      0
    );
  }

  const contentType =
    response.headers.get('content-type') || '';

  let data = null;

  if (response.status !== 204) {
    if (contentType.includes('json')) {
      data = await response.json().catch(() => null);
    } else {
      data = await response.text().catch(() => null);
    }
  }

  if (!response.ok) {
    throw new RequestApiError(
      getErrorMessage(data, response.status),
      response.status,
      data
    );
  }

  return data;
}

export const requestApi = {
  createArtworkOrder(body, signal) {
    return request(
      '/api/orders/artwork',
      {
        artworkId: body.artworkId,
        fullName: body.fullName.trim(),
        email: body.email.trim(),
        whatsAppNumber: body.whatsAppNumber.trim(),
        address: body.address.trim()
      },
      signal
    );
  },

  createContactMessage(body, signal) {
    return request(
      '/api/contact',
      {
        name: body.name.trim(),
        email: body.email.trim(),
        subject: body.subject.trim(),
        message: body.message.trim()
      },
      signal
    );
  }
};