const GAS_URL = 'https://script.google.com/macros/s/AKfycby1E8gHOtiNL6VZWmN4GUiZG_rX9Eail7KeswbmgsFIIVrwb8izbxvJwJo8g8kaqVC2/exec';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://tessakti2.pages.dev',
  'Access-Control-Allow-Credentials': 'true',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, sakti_token_id'
};

export async function onRequest(context) {
  const { request, params } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(request.url);
  const segments = Array.isArray(params.path) ? params.path : (params.path ? [params.path] : []);
  const route = segments.join('/');

  const query = {};
  for (const [k, v] of url.searchParams.entries()) {
    query[k] = v;
  }

  let bodyData = null;
  if (!['GET', 'HEAD'].includes(request.method)) {
    const contentType = request.headers.get('Content-Type') || '';
    const rawBody = await request.text();
    if (rawBody) {
      if (contentType.includes('application/x-www-form-urlencoded')) {
        bodyData = Object.fromEntries(new URLSearchParams(rawBody).entries());
      } else {
        try {
          bodyData = JSON.parse(rawBody);
        } catch (_) {
          bodyData = rawBody;
        }
      }
    }
  }

  const payload = {
    method: request.method,
    route,
    query,
    body: bodyData,
    auth: request.headers.get('Authorization') || '',
    tokenId: request.headers.get('sakti_token_id') || ''
  };

  try {
    const gasRes = await fetch(GAS_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });

    const text = await gasRes.text();
    let outBody = text;
    let outStatus = gasRes.ok ? 200 : gasRes.status;
    let outContentType = 'application/json; charset=utf-8';

    try {
      const parsed = JSON.parse(text);
      if (parsed && parsed.__proxy === true) {
        outStatus = parsed.status || 200;
        outContentType = parsed.contentType || outContentType;
        outBody = typeof parsed.data === 'string' ? parsed.data : JSON.stringify(parsed.data);
      }
    } catch (_) {
      outContentType = 'text/plain; charset=utf-8';
    }

    return new Response(outBody, {
      status: outStatus,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': outContentType,
        'Cache-Control': 'no-store'
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ status: false, message: 'Proxy error: ' + err.message, object: null }), {
      status: 502,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' }
    });
  }
}
