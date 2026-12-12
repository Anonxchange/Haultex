(function () {
  var STORAGE_KEY = 'haultrex.operations.store.v1';

  var SEED_SHIPMENTS = [
    {
      id: 'shp-htx-482910',
      tracking: 'HTX-482910',
      created: '2026-11-28',
      status: 'In transit',
      mode: 'Sea',
      carrier: 'Haultrex Intermodal · Maersk Corridor',
      sender: 'Vandenberg Precision B.V.',
      senderEmail: 'logistics@vandenberg-bv.nl',
      senderPhone: '+31 10 555 0183',
      originStreet: 'Maasvlakte Plaza 12',
      originCity: 'Rotterdam',
      originRegion: 'ZH',
      originPostal: '3199 DB',
      originCountry: 'NL',
      recipient: 'Midwest Industrial Assembly',
      recipientEmail: 'receiving@midwestassembly.com',
      recipientPhone: '+1 (312) 555-0194',
      destinationStreet: '4400 W 45th St',
      destinationCity: 'Chicago',
      destinationRegion: 'IL',
      destinationPostal: '60632',
      destinationCountry: 'US',
      cargo: 'CNC Spindle Assemblies (PO-77412)',
      packages: '12',
      weight: '1,840 kg',
      dimensions: '120 × 100 × 115 cm / pallet',
      pickup: '2026-11-28',
      estimated: '2026-12-15',
      customFee: '320.00',
      total: '2840.00',
      paid: '2840.00',
      paymentMethod: 'Wire Transfer',
      paymentReference: 'PO-77412',
      paymentStatus: 'Paid',
      notes: 'Container cleared Port of New York and transferred to Chicago intermodal rail.'
    },
    {
      id: 'shp-htx-771204',
      tracking: 'HTX-771204',
      created: '2026-12-06',
      status: 'Delivered',
      mode: 'Road',
      carrier: 'Haultrex Dedicated FTL Fleet',
      sender: 'Lone Star Fabrication Supply',
      senderEmail: 'dispatch@lonestarfab.com',
      senderPhone: '+1 (214) 555-0162',
      originStreet: '1850 Stemmons Fwy',
      originCity: 'Dallas',
      originRegion: 'TX',
      originPostal: '75207',
      originCountry: 'US',
      recipient: 'Front Range Construction Co.',
      recipientEmail: 'j.ellis@frontrangeco.com',
      recipientPhone: '+1 (303) 555-0119',
      destinationStreet: '7200 Brighton Blvd',
      destinationCity: 'Denver',
      destinationRegion: 'CO',
      destinationPostal: '80022',
      destinationCountry: 'US',
      cargo: 'Structural Steel Brackets (INV-30918)',
      packages: '1',
      weight: '6,200 kg',
      dimensions: '53 ft dry van trailer load',
      pickup: '2026-12-06',
      estimated: '2026-12-08',
      customFee: '0.00',
      total: '1950.00',
      paid: '1950.00',
      paymentMethod: 'Corporate ACH',
      paymentReference: 'INV-30918',
      paymentStatus: 'Paid',
      notes: 'Signed for by J. Ellis at receiving dock.'
    },
    {
      id: 'shp-htx-309458',
      tracking: 'HTX-309458',
      created: '2026-12-09',
      status: 'Held by Customs',
      mode: 'Sea',
      carrier: 'Haultrex Ocean LCL · Pacific Link',
      sender: 'Straits Microelectronics Pte',
      senderEmail: 'export@straitsmicro.sg',
      senderPhone: '+65 6555 0144',
      originStreet: '10 Changi South Lane',
      originCity: 'Singapore',
      originRegion: 'SG',
      originPostal: '486162',
      originCountry: 'SG',
      recipient: 'Nordhafen Robotics GmbH',
      recipientEmail: 'imports@nordhafen-robotics.de',
      recipientPhone: '+49 40 5550 182',
      destinationStreet: 'Am Sandtorkai 48',
      destinationCity: 'Hamburg',
      destinationRegion: 'HH',
      destinationPostal: '20457',
      destinationCountry: 'DE',
      cargo: 'Industrial Sensor Modules (SO-55120)',
      packages: '6',
      weight: '920 kg',
      dimensions: '80 × 60 × 70 cm / carton',
      pickup: '2026-12-09',
      estimated: '2026-12-18',
      customFee: '185.00',
      total: '1640.00',
      paid: '900.00',
      paymentMethod: 'Commercial Card',
      paymentReference: 'SO-55120',
      paymentStatus: 'Partial',
      notes: 'Routine customs inspection in Singapore. Broker submitted HS classification addendum.'
    }
  ];

  var SEED_UPDATES = [
    {
      id: 'upd-482910-5',
      shipmentId: 'shp-htx-482910',
      status: 'In transit',
      location: 'Port of New York, NY, US',
      description: 'Departed Port of New York via intermodal rail transfer to Chicago.',
      timestamp: '2026-12-12T08:42:00.000Z'
    },
    {
      id: 'upd-482910-4',
      shipmentId: 'shp-htx-482910',
      status: 'In transit',
      location: 'Newark Customs Clearance Hub, US',
      description: 'Cleared US Customs and released for inland rail haul.',
      timestamp: '2026-12-10T16:20:00.000Z'
    },
    {
      id: 'upd-482910-3',
      shipmentId: 'shp-htx-482910',
      status: 'Stopover',
      location: 'Port of New York, US',
      description: 'Vessel discharged at terminal berth 4.',
      timestamp: '2026-12-09T05:15:00.000Z'
    },
    {
      id: 'upd-482910-2',
      shipmentId: 'shp-htx-482910',
      status: 'In transit',
      location: 'Rotterdam Europort, NL',
      description: 'Loaded on ocean vessel and departed Rotterdam.',
      timestamp: '2026-11-30T21:00:00.000Z'
    },
    {
      id: 'upd-482910-1',
      shipmentId: 'shp-htx-482910',
      status: 'Picked up',
      location: 'Rotterdam, NL',
      description: 'Collected from shipper facility.',
      timestamp: '2026-11-28T10:05:00.000Z'
    },
    {
      id: 'upd-771204-5',
      shipmentId: 'shp-htx-771204',
      status: 'Delivered',
      location: 'Denver, CO, US',
      description: 'Delivered and signed for by J. Ellis at the receiving dock.',
      timestamp: '2026-12-08T14:12:00.000Z'
    },
    {
      id: 'upd-771204-4',
      shipmentId: 'shp-htx-771204',
      status: 'Out for delivery',
      location: 'Denver Metro Terminal, CO, US',
      description: 'Local FTL driver assigned for dock appointment.',
      timestamp: '2026-12-08T07:30:00.000Z'
    },
    {
      id: 'upd-771204-3',
      shipmentId: 'shp-htx-771204',
      status: 'In transit',
      location: 'Denver Terminal, CO, US',
      description: 'Line haul arrived and checked into regional hub.',
      timestamp: '2026-12-07T22:48:00.000Z'
    },
    {
      id: 'upd-771204-2',
      shipmentId: 'shp-htx-771204',
      status: 'In transit',
      location: 'Dallas, TX, US',
      description: 'Departed Dallas dispatch yard.',
      timestamp: '2026-12-06T18:10:00.000Z'
    },
    {
      id: 'upd-771204-1',
      shipmentId: 'shp-htx-771204',
      status: 'Picked up',
      location: 'Dallas, TX, US',
      description: 'Collected from shipper loading bay.',
      timestamp: '2026-12-06T09:20:00.000Z'
    },
    {
      id: 'upd-309458-3',
      shipmentId: 'shp-htx-309458',
      status: 'Held by Customs',
      location: 'Singapore Export Terminal, SG',
      description: 'Routine documentation review requested; customs broker coordinating release.',
      timestamp: '2026-12-11T17:05:00.000Z'
    },
    {
      id: 'upd-309458-2',
      shipmentId: 'shp-htx-309458',
      status: 'Stopover',
      location: 'Port of Singapore, SG',
      description: 'Arrived at origin port awaiting export clearance.',
      timestamp: '2026-12-10T11:40:00.000Z'
    },
    {
      id: 'upd-309458-1',
      shipmentId: 'shp-htx-309458',
      status: 'Picked up',
      location: 'Changi South, Singapore',
      description: 'Collected from shipper warehouse.',
      timestamp: '2026-12-09T08:15:00.000Z'
    }
  ];

  var SEED_DRAFTS = [
    {
      id: 'drf-htx-309458',
      shipmentId: 'shp-htx-309458',
      tracking: 'HTX-309458',
      recipient: 'imports@nordhafen-robotics.de',
      subject: 'Shipment update · HTX-309458',
      body: 'Hello Nordhafen Robotics GmbH,\n\nHere is a quick update about your shipment HTX-309458.\n\nCurrent status: Held by Customs\nEstimated delivery: Dec 18, 2026\n\nOur Singapore customs desk has submitted the supplemental HS code documentation and expects port clearance within 24 hours.\n\nHaultrex Logistics Dispatch',
      updated: '2026-12-11T17:30:00.000Z'
    }
  ];

  var STEPS = ['Order created', 'Picked up', 'In transit', 'Out for delivery', 'Delivered'];
  var CODE128 = '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ');

  function $(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function normalizeCode(raw) {
    var n = String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
    if (/^HTX\d{6}$/.test(n)) n = n.slice(0, 3) + '-' + n.slice(3);
    return n;
  }

  function readStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var initial = {
          shipments: SEED_SHIPMENTS.slice(),
          trackingUpdates: SEED_UPDATES.slice(),
          drafts: SEED_DRAFTS.slice()
        };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        return initial;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.shipments)) {
        var reset = {
          shipments: SEED_SHIPMENTS.slice(),
          trackingUpdates: SEED_UPDATES.slice(),
          drafts: SEED_DRAFTS.slice()
        };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reset));
        return reset;
      }
      return {
        shipments: parsed.shipments,
        trackingUpdates: Array.isArray(parsed.trackingUpdates) ? parsed.trackingUpdates : [],
        drafts: Array.isArray(parsed.drafts) ? parsed.drafts : []
      };
    } catch (_err) {
      return {
        shipments: SEED_SHIPMENTS.slice(),
        trackingUpdates: SEED_UPDATES.slice(),
        drafts: SEED_DRAFTS.slice()
      };
    }
  }

  function getStage(status) {
    switch (status) {
      case 'Booked': return { step: 0, pct: 16, tone: '' };
      case 'Picked up': return { step: 1, pct: 36, tone: '' };
      case 'In transit': return { step: 2, pct: 58, tone: '' };
      case 'Stopover': return { step: 2, pct: 64, tone: '' };
      case 'Held by Customs': return { step: 2, pct: 48, tone: 'warn' };
      case 'Delayed': return { step: 2, pct: 44, tone: 'warn' };
      case 'Exception':
      case 'Failed delivery': return { step: 3, pct: 74, tone: 'warn' };
      case 'Out for delivery': return { step: 3, pct: 84, tone: '' };
      case 'Delivered': return { step: 4, pct: 100, tone: 'ok' };
      default: return { step: 0, pct: 16, tone: '' };
    }
  }

  function formatDay(value) {
    if (!value) return 'Pending schedule';
    var d = new Date(String(value).slice(0, 10) + 'T12:00:00');
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function formatStamp(value) {
    if (!value) return 'Recently updated';
    var d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function formatPlace(city, region, country) {
    return [city, region, country].filter(Boolean).join(', ') || 'Pending';
  }

  function formatMoney(v) {
    var n = Number(v);
    return isFinite(n) ? '$' + n.toFixed(2) : '--';
  }

  function barcodeSvg(text) {
    var safeText = text || 'HTX-000000';
    var values = [104];
    for (var i = 0; i < safeText.length; i++) {
      var code = safeText.charCodeAt(i);
      values.push(code >= 32 && code <= 126 ? code - 32 : 31);
    }
    var checksum = values[0];
    for (var j = 1; j < values.length; j++) checksum += values[j] * j;
    values.push(checksum % 103, 106);

    var quiet = 10;
    var x = quiet;
    var height = 50;
    var bars = '';
    for (var k = 0; k < values.length; k++) {
      var widths = (CODE128[values[k]] || '').split('');
      for (var w = 0; w < widths.length; w++) {
        var width = Number(widths[w]);
        if (w % 2 === 0) {
          bars += '<rect x="' + x + '" y="0" width="' + width + '" height="' + height + '"/>';
        }
        x += width;
      }
    }
    var totalModules = x + quiet;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + totalModules + ' 66" width="' + (totalModules * 1.2).toFixed(1) + '" height="66" shape-rendering="crispEdges" style="max-width:100%;height:auto"><g fill="#191919">' + bars + '</g><text x="' + (totalModules / 2) + '" y="62" text-anchor="middle" font-family="monospace" font-size="10" fill="#191919">' + esc(safeText) + '</text></svg>';
  }

  function printShipmentInvoice(shipment, updates) {
    var fee = Number(shipment.customFee) || 0;
    var total = Number(shipment.total) || 0;
    var cost = Math.max(0, total - fee);
    var paid = Number(shipment.paid) || 0;
    var bal = Math.max(0, total - paid);
    var fromFull = [shipment.originStreet, shipment.originCity, shipment.originRegion, shipment.originPostal, shipment.originCountry].filter(Boolean).join(', ');
    var toFull = [shipment.destinationStreet, shipment.destinationCity, shipment.destinationRegion, shipment.destinationPostal, shipment.destinationCountry].filter(Boolean).join(', ');
    var now = new Date();
    var shortDate = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    var bookingMode = shipment.paymentStatus === 'Paid' ? 'Prepaid' : 'To Pay';

    var rowsHtml = updates.length
      ? '<div class="tablewrap"><table><thead><tr><th>Status</th><th>Location</th><th>Checkpoint Detail</th><th>Timestamp</th></tr></thead><tbody>' +
        updates.map(function (u) {
          return '<tr><td><strong>' + esc(u.status) + '</strong></td><td>' + esc(u.location) + '</td><td>' + esc(u.description) + '</td><td>' + esc(formatStamp(u.timestamp)) + '</td></tr>';
        }).join('') +
        '</tbody></table></div>'
      : '';

    var html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Invoice - ' + esc(shipment.tracking) + '</title>' +
      '<style>*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}@page{size:A4;margin:10mm}body{font-family:Arial,sans-serif;font-size:12px;line-height:1.45;color:#191919;background:#fff}.page{border:2px solid #e5e7eb;overflow:hidden}.page+.page{margin-top:24px;border-top:4px solid #191919}@media print{.page.first{break-after:page}.page+.page{margin-top:0}}.bar{display:flex;justify-content:space-between;padding:10px 20px;border-bottom:1px solid #e5e7eb}.tracking{padding:12px 20px;border-bottom:1px solid #e5e7eb;font-size:19px;font-weight:700;font-family:monospace}.company{padding:12px 20px;text-align:center;border-bottom:1px solid #e5e7eb;background:#f9f9f9}.cols3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:16px 20px;border-bottom:1px solid #e5e7eb}.cols3 h3{font-size:11px;text-transform:uppercase;border-bottom:1px solid #d1d5db;padding-bottom:4px;margin-bottom:8px}.small{font-size:11px;color:#4b5563;margin-bottom:3px}.tablewrap{padding:14px 20px;border-bottom:1px solid #e5e7eb}table{width:100%;border-collapse:collapse;border:1px solid #d1d5db;font-size:12px}thead{background:#f3f4f6}th,td{text-align:left;padding:8px;border:1px solid #d1d5db;vertical-align:top}.foot3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:16px 20px;border-bottom:1px solid #e5e7eb}.breakdown{padding:20px}.breakdown-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:12px}</style></head><body>' +
      '<div class="page first"><div class="bar"><span>' + esc(shortDate) + '</span><strong>Haultrex Logistics | Waybill &amp; Invoice</strong></div>' +
      '<div class="tracking">Tracking Number: ' + esc(shipment.tracking) + '</div>' +
      '<div class="company"><h2>Haultrex Logistics</h2><p>427 Harborview Ave, Seattle, WA 98101, USA &middot; support@haultrex.com</p></div>' +
      '<div class="cols3"><div><h3>FROM (SENDER)</h3><p><strong>' + esc(shipment.sender) + '</strong></p><p class="small">' + esc(fromFull) + '</p><p class="small">' + esc(shipment.senderPhone) + '</p></div>' +
      '<div><h3>TO (CONSIGNEE)</h3><p><strong>' + esc(shipment.recipient) + '</strong></p><p class="small">' + esc(toFull) + '</p><p class="small">' + esc(shipment.recipientPhone) + '</p><p class="small">' + esc(shipment.recipientEmail) + '</p></div>' +
      '<div style="text-align:right">' + barcodeSvg(shipment.tracking) + '<p class="small"><strong>Booking:</strong> ' + esc(bookingMode) + '</p><p class="small"><strong>Status:</strong> ' + esc(shipment.paymentStatus) + '</p></div></div>' +
      '<div class="tablewrap"><table><thead><tr><th>Qty</th><th>Cargo</th><th>Status</th><th>Route &amp; Details</th></tr></thead><tbody><tr><td>' + esc(shipment.packages) + '</td><td>' + esc(shipment.cargo || shipment.mode) + '</td><td><strong style="color:#EF3B24">' + esc(shipment.status) + '</strong></td><td>' + esc(shipment.mode) + ' &middot; ' + esc(shipment.carrier) + ' &middot; ' + esc(shipment.weight || '--') + '</td></tr></tbody></table></div>' +
      '<div class="tablewrap"><table><thead><tr><th>Shipping Charge</th><th>Clearance Fee</th><th>Total</th><th>Paid</th><th>Balance Due</th></tr></thead><tbody><tr><td>' + esc(formatMoney(cost)) + '</td><td>' + esc(formatMoney(fee)) + '</td><td><strong>' + esc(formatMoney(total)) + '</strong></td><td>' + esc(formatMoney(paid)) + '</td><td><strong style="color:#EF3B24">' + esc(formatMoney(bal)) + '</strong></td></tr></tbody></table></div>' +
      '<div class="foot3"><div><h3>Payment</h3><p class="small">Method: ' + esc(shipment.paymentMethod || 'Commercial') + '</p><p class="small">Ref: ' + esc(shipment.paymentReference || shipment.tracking) + '</p></div><div><h3>Verified Stamp</h3><p class="small">Haultrex Operations Desk &middot; ' + esc(shortDate) + '</p></div><div><h3>Clearance</h3><p class="small">Official Waybill Copy</p></div></div></div>' +
      '<div class="page"><div class="bar"><span>' + esc(shortDate) + '</span><strong>Haultrex Logistics | Checkpoint Log (2 of 2)</strong></div>' +
      '<div class="breakdown"><h2>COST &amp; CHECKPOINT BREAKDOWN</h2><div class="breakdown-grid"><div><small>SHIPPING</small><div><strong>' + esc(formatMoney(cost)) + '</strong></div></div><div><small>CLEARANCE</small><div><strong>' + esc(formatMoney(fee)) + '</strong></div></div><div><small>PAID</small><div><strong>' + esc(formatMoney(paid)) + '</strong></div></div><div><small>BALANCE DUE</small><div><strong style="color:#EF3B24">' + esc(formatMoney(bal)) + '</strong></div></div></div></div>' +
      rowsHtml + '</div></body></html>';

    var frame = document.createElement('iframe');
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
    document.body.appendChild(frame);
    var doc = frame.contentDocument;
    var win = frame.contentWindow;
    if (!doc || !win) { frame.remove(); return; }
    doc.open();
    doc.write(html);
    doc.close();
    win.addEventListener('afterprint', function () {
      setTimeout(function () { if (frame.parentNode) frame.remove(); }, 400);
    }, { once: true });
    setTimeout(function () {
      win.focus();
      win.print();
    }, 180);
  }

  var currentActiveCode = '';
  var currentMatchedShipment = null;
  var currentMatchedUpdates = [];

  function ensureCardActions() {
    var darkCard = document.querySelector('.trk-card.trk-dark');
    if (!darkCard) return;
    if (!document.getElementById('trkPrintBtn')) {
      var printBtn = document.createElement('button');
      printBtn.type = 'button';
      printBtn.id = 'trkPrintBtn';
      printBtn.className = 'trk-help';
      printBtn.style.cssText = 'background:none;border:0;padding:0;cursor:pointer;display:inline-flex;align-items:center;gap:6px;margin-right:18px;font:inherit;';
      printBtn.innerHTML = 'Print waybill &amp; invoice <span aria-hidden="true">&#8599;</span>';
      printBtn.addEventListener('click', function () {
        if (currentMatchedShipment) {
          printShipmentInvoice(currentMatchedShipment, currentMatchedUpdates);
        }
      });
      var helpLink = darkCard.querySelector('.trk-help');
      if (helpLink && helpLink.parentNode) {
        helpLink.parentNode.insertBefore(printBtn, helpLink);
      } else {
        darkCard.appendChild(printBtn);
      }
    }
  }

  function syncSampleChips() {
    var hint = document.querySelector('.trk-hint');
    if (!hint) return;
    var store = readStore();
    var codes = store.shipments.slice(0, 5).map(function (s) { return s.tracking; });
    if (!codes.length) return;
    hint.innerHTML = 'Try a sample: ' + codes.map(function (code) {
      return '<button type="button" class="trk-chip" data-n="' + esc(code) + '">' + esc(code) + '</button>';
    }).join('');
    Array.prototype.forEach.call(hint.querySelectorAll('.trk-chip'), function (b) {
      b.addEventListener('click', function () {
        var code = b.getAttribute('data-n') || '';
        if ($('trkInput')) $('trkInput').value = code;
        track(code);
        if ($('trkResult')) $('trkResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function track(raw) {
    var n = normalizeCode(raw);
    currentActiveCode = n;
    if ($('trkEmpty')) $('trkEmpty').hidden = true;
    if ($('trkError')) $('trkError').hidden = true;
    if ($('trkResult')) $('trkResult').hidden = true;
    if (!n) {
      if ($('trkEmpty')) $('trkEmpty').hidden = false;
      return;
    }

    var store = readStore();
    var shipment = store.shipments.find(function (s) {
      return normalizeCode(s.tracking) === n;
    });

    if (!shipment) {
      currentMatchedShipment = null;
      currentMatchedUpdates = [];
      if ($('trkError')) $('trkError').hidden = false;
      return;
    }

    var updates = store.trackingUpdates
      .filter(function (u) { return u.shipmentId === shipment.id; })
      .sort(function (a, b) { return String(b.timestamp || '').localeCompare(String(a.timestamp || '')); });

    currentMatchedShipment = shipment;
    currentMatchedUpdates = updates;

    var stage = getStage(shipment.status);
    var latest = updates[0];
    var fromPlace = formatPlace(shipment.originCity, shipment.originRegion, shipment.originCountry);
    var toPlace = formatPlace(shipment.destinationCity, shipment.destinationRegion, shipment.destinationCountry);

    var headline = shipment.status === 'Delivered'
      ? 'Delivered in ' + (shipment.destinationCity || 'destination')
      : latest && latest.location
        ? shipment.status + ' · ' + latest.location
        : 'Heading to ' + (shipment.destinationCity || 'destination');

    var note = (latest && latest.description) || shipment.notes || ('Active ' + shipment.mode + ' freight corridor operated by ' + (shipment.carrier || 'Haultrex Logistics') + '.');
    var etaText = shipment.status === 'Delivered'
      ? ('Delivered ' + formatDay(shipment.estimated || shipment.created))
      : formatDay(shipment.estimated);
    var updText = latest ? formatStamp(latest.timestamp) : formatDay(shipment.created);

    if ($('rNum')) $('rNum').textContent = shipment.tracking;
    if ($('rBadge')) {
      $('rBadge').textContent = shipment.status;
      $('rBadge').className = 'trk-badge ' + stage.tone;
    }
    if ($('rHead')) $('rHead').textContent = headline;
    if ($('rNote')) $('rNote').textContent = note;
    if ($('rEta')) $('rEta').textContent = etaText;
    if ($('rUpd')) $('rUpd').textContent = updText;
    if ($('rFrom')) $('rFrom').textContent = fromPlace;
    if ($('rTo')) $('rTo').textContent = toPlace;

    if ($('rSteps')) {
      $('rSteps').innerHTML = STEPS.map(function (s, i) {
        var c = i < stage.step || shipment.status === 'Delivered' ? 'done' : (i === stage.step ? 'cur' : '');
        return '<div class="trk-step ' + c + '" role="listitem"><div class="trk-dot">' + (c === 'done' ? '&#10003;' : i + 1) + '</div><div class="trk-step-name">' + esc(s) + '</div></div>';
      }).join('');
    }

    if ($('rTimeline')) {
      var timelineItems = updates.length ? updates : [{
        status: shipment.status,
        location: fromPlace,
        description: shipment.notes || 'Shipment registered in operations desk.',
        timestamp: shipment.created
      }];
      $('rTimeline').innerHTML = timelineItems.map(function (ev, i) {
        return '<li class="trk-ev' + (i === 0 ? ' first' : '') + '"><span class="trk-ev-dot"></span><div><div class="trk-ev-t">' + esc(ev.status + ' — ' + ev.location) + '</div><div class="trk-ev-m">' + esc(ev.description || ev.status) + ' &middot; ' + esc(formatStamp(ev.timestamp)) + '</div></div></li>';
      }).join('');
    }

    if ($('rDetails')) {
      var det = [
        ['From', fromPlace],
        ['To', toPlace],
        ['Service', (shipment.mode || 'Standard') + ' freight'],
        ['Carrier', shipment.carrier || 'Haultrex Logistics'],
        ['Cargo', shipment.cargo || 'Freight consignment'],
        ['Weight', shipment.weight || 'TBD'],
        ['Pieces', (shipment.packages || '1') + ' pkg'],
        ['Payment', (shipment.paymentStatus || 'Pending') + ' · ' + formatMoney(shipment.total)],
        ['Reference', shipment.paymentReference || shipment.tracking]
      ];
      $('rDetails').innerHTML = det.map(function (x) {
        return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>';
      }).join('');
    }

    ensureCardActions();
    if ($('trkResult')) $('trkResult').hidden = false;
    if ($('rFill')) $('rFill').style.width = '0';
    if ($('rDot')) $('rDot').style.left = '0';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if ($('rFill')) $('rFill').style.width = stage.pct + '%';
        if ($('rDot')) $('rDot').style.left = stage.pct + '%';
      });
    });

    try {
      var url = new URL(window.location.href);
      url.searchParams.set('code', shipment.tracking);
      url.hash = '#' + shipment.tracking;
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (_e) {}
  }

  function init() {
    readStore();
    syncSampleChips();

    var form = $('trkForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        track($('trkInput') ? $('trkInput').value : '');
      });
    }

    var params = new URLSearchParams(window.location.search);
    var queryCode = params.get('code');
    var hashCode = decodeURIComponent((window.location.hash || '').slice(1));
    var initial = queryCode || hashCode;
    if (initial) {
      if ($('trkInput')) $('trkInput').value = initial;
      track(initial);
    }

    window.addEventListener('storage', function (e) {
      if (!e.key || e.key === STORAGE_KEY) {
        syncSampleChips();
        if (currentActiveCode) track(currentActiveCode);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
