(function () {
  'use strict';

  var AVAILABLE_CHUNKS = { '0': 1, '62': 1, '624': 1 };
  var wReq = null;
  var crndMap = null;
  var chunkToModules = {};
  var builtModules = {};

  var MODULE_META = {
    'administrasi': { kode: 'ADM', nama: 'Modul Administrasi', warna: '#1e3a8a' },
    'anggaran': { kode: 'ANG', nama: 'Modul Penganggaran', warna: '#0f766e' },
    'pendipaan': { kode: 'PENDIPAAN', nama: 'Modul Penyusunan DIPA', warna: '#0369a1' },
    'kpjm': { kode: 'KPJM', nama: 'Modul KPJM', warna: '#4338ca' },
    'komitmen': { kode: 'KOM', nama: 'Modul Komitmen', warna: '#b45309' },
    'pembayaran': { kode: 'SPM', nama: 'Modul Pembayaran', warna: '#be123c' },
    'bendahara': { kode: 'BEN', nama: 'Modul Bendahara', warna: '#6d28d9' },
    'persediaan': { kode: 'PER', nama: 'Modul Persediaan', warna: '#047857' },
    'asset': { kode: 'AST', nama: 'Modul Aset Tetap (BMN)', warna: '#1d4ed8' },
    'glp': { kode: 'GLP', nama: 'Modul General Ledger & Pelaporan', warna: '#374151' },
    'piutang': { kode: 'AR', nama: 'Modul Piutang', warna: '#a16207' },
    'kppn': { kode: 'KPPNBUN', nama: 'Modul KPPN / BUN', warna: '#0e7490' },
    'report': { kode: 'REPORT', nama: 'Modul Pelaporan & Monitoring', warna: '#334155' },
    'spmblu': { kode: 'SPM_BLU', nama: 'Modul SPM BLU', warna: '#0284c7' },
    'komblu': { kode: 'KOM_BLU', nama: 'Modul Komitmen BLU', warna: '#d97706' },
    'benblu': { kode: 'BEN_BLU', nama: 'Modul Bendahara BLU', warna: '#7c3aed' },
    'bublu': { kode: 'BU_BLU', nama: 'Modul Pengesahan / BU BLU', warna: '#2563eb' },
    'tkd': { kode: 'TKD', nama: 'Modul Transfer ke Daerah (TKD)', warna: '#15803d' },
    'design-system': { kode: 'DSN', nama: 'SAKTI Design System', warna: '#475569' },
    'example': { kode: 'EXM', nama: 'Modul Simulasi / Contoh', warna: '#475569' }
  };

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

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
        var fnStr = crnd.toString();
        for (var i = 0; i < keys.length; i++) {
          var k = keys[i];
          var entry = null;
          try {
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
      meta: MODULE_META[key] || { kode: 'UMUM', nama: 'Modul SAKTI', warna: '#164194' },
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

  function getSessionUser() {
    try {
      var cachedUser = sessionStorage.getItem('__saktiUserProfile');
      if (cachedUser) return JSON.parse(cachedUser);
    } catch (_) {}
    return {};
  }

  function renderModuleWorkspace(hostEl, info) {
    if (!hostEl) return;
    var subForms = getSubFormsForModule(info.key);
    var userObj = getSessionUser();
    var satker = userObj.kodeSatker || '400001';
    var namaSatker = userObj.deskripsiSatker || 'Satker Contoh Internal';
    var username = userObj.id || 'operator';
    var activeFormLabel = decodeURIComponent((location.pathname.split('/').pop() || info.formTitle)).replace(/[-_]+/g, ' ');

    var subHtml = '';
    if (subForms.length > 0) {
      subHtml = '<div style="margin-top:18px;border-top:1px solid #e2e8f0;padding-top:14px">' +
        '<div style="font-size:13px;font-weight:700;color:#1e293b;margin-bottom:8px">Daftar Sub-Menu & Form Terdaftar (' + subForms.length + ' Form):</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;max-height:220px;overflow:auto;padding:2px">' +
        subForms.slice(0, 80).map(function (sf) {
          return '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:8px 10px;font-size:12px;color:#0f172a">' +
            '<div style="font-weight:700;color:' + info.meta.warna + '">' + escHtml(sf.label) + '</div>' +
            '<div style="font-size:11px;color:#64748b;margin-top:2px">' + escHtml(sf.path) + '</div>' +
          '</div>';
        }).join('') +
        '</div></div>';
    }

    hostEl.innerHTML =
      '<div style="padding:18px;font-family:sans-serif">' +
        '<div style="background:#ffffff;border-radius:10px;border-top:4px solid ' + info.meta.warna + ';box-shadow:0 2px 10px rgba(0,0,0,.08);padding:20px">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #e2e8f0;padding-bottom:14px">' +
            '<div>' +
              '<span style="display:inline-block;background:' + info.meta.warna + ';color:#fff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:4px;margin-bottom:6px">' + escHtml(info.meta.kode) + '</span>' +
              '<h2 style="margin:0;font-size:19px;color:#0f172a">' + escHtml(info.meta.nama) + ' — ' + escHtml(activeFormLabel) + '</h2>' +
            '</div>' +
            '<div style="text-align:right;font-size:12px;color:#334155">' +
              '<div><strong>Satker:</strong> ' + escHtml(satker) + ' (' + escHtml(namaSatker) + ')</div>' +
              '<div><strong>Tahun Anggaran:</strong> 2026 | <strong>User:</strong> ' + escHtml(username) + '</div>' +
            '</div>' +
          '</div>' +

          '<div style="margin-top:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px">' +
            '<div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:10px">Rekam Transaksi Baru — ' + escHtml(info.meta.nama) + '</div>' +
            '<form id="saktiDynamicTxnForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px">' +
              '<input id="txnNomor" type="text" placeholder="Nomor Dokumen / SPBy / BAST" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<input id="txnTanggal" type="date" value="2026-12-15" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<input id="txnUraian" type="text" placeholder="Uraian Transaksi / Akun" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<input id="txnNilai" type="number" step="any" placeholder="Nilai (Rp)" required style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px">' +
              '<select id="txnStatus" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px;background:#fff">' +
                '<option value="DRAFT">DRAFT</option>' +
                '<option value="TERSIMPAN" selected>TERSIMPAN</option>' +
                '<option value="VALIDASI">VALIDASI</option>' +
                '<option value="SETUJU">SETUJU / SP2D</option>' +
              '</select>' +
              '<button id="txnSubmitBtn" type="submit" style="background:' + info.meta.warna + ';color:#fff;border:none;border-radius:6px;padding:9px 14px;font-weight:700;font-size:13px;cursor:pointer">+ Simpan ke Spreadsheet</button>' +
            '</form>' +
            '<div id="saktiTxnStatus" style="margin-top:8px;font-size:12px;font-weight:600;color:#047857"></div>' +
          '</div>' +

          '<div style="margin-top:16px;overflow-x:auto">' +
            '<table style="width:100%;border-collapse:collapse;font-size:12.5px">' +
              '<thead>' +
                '<tr style="background:#0f172a;color:#fff;text-align:left">' +
                  '<th style="padding:9px 10px">ID</th>' +
                  '<th style="padding:9px 10px">No. Dokumen</th>' +
                  '<th style="padding:9px 10px">Tanggal</th>' +
                  '<th style="padding:9px 10px">Uraian</th>' +
                  '<th style="padding:9px 10px;text-align:right">Nilai (Rp)</th>' +
                  '<th style="padding:9px 10px">Status</th>' +
                  '<th style="padding:9px 10px;text-align:center">Aksi</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody id="saktiTxnRows">' +
                '<tr><td colspan="7" style="padding:12px;text-align:center;color:#64748b">Memuat data transaksi dari Google Spreadsheet...</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          subHtml +
        '</div>' +
      '</div>';

    function loadRows() {
      fetch('/sakti/backend/transaksi/list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ modul: info.meta.kode, kodeSatker: satker })
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          var rows = (res && Array.isArray(res.object)) ? res.object : [];
          var tbody = document.getElementById('saktiTxnRows');
          if (!tbody) return;
          if (rows.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="padding:14px;text-align:center;color:#64748b">Belum ada transaksi tersimpan pada modul ' + escHtml(info.meta.kode) + '.</td></tr>';
            return;
          }
          tbody.innerHTML = rows.map(function (row) {
            var tgl = String(row.tanggal || '').slice(0, 10);
            var stColor = row.status === 'SETUJU' ? '#dcfce7;color:#166534' : (row.status === 'VALIDASI' ? '#dbeafe;color:#1e40af' : '#fef9c3;color:#854d0e');
            return '<tr style="border-bottom:1px solid #e2e8f0">' +
              '<td style="padding:8px 10px;font-size:11px;color:#64748b">' + escHtml(row.id) + '</td>' +
              '<td style="padding:8px 10px;font-weight:600">' + escHtml(row.nomorDokumen || '-') + '</td>' +
              '<td style="padding:8px 10px">' + escHtml(tgl || '-') + '</td>' +
              '<td style="padding:8px 10px">' + escHtml(row.uraian || '-') + '</td>' +
              '<td style="padding:8px 10px;text-align:right;font-variant-numeric:tabular-nums">' + Number(row.nilai || 0).toLocaleString('id-ID') + '</td>' +
              '<td style="padding:8px 10px"><span style="background:' + stColor + ';padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700">' + escHtml(row.status || 'TERSIMPAN') + '</span></td>' +
              '<td style="padding:8px 10px;text-align:center;white-space:nowrap">' +
                '<button data-approve-id="' + escHtml(row.id) + '" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:4px 8px;font-size:11px;cursor:pointer;margin-right:4px">Setujui</button>' +
                '<button data-del-id="' + escHtml(row.id) + '" style="background:#dc2626;color:#fff;border:none;border-radius:4px;padding:4px 8px;font-size:11px;cursor:pointer">Hapus</button>' +
              '</td>' +
            '</tr>';
          }).join('');

          tbody.querySelectorAll('[data-approve-id]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var id = btn.getAttribute('data-approve-id');
              btn.disabled = true;
              fetch('/sakti/backend/transaksi/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id, status: 'SETUJU' })
              }).then(function () { loadRows(); });
            });
          });

          tbody.querySelectorAll('[data-del-id]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var id = btn.getAttribute('data-del-id');
              btn.disabled = true;
              fetch('/sakti/backend/transaksi/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id })
              }).then(function () { loadRows(); });
            });
          });
        })
        .catch(function (err) {
          var tbody = document.getElementById('saktiTxnRows');
          if (tbody) tbody.innerHTML = '<tr><td colspan="7" style="padding:12px;text-align:center;color:#b91c1c">Gagal memuat data: ' + escHtml(err.message) + '</td></tr>';
        });
    }

    var form = document.getElementById('saktiDynamicTxnForm');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var btn = document.getElementById('txnSubmitBtn');
        var st = document.getElementById('saktiTxnStatus');
        if (btn) btn.disabled = true;
        if (st) st.textContent = 'Menyimpan ke Google Spreadsheet...';

        fetch('/sakti/backend/transaksi/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            modul: info.meta.kode,
            kodeSatker: satker,
            nomorDokumen: document.getElementById('txnNomor').value.trim(),
            tanggal: document.getElementById('txnTanggal').value,
            uraian: document.getElementById('txnUraian').value.trim(),
            nilai: Number(document.getElementById('txnNilai').value || 0),
            status: document.getElementById('txnStatus').value,
            createdBy: username,
            payload: { route: location.pathname, form: activeFormLabel }
          })
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (st) st.textContent = (res && res.message) || 'Data transaksi berhasil disimpan ke Spreadsheet.';
            form.reset();
            document.getElementById('txnTanggal').value = '2026-12-15';
            loadRows();
          })
          .catch(function (err) {
            if (st) st.textContent = 'Gagal menyimpan: ' + err.message;
          })
          .finally(function () {
            if (btn) btn.disabled = false;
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
