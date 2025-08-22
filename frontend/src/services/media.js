const BASE = import.meta.env.VITE_STRAPI_BASE_URL || 'http://localhost:1337';

export function mediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${BASE}${url}`;
}
