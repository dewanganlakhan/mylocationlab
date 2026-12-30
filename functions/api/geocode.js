/**
 * Cloudflare Pages Function: /api/geocode
 * Edge-cached reverse and forward geocoding proxy with grid rounding.
 * Prevents Nominatim rate limits and shields browser client IPs.
 */

const ALLOWED_LANGS = new Set(['en', 'es', 'fr', 'de', 'pt', 'hi', 'id', 'ja', 'it', 'ru']);
const MAX_QUERY_LENGTH = 200;

function getAllowedOrigin(request) {
  const origin = request.headers.get('Origin');
  if (!origin) return null;

  try {
    const parsed = new URL(origin);
    if (
      parsed.origin === 'https://mylocationlab.com' ||
      parsed.origin === 'https://www.mylocationlab.com' ||
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1'
    ) {
      return parsed.origin;
    }
  } catch {
    return null;
  }
  return null;
}

function buildHeaders(request, cacheControl = 'public, max-age=86400, s-maxage=604800') {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
    'Vary': 'Origin',
  };
  const allowedOrigin = getAllowedOrigin(request);
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
    headers['Access-Control-Allow-Methods'] = 'GET, OPTIONS';
  }
  return headers;
}

function parseCoordinate(raw, min, max) {
  if (raw === null || raw.trim() === '') return null;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < min || value > max) return null;
  return value;
}

export async function onRequest(context) {
  const { request } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: buildHeaders(request, 'no-store'),
    });
  }

  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: buildHeaders(request, 'no-store'),
    });
  }

  // Reject cross-origin requests from unauthorized sites
  const origin = request.headers.get('Origin');
  if (origin && !getAllowedOrigin(request)) {
    return new Response(JSON.stringify({ error: 'Origin not allowed' }), {
      status: 403,
      headers: buildHeaders(request, 'no-store'),
    });
  }

  const url = new URL(request.url);
  const latParam = url.searchParams.get('lat');
  const lngParam = url.searchParams.get('lng');
  const queryParam = url.searchParams.get('q');
  const langParam = (url.searchParams.get('lang') || 'en').slice(0, 2).toLowerCase();
  const acceptLang = ALLOWED_LANGS.has(langParam) ? langParam : 'en';
  const rawLimit = Number(url.searchParams.get('limit'));
  const limit = Number.isInteger(rawLimit) && rawLimit >= 1 && rawLimit <= 10 ? rawLimit : 5;

  const headers = buildHeaders(request);
  const errorHeaders = buildHeaders(request, 'no-store');

  try {
    // 1. Reverse Geocoding (lat, lng)
    if (latParam !== null || lngParam !== null) {
      const lat = parseCoordinate(latParam, -90, 90);
      const lng = parseCoordinate(lngParam, -180, 180);
      if (lat === null || lng === null) {
        return new Response(JSON.stringify({ error: 'Invalid lat or lng coordinate' }), {
          status: 400,
          headers: errorHeaders,
        });
      }

      const roundedLat = lat.toFixed(4);
      const roundedLng = lng.toFixed(4);

      const targetUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${roundedLat}&lon=${roundedLng}&addressdetails=1&zoom=18`;
      const response = await fetch(targetUrl, {
        headers: {
          'Accept-Language': acceptLang,
          'User-Agent': 'MyLocationLab/1.0 (https://mylocationlab.com; support@mylocationlab.com)',
        },
      });

      if (!response.ok) {
        return new Response(JSON.stringify({ error: 'Upstream geocoding service error' }), {
          status: response.status,
          headers: errorHeaders,
        });
      }

      const data = await response.json();
      return new Response(JSON.stringify(data), { status: 200, headers });
    }

    // 2. Forward Geocoding (search query)
    if (queryParam !== null) {
      const query = queryParam.trim();
      if (!query || query.length > MAX_QUERY_LENGTH) {
        return new Response(JSON.stringify({ error: `Query must be between 1 and ${MAX_QUERY_LENGTH} characters` }), {
          status: 400,
          headers: errorHeaders,
        });
      }

      const targetUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(query)}&addressdetails=1&limit=${limit}`;
      const response = await fetch(targetUrl, {
        headers: {
          'Accept-Language': acceptLang,
          'User-Agent': 'MyLocationLab/1.0 (https://mylocationlab.com; support@mylocationlab.com)',
        },
      });

      if (!response.ok) {
        return new Response(JSON.stringify({ error: 'Upstream geocoding service error' }), {
          status: response.status,
          headers: errorHeaders,
        });
      }

      const data = await response.json();
      return new Response(JSON.stringify(data), { status: 200, headers });
    }

    return new Response(JSON.stringify({ error: 'Missing lat/lng or q query parameter' }), {
      status: 400,
      headers: errorHeaders,
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Geocoding request failed' }), {
      status: 500,
      headers: errorHeaders,
    });
  }
}
