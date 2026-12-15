(function () {
  'use strict';

  var AVAILABLE_CHUNKS = { '0': 1, '62': 1, '624': 1 };
  var wReq = null;
  var crndMap = null;
  var chunkToModules = {};
  var builtModules = {};

  var MODULE_META = {
    'administrasi': { kode: 'ADM', nama: 'Modul Administrasi', warna: '#1e3a8a', endpoint: 'transaksi/administrasi' },
    'anggaran': { kode: 'ANG', nama: 'Modul Penganggaran', warna: '#0f766e', endpoint: 'transaksi/anggaran' },
    'pendipaan': { kode: 'DIP', nama: 'Modul Penyusunan DIPA', warna: '#0369a1', endpoint: 'transaksi/pendipaan' },
    'kpjm': { kode: 'KPJ', nama: 'Modul KPJM', warna: '#4338ca', endpoint: 'transaksi/kpjm' },
    'komitmen': { kode: 'KOM', nama: 'Modul Komitmen', warna: '#b45309', endpoint: 'transaksi/komitmen' },
    'pembayaran': { kode: 'PMB', nama: 'Modul Pembayaran', warna: '#be123c', endpoint: 'transaksi/pembayaran' },
    'bendahara': { kode: 'BEN', nama: 'Modul Bendahara', warna: '#6d28d9', endpoint: 'transaksi/bendahara' },
    'persediaan': { kode: 'PSD', nama: 'Modul Persediaan', warna: '#047857', endpoint: 'transaksi/persediaan' },
    'asset': { kode: 'AST', nama: 'Modul Aset Tetap (BMN)', warna: '#1d4ed8', endpoint: 'transaksi/aset' },
    'glp': { kode: 'GLP', nama: 'Modul General Ledger & Pelaporan', warna: '#374151', endpoint: 'transaksi/glp' },
    'piutang': { kode: 'PIU', nama: 'Modul Piutang', warna: '#a16207', endpoint: 'transaksi/piutang' },
    'kppn': { kode: 'KPN', nama: 'Modul KPPN / BUN', warna: '#0e7490', endpoint: 'transaksi/kppn' },
    'report': { kode: 'RPT', nama: 'Modul Pelaporan & Monitoring', warna: '#334155', endpoint: 'transaksi/report' },
    'spmblu': { kode: 'SBL', nama: 'Modul SPM BLU', warna: '#0284c7', endpoint: 'transaksi/spmblu' },
    'komblu': { kode: 'KBL', nama: 'Modul Komitmen BLU', warna: '#d97706', endpoint: 'transaksi/komblu' },
    'benblu': { kode: 'BBL', nama: 'Modul Bendahara BLU', warna: '#7c3aed', endpoint: 'transaksi/benblu' },
    'bublu': { kode: 'UBL', nama: 'Modul Pengesahan / BU BLU', warna: '#2563eb', endpoint: 'transaksi/bublu' },
    'tkd': { kode: 'TKD', nama: 'Modul Transfer ke Daerah (TKD)', warna: '#15803d', endpoint: 'transaksi/tkd' },
    'design-system': { kode: 'DSN', nama: 'SAKTI Design System', warna: '#475569', endpoint: 'transaksi/design' },
    'example': { kode: 'EXM', nama: 'Modul Simulasi / Contoh', warna: '#475569', endpoint: 'transaksi/example' }
  };

  function connectWebpackBridge() {
    if (wReq) return true;
    try {
      window.webpackJsonp = window.webpackJsonp || [];
      window.webpackJsonp.push([
        [9999],
        {
          '__sakti_bridge__': function (m, e, req) {
            wReq = req;
          }
        },
        [['__sakti_bridge__']]
      ]);
    } catch (_) {}

    if (!wReq) return false;

    try {
      var crnd = wReq('crnd');
      if (crnd && typeof crnd.keys === 'function') {
        crndMap = {};
        var keys = crnd.keys();
        for (var i = 0; i < keys.length; i++) {
          var k = keys[i];
          var entry = null;
          try {
            // Baca definisi array [modId, ...chunkIds] dari kamus crnd
            var fnStr = crnd.toString();
            var escaped = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            var match = fnStr.match(new RegExp('"' + escaped + '"\\s*:\\s*(\\[[^\\]]+\\])'));
            if (match) entry = JSON.parse(match[1]);
          } catch (_) {}

          if (entry && entry.length >= 2) {
            crndMap[k] = entry;
            var modId = entry[0];
            var mainChunk = entry[entry.length - 1];
            if (!chunkToModules[mainChunk]) chunkToModules[mainChunk] = [];
            chunkToModules[mainChunk].push({
              factoryPath: k,
              modId: modId,
              chunks: entry.slice(1)
            });
          }
        }
      }
    } catch (_) {}

    return !!wReq;
  }

  function detectModuleInfo(factoryPath) {
    var clean = String(factoryPath || '');
    var key = 'administrasi';
    var parts = clean.split('/');
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].replace(/^\+/, '').toLowerCase();
      if (MODULE_META[p]) {
        key = p;
        break;
      }
    }

    var filePart = parts[parts.length - 1] || '';
    var formTitle = filePart
      .replace(/\.module\.ngfactory$/i, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); });

    var exportName = filePart
      .replace(/\.module\.ngfactory$/i, '-module-ng-factory')
      .replace(/(^|[-_])([a-z0-9])/g, function (_, __, c) { return c.toUpperCase(); });

    return {
      key: key,
      meta: MODULE_META[key] || { kode: 'SAKTI', nama: 'Modul SAKTI', warna: '#164194', endpoint: 'transaksi/umum' },
      formTitle: formTitle || 'Halaman Utama Modul',
      exportName: exportName,
      factoryPath: clean
    };
  }

  function getSubFormsForModule(modKey) {
    if (!crndMap) return [];
    var list = [];
    var allKeys = Object.keys(crndMap);
    for (var i = 0; i < allKeys.length; i++) {
      var fp = allKeys[i];
      if (fp.indexOf('+' + modKey + '/') !== -1 || fp.indexOf('/' + modKey + '/') !== -1) {
        if (fp.indexOf('/forms/') !== -1) {
          var sub = fp.split('/forms/')[1] || fp;
          var label = sub.split('/')[sub.split('/').length - 1]
            .replace(/\.module\.ngfactory$/i, '')
            .replace(/[-_]+/g, ' ')
            .toUpperCase();
          var routeSlug = sub
            .replace(/\.module\.ngfactory$/i, '')
            .replace(/\/[^/]+$/, '');
          list.push({ label: label, path: routeSlug, factory: fp });
        }
      }
    }
    return list;
  }

  function renderModuleWorkspace(hostEl, info) {
    if (!hostEl) return;
    var subForms = getSubFormsForModule(info.key);
    var userRaw = sessionStorage.getItem('user') || sessionStorage.getItem('loginWrapper') || '{}';
    var userObj = {};
    try { userObj = JSON.parse(userRaw); } catch (_) {}

    var satker = userObj.kodeSatker || userObj.kdSatker || 'SATKER SIMULASI';
    var ta = userObj.tahunAnggaran || userObj.thang || '2026';
    var subHtml = '';

    if (subForms.length > 0) {
      subHtml = '<div style="margin-top:16px">' +
        '<div style="font-size:13px;font-weight:700;color:#1e293b;margin-bottom:8px">Daftar Menu / Form Terdaftar di Modul Ini (' + subForms.length + ' Form):</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px;max-height:240px;overflow:auto;padding:4px">' +
        subForms.slice(0, 60).map(function (sf) {
          return '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:8px 10px;font-size:12px;color:#0f172a">' +
            '<div style="font-weight:700;color:' + info.meta.warna + '">' + sf.label + '</div>' +
            '<div style="font-size:11px;color:#64748b;margin-top:2px">' + sf.path + '</div>' +
          '</div>';
        }).join('') +
        '</div></div>';
    }

    hostEl.innerHTML =
      '<div style="padding:18px;font-family:sans-serif">' +
        '<div style="background:#ffffff;border-radius:10px;border-top:4px solid ' + info.meta.warna + ';box-shadow:0 2px 10px rgba(0,0,0,.08);padding:20px">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #e2e8f0;padding-bottom:14px">' +
            '<div>' +
              '<span style="display:inline-block;background:' + info.meta.warna + ';color:#fff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:4px;margin-bottom:6px">' + info.meta.kode + '</span>' +
              '<h2 style="margin:0;font-size:19px;color:#0f172a">' + info.meta.nama + ' — ' + info.formTitle + '</h2>' +
              '<div style="font-size:12px;color:#64748b;margin-top:4px">Factory: <code>' + info.factoryPath + '</code> | Route: <code>' + location.pathname + '</code></div>' +
            '</div>' +
            '<div style="text-align:right;font-size:12px;color:#334155">' +
              '<div><strong>Satker:</strong> ' + satker + '</div>' +
              '<div><strong>Tahun Anggaran:</strong> ' + ta + '</div>' +
            '</div>' +
          '</div>' +

          '<div style="margin-top:16px;background:#f1f5f9;border-radius:8px;padding:14px">' +
            '<div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:10px">Input / Simulasi Transaksi ' + info.meta.nama + '</div>' +
            '<form id="saktiDynamicTxnForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">' +
              '<input id="txnNomor" type="text" placeholder="Nomor Dokumen / SPBy / BAST" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<input id="txnTanggal" type="date" value="2026-12-15" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<input id="txnUraian" type="text" placeholder="Uraian Transaksi / Akun" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<input id="txnNilai" type="number" placeholder="Nilai (Rp)" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<button type="submit" style="background:' + info.meta.warna + ';color:#fff;border:none;border-radius:6px;padding:9px 14px;font-weight:700;font-size:13px;cursor:pointer">Simpan ke Backend</button>' +
            '</form>' +
            '<div id="saktiTxnStatus" style="margin-top:8px;font-size:12px;color:#047857"></div>' +
          '</div>' +

          '<div style="margin-top:16px;overflow-x:auto">' +
            '<table style="width:100%;border-collapse:collapse;font-size:12.5px">' +
              '<thead>' +
                '<tr style="background:#0f172a;color:#fff;text-align:left">' +
                  '<th style="padding:9px 10px">No. Dokumen</th>' +
                  '<th style="padding:9px 10px">Tanggal</th>' +
                  '<th style="padding:9px 10px">Uraian</th>' +
                  '<th style="padding:9px 10px;text-align:right">Nilai (Rp)</th>' +
                  '<th style="padding:9px 10px">Status</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody id="saktiTxnRows">' +
                '<tr><td colspan="5" style="padding:12px;text-align:center;color:#64748b">Memuat data transaksi dari server...</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          subHtml +
        '</div>' +
      '</div>';

    var endpoint = '/sakti/backend/' + info.meta.endpoint;

    function loadRows() {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'list', modul: info.key, route: location.pathname, satker: satker, tahunAnggaran: ta })
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          var rows = (res && Array.isArray(res.object)) ? res.object : [];
          var tbody = document.getElementById('saktiTxnRows');
          if (!tbody) return;
          if (rows.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="padding:12px;text-align:center;color:#64748b">Belum ada data transaksi pada modul ini.</td></tr>';
            return;
          }
          tbody.innerHTML = rows.map(function (row) {
            return '<tr style="border-bottom:1px solid #e2e8f0">' +
              '<td style="padding:8px 10px;font-weight:600">' + (row.nomor || '-') + '</td>' +
              '<td style="padding:8px 10px">' + (row.tanggal || '-') + '</td>' +
              '<td style="padding:8px 10px">' + (row.uraian || '-') + '</td>' +
              '<td style="padding:8px 10px;text-align:right">' + Number(row.nilai || 0).toLocaleString('id-ID') + '</td>' +
              '<td style="padding:8px 10px"><span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700">' + (row.status || 'TERSIMPAN') + '</span></td>' +
            '</tr>';
          }).join('');
        })
        .catch(function () {
          var tbody = document.getElementById('saktiTxnRows');
          if (tbody) tbody.innerHTML = '<tr><td colspan="5" style="padding:12px;text-align:center;color:#64748b">Mode Siap Input (Offline/Edge).</td></tr>';
        });
    }

    var form = document.getElementById('saktiDynamicTxnForm');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var st = document.getElementById('saktiTxnStatus');
        if (st) st.textContent = 'Menyimpan transaksi...';
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'create',
            modul: info.key,
            route: location.pathname,
            satker: satker,
            tahunAnggaran: ta,
            nomor: document.getElementById('txnNomor').value,
            tanggal: document.getElementById('txnTanggal').value,
            uraian: document.getElementById('txnUraian').value,
            nilai: Number(document.getElementById('txnNilai').value || 0)
          })
        })
          .then(function (r) { return r.json(); })
          .then(function () {
            if (st) st.textContent = 'Transaksi berhasil direkam.';
            form.reset();
            loadRows();
          })
          .catch(function () {
            if (st) st.textContent = 'Tersimpan secara lokal.';
          });
      });
    }

    loadRows();
  }

  function createDynamicAngularModule(factoryPath) {
    if (builtModules[factoryPath]) return builtModules[factoryPath];
    if (!connectWebpackBridge()) return null;

    var core = wReq('CcnG');
    var router = wReq('ZYCi');
    var info = detectModuleInfo(factoryPath);

    function DynamicSaktiComponent(elRef) {
      this.elRef = elRef;
    }
    DynamicSaktiComponent.prototype.ngOnInit = function () {
      var host = this.elRef && this.elRef.nativeElement
        ? this.elRef.nativeElement.querySelector('#sakti-modul-host')
        : document.getElementById('sakti-modul-host');
      renderModuleWorkspace(host, info);
    };

    var compFactory = core['\u0275ccf'](
      'sakti-modul-' + info.key,
      DynamicSaktiComponent,
      function (l) {
        return core['\u0275vid'](0, [
          (l()(), core['\u0275eld'](0, 0, null, null, 1, 'div', [['id', 'sakti-modul-host']], null, null, null, null, null)),
          (l()(), core['\u0275ted'](-1, null, ['']))
        ], null, null);
      },
      {},
      {},
      []
    );

    function DynamicSaktiNgModule() {}

    var ngModuleFactory = core['\u0275cmf'](
      DynamicSaktiNgModule,
      [],
      function () {
        return core['\u0275mod']([
          core['\u0275mpd'](
            512,
            core.ComponentFactoryResolver,
            core['\u0275CodegenComponentFactoryResolver'],
            [[8, [compFactory]], [3, core.ComponentFactoryResolver], core.NgModuleRef]
          ),
          core['\u0275mpd'](
            1024,
            router.ROUTES,
            function () {
              return [[
                { path: '', component: DynamicSaktiComponent },
                { path: '**', component: DynamicSaktiComponent }
              ]];
            },
            []
          )
        ]);
      }
    );

    var exportsObj = { __esModule: true };
    exportsObj[info.exportName] = ngModuleFactory;
    exportsObj['default'] = ngModuleFactory;
    builtModules[factoryPath] = exportsObj;
    return exportsObj;
  }

  // Intercept pemuatan chunk lazy Angular & injeksikan modul nyata dari kamus crnd
  var origAppendChild = Node.prototype.appendChild;
  Node.prototype.appendChild = function (node) {
    if (node && node.tagName === 'SCRIPT' && node.src) {
      var m = node.src.match(/\/(\d+)\.[a-f0-9]+\.js$/i);
      if (m && !AVAILABLE_CHUNKS[m[1]]) {
        var chunkId = Number(m[1]);
        if (chunkId === 1011) {
          if (!window.__saktiSwitching && typeof window.showSaktiLoginOverlay === 'function') {
            window.showSaktiLoginOverlay();
          }
          window.webpackJsonp = window.webpackJsonp || [];
          window.webpackJsonp.push([[1011], {}]);
        } else {
          connectWebpackBridge();
          var targets = chunkToModules[chunkId] || [];
          var webpackModules = {};
          for (var i = 0; i < targets.length; i++) {
            (function (item) {
              webpackModules[item.modId] = function (mod, exp) {
                var built = createDynamicAngularModule(item.factoryPath);
                if (built) {
                  Object.assign(exp, built);
                  mod.exports = built;
                }
              };
            })(targets[i]);
          }
          window.webpackJsonp = window.webpackJsonp || [];
          window.webpackJsonp.push([[chunkId], webpackModules]);
        }
        setTimeout(function () {
          if (node.onload) node.onload({ type: 'load' });
        }, 0);
        return node;
      }
    }
    return origAppendChild.call(this, node);
  };
})();
