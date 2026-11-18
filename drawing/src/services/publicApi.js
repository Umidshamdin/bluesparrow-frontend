import { apiRequest } from './apiClient.js';

function buildQuery(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  const result = query.toString();
  return result ? `?${result}` : '';
}

export const publicApi = {
  health(signal) {
    return apiRequest('/health', { signal });
  },

  getCategories(lang = 'az', signal) {
    return apiRequest(`/api/public/categories${buildQuery({ lang })}`, { signal });
  },

  getCategory(slug, lang = 'az', signal) {
    return apiRequest(`/api/public/categories/${encodeURIComponent(slug)}${buildQuery({ lang })}`, { signal });
  },

  getArtworks(params = {}, signal) {
    return apiRequest(`/api/public/artworks${buildQuery({
      page: 1,
      pageSize: 12,
      lang: 'az',
      ...params,
    })}`, { signal });
  },

  getArtwork(id, lang = 'az', signal) {
    return apiRequest(`/api/public/artworks/${encodeURIComponent(id)}${buildQuery({ lang })}`, { signal });
  },

  getSliders(lang = 'az', signal) {
    return apiRequest(`/api/public/sliders${buildQuery({ lang })}`, { signal });
  },

  getCarousels(lang = 'az', signal) {
    return apiRequest(`/api/public/carousels${buildQuery({ lang })}`, { signal });
  },

  getCarousel(slug, lang = 'az', signal) {
    return apiRequest(`/api/public/carousels/${encodeURIComponent(slug)}${buildQuery({ lang })}`, { signal });
  },

  getArtists(params = {}, signal) {
    return apiRequest(`/api/public/artists${buildQuery({
      page: 1,
      pageSize: 12,
      ...params,
    })}`, { signal });
  },

  getArtist(id, lang = 'az', signal) {
    return apiRequest(`/api/public/artists/${encodeURIComponent(id)}${buildQuery({ lang })}`, { signal });
  },
};