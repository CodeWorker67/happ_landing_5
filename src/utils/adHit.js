const VID_KEY = 'landing_ad_vid';

export function getOrCreateAdVisitorId() {
  if (typeof window === 'undefined') return '';
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('vid');
    if (fromUrl) {
      sessionStorage.setItem(VID_KEY, fromUrl);
      return fromUrl;
    }
    let vid = sessionStorage.getItem(VID_KEY);
    if (!vid) {
      vid = typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      sessionStorage.setItem(VID_KEY, vid);
    }
    return vid;
  } catch {
    return '';
  }
}
