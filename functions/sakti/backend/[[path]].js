const GAS_URL = 'https://script.google.com/macros/s/AKfycby1E8gHOtiNL6VZWmN4GUiZG_rX9Eail7KeswbmgsFIIVrwb8izbxvJwJo8g8kaqVC2/exec';

function buildCorsHeaders(request) {
  const origin = request.headers.get('Origin') || 'https://tessakti2.pages.dev';
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, sakti_token_id'
  };
}

function jsonResponse(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...buildCorsHeaders(request),
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

// Endpoint yang diteruskan ke Google Apps Script (Spreadsheet)
function needsGasBackend(r) {
  return (
    r === 'login' ||
    r === 'login/authenticate' ||
    r === 'auth/login' ||
    r === 'oauth/token' ||
    r === 'login/changeuserlogin3' ||
    r === 'login/changeuserlogin2' ||
    r === 'acl-management/getuser' ||
    r.startsWith('transaksi/') ||
    r.startsWith('dashboard/')
  );
}

// Respon cepat (<15ms) di Cloudflare Edge dengan struktur objek yang diharapkan Angular SAKTI
function fastEdgeResponse(r, query, body) {
  if (r === 'login/checksatkerpilotingmicro') {
    return { status: true, message: null, object: { token: '', piloting: false } };
  }
  if (r === 'adm/master-referensi/checkserverpelatihan') {
    return { status: false, message: null, object: false };
  }
  if (r === 'adm/master-referensi/isloginnikimplemented') {
    return { status: true, message: null, object: false };
  }
  if (r === 'adm/master-referensi/checkimplementasirenja') {
    return { status: true, message: null, object: true };
  }
  if (r === 'adm/master-referensi/getserverdate') {
    return { status: true, message: null, object: new Date().toISOString() };
  }
  if (r === 'adm/tahun-anggaran/getall') {
    return { status: true, message: null, object: [{ id: '2026', tahun: '2026', aktif: true }] };
  }

  // Wajib object.status = 0 agar ip.canActivateChild (checkDeploymentInfo) tidak crash
  if (r.includes('deploymentinfo')) {
    return {
      status: true,
      message: null,
      object: { status: 0, toTimestamp: '', deploymentTema: '' }
    };
  }

  // Wajib mengembalikan objek valid untuk statusHistService & stsHistService setelah login
  if (r.includes('statushist') || r.includes('stshist') || r.includes('status-hist')) {
    return {
      status: true,
      message: null,
      belanjaDatasList: [
        { id: 'D00', deskripsi: 'DIPA Awal', revisi: 0, kode: 'D00' }
      ],
      object: { id: 'D00', deskripsi: 'DIPA Awal', revisi: 0, kode: 'D00' }
    };
  }

  if (r === 'adm/master-referensi/get') {
    const id = String((query && query.id) || (body && body.id) || '').toUpperCase();
    if (id === 'INTERVAL_NOTIFIKASI') {
      return {
        status: true,
        message: null,
        object: { id: 'INTERVAL_NOTIFIKASI', deskripsi: 'Interval Notifikasi', nilai: '30', kodeGroup: 'INTERVAL_NOTIFIKASI' }
      };
    }
    return {
      status: true,
      message: null,
      object: { id: id || 'REF', deskripsi: 'Referensi', nilai: '0', kodeGroup: id || 'REF' }
    };
  }

  if (r.includes('paginated') || r.includes('paging') || r.includes('findpage')) {
    return { status: true, message: null, object: { content: [], totalElements: 0, totalPages: 0 } };
  }

  if (
    r.includes('find') ||
    r.includes('getlist') ||
    r.includes('getall') ||
    r.includes('todolist') ||
    r.includes('referensi') ||
    r.includes('monitoring') ||
    r.startsWith('adm/') ||
    r.startsWith('anggaran/') ||
    r.startsWith('komitmen/') ||
    r.startsWith('pembayaran/') ||
    r.startsWith('bendahara/') ||
    r.startsWith('persediaan/') ||
    r.startsWith('aset/') ||
    r.startsWith('glp/') ||
    r.startsWith('piutang/') ||
    r.startsWith('report/') ||
    r.startsWith('blu/') ||
    r.startsWith('tkd/')
  ) {
    return { status: true, message: null, object: [] };
  }

  return { status: true, message: null, object: {} };
}

export async function onRequest(context) {
  const { request, params } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: buildCorsHeaders(request) });
  }

  const url = new URL(request.url);
  const segments = Array.isArray(params.path) ? params.path : (params.path ? [params.path] : []);
  const route = segments.join('/');
  const normalized = route.trim().replace(/^\/+|\/+$/g, '').replace(/\.(json|html)$/i, '').toLowerCase();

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

  if (!needsGasBackend(normalized)) {
    return jsonResponse(request, fastEdgeResponse(normalized, query, bodyData), 200);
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
        ...buildCorsHeaders(request),
        'Content-Type': outContentType,
        'Cache-Control': 'no-store'
      }
    });
  } catch (err) {
    return jsonResponse(request, { status: false, message: 'Proxy error: ' + err.message, object: null }, 502);
  }
}
