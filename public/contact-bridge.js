(function () {
  var STORAGE_KEY = 'haultrex.operations.store.v1';

  function makeId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'id-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
  }

  function readStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && Array.isArray(parsed.shipments)) {
        return {
          shipments: parsed.shipments,
          trackingUpdates: Array.isArray(parsed.trackingUpdates) ? parsed.trackingUpdates : [],
          drafts: Array.isArray(parsed.drafts) ? parsed.drafts : []
        };
      }
    } catch (_err) {}
    return { shipments: [], trackingUpdates: [], drafts: [] };
  }

  function generateCode(existing) {
    var used = {};
    existing.forEach(function (s) {
      if (s && s.tracking) used[String(s.tracking).toUpperCase()] = true;
    });
    for (var i = 0; i < 40; i++) {
      var code = 'HTX-' + Math.floor(100000 + Math.random() * 900000);
      if (!used[code]) return code;
    }
    return 'HTX-' + String(Date.now()).slice(-6);
  }

  function init() {
    var form = document.getElementById('wf-form-Contact-Form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        var name = (document.getElementById('name') && document.getElementById('name').value || '').trim();
        var company = (document.getElementById('Company') && document.getElementById('Company').value || '').trim();
        var email = (document.getElementById('email') && document.getElementById('email').value || '').trim();
        var phone = (document.getElementById('Phone') && document.getElementById('Phone').value || '').trim();
        var service = (document.getElementById('Select-Field') && document.getElementById('Select-Field').value || '').trim() || 'Freight quote';
        var notes = (document.getElementById('Text-Field') && document.getElementById('Text-Field').value || '').trim();

        var store = readStore();
        var tracking = generateCode(store.shipments);
        var id = makeId();
        var nowIso = new Date().toISOString();
        var lower = service.toLowerCase();
        var mode = lower.indexOf('air') !== -1 ? 'Air' : lower.indexOf('ocean') !== -1 ? 'Sea' : lower.indexOf('rail') !== -1 ? 'Rail' : 'Road';

        var shipment = {
          id: id,
          tracking: tracking,
          created: nowIso.slice(0, 10),
          status: 'Booked',
          mode: mode,
          carrier: 'Haultrex Dispatch Review',
          sender: company || name || 'New Quote Request',
          senderEmail: email,
          senderPhone: phone,
          originStreet: 'Origin pending confirmation',
          originCity: 'Seattle',
          originRegion: 'WA',
          originPostal: '98101',
          originCountry: 'US',
          recipient: company || name || 'Consignee pending',
          recipientEmail: email,
          recipientPhone: phone,
          destinationStreet: 'Destination pending confirmation',
          destinationCity: 'Pending route',
          destinationRegion: '',
          destinationPostal: '',
          destinationCountry: 'US',
          cargo: service + ' quote request',
          packages: '1',
          weight: 'TBD',
          dimensions: 'TBD',
          pickup: '',
          estimated: '',
          customFee: '0.00',
          total: '0.00',
          paid: '0.00',
          paymentMethod: 'Pending quote',
          paymentReference: tracking,
          paymentStatus: 'Pending',
          notes: notes || ('Quote request logged by ' + (name || company || email) + ' (' + service + ').')
        };

        var update = {
          id: makeId(),
          shipmentId: id,
          status: 'Booked',
          location: 'Haultrex Dispatch Desk',
          description: shipment.notes,
          timestamp: nowIso
        };

        store.shipments.unshift(shipment);
        store.trackingUpdates.unshift(update);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
        } catch (_err) {}

        var wrapper = form.closest('.w-form');
        var doneEl = wrapper ? wrapper.querySelector('.w-form-done') : null;
        var failEl = wrapper ? wrapper.querySelector('.w-form-fail') : null;
        form.style.display = 'none';
        if (failEl) failEl.style.display = 'none';
        if (doneEl) {
          doneEl.style.display = 'block';
          doneEl.innerHTML = '<div>Thank you! Your request has been logged in our dispatch desk with tracking reference <strong>' + tracking + '</strong>. <a href="tracking.html?code=' + encodeURIComponent(tracking) + '" style="text-decoration:underline;color:inherit;margin-left:6px;">Track shipment &rarr;</a></div>';
        }
      }, true);
    }

    var newsletter = document.getElementById('email-form');
    if (newsletter) {
      newsletter.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var wrapper = newsletter.closest('.w-form');
        var doneEl = wrapper ? wrapper.querySelector('.w-form-done') : null;
        var failEl = wrapper ? wrapper.querySelector('.w-form-fail') : null;
        newsletter.style.display = 'none';
        if (failEl) failEl.style.display = 'none';
        if (doneEl) doneEl.style.display = 'block';
      }, true);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
