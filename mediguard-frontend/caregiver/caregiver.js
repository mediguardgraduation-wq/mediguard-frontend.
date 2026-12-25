window.CG = (function () {
  var PAGES = {
    overview: 'caregiver-overview.html',
    notifications: 'caregiver-notifications.html',
    patient: 'caregiver-connected-patient.html',
    settings: 'caregiver-settings.html',
    invitation: 'caregiver-invitation.html'
  };

  var STORE_KEY = 'cg-data';

  var DEFAULTS = {
    caregiver: {
      name: 'Zohour Mohamed Essa',
      short: 'Zohour Essa',
      first: 'Zohour',
      initials: 'ZE',
      id: 'CG-001',
      email: 'zohour.essa@example.com',
      phone: '+20 109 328 5114'
    },
    patient: {
      name: 'Mousa Hassan',
      first: 'Mousa',
      id: 'MG-001',
      access: 'Doses and reminders',
      connectedSince: '12 Nov 2026',
      updatedAt: '8:00 AM'
    },
    /* One entry per dose. status: confirmed | unconfirmed | upcoming */
    meds: [
      { id: 'morning',   name: 'Morning dose',   time: '8:00 AM', status: 'confirmed', takenAt: '8:04 AM' },
      { id: 'afternoon', name: 'Afternoon dose', time: '2:00 PM', status: 'unconfirmed' },
      { id: 'evening',   name: 'Evening dose',   time: '8:00 PM', status: 'upcoming' }
    ],
    /* Doses confirmed against doses due this week, used for the percentage */
    week: { confirmed: 23, due: 25 },
    newCount: 2,
    notificationsRead: false,
    invitation: {
      received: '2 Dec 2026',
      status: 'Waiting for your response'
    }
  };

  function onReady(fn) {
    if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function load() {
    var data = clone(DEFAULTS), saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { saved = null; }
    if (saved && typeof saved === 'object') {
      Object.keys(data).forEach(function (k) {
        if (saved[k] !== undefined && saved[k] !== null) data[k] = saved[k];
      });
    }
    return data;
  }

  function save(next) {
    CG.data = next;
    CG.view = derive(next);
    try { localStorage.setItem(STORE_KEY, JSON.stringify(next)); } catch (e) {}
    bind();
    return CG.data;
  }

  var STATUS_TEXT = {
    confirmed:   { label: 'confirmed',        chip: 'Confirmed' },
    unconfirmed: { label: 'not confirmed yet', chip: 'Unconfirmed' },
    upcoming:    { label: 'later today',      chip: 'Upcoming' }
  };

  /* Values the pages derive from the data instead of storing them */
  function derive(d) {
    var p = d.patient, c = d.caregiver;
    var meds = d.meds || [];
    var confirmed = meds.filter(function (m) { return m.status === 'confirmed'; }).length;
    var needs = meds.filter(function (m) { return m.status === 'unconfirmed'; }).length;
    var next = meds.filter(function (m) { return m.status === 'upcoming'; })[0] || null;
    var late = meds.filter(function (m) { return m.status === 'unconfirmed'; })[0] || null;
    var pct = d.week && d.week.due ? Math.round((d.week.confirmed / d.week.due) * 100) : 0;

    return {
      greeting: 'Good morning, ' + c.first,
      nextDose: next ? next.time : 'None left today',
      nextDoseLabel: next ? 'Next dose today' : 'Next dose tomorrow',
      confirmedLine: confirmed + ' of ' + meds.length + ' doses confirmed today',
      tomorrowDose: meds[0] ? meds[0].time : '',
      confirmedBy: 'Confirmed by ' + p.first,
      medsHeading: p.first + "'s medications today",
      weekHeading: p.first + "'s week at a glance",
      alertTitle: p.first + ' has an unconfirmed dose',
      lateTime: late ? late.time : '',
      lateStatus: late ? (STATUS_TEXT[late.status] || STATUS_TEXT.unconfirmed).label : '',
      lateGraceEnd: late ? 'Ended ' + addMinutes(late.time, 30) : '',
      nextStatus: next ? (STATUS_TEXT[next.status] || STATUS_TEXT.upcoming).chip : '',
      nextReminder: next ? addMinutes(next.time, 10) + ' if needed' : '',
      alertSub: (late ? 'The ' + late.time + " dose wasn't confirmed after the grace period." : ''),
      privacyTitle: 'You only see what ' + p.first + ' approves',
      privacySub: 'He can remove your access at any time.',
      privacySubName: p.first + ' can remove your access at any time.',
      dosesToday: String(meds.length),
      needsCheckIn: String(needs),
      weekPercent: pct + '%',
      connectedCount: String(p.name ? 1 : 0),
      newCount: String(d.newCount || 0),
      unreadCount: d.notificationsRead ? 0 : (d.newCount || 0),
      patientLine: p.name + ' \u00b7 ' + p.id,
      patientMeta: '1 CONNECTED PATIENT \u00b7 UPDATED ' + p.updatedAt,
      connectedSince: p.connectedSince,
      access: p.access
    };
  }

  function medView(m) {
    var s = STATUS_TEXT[m.status] || STATUS_TEXT.upcoming;
    return {
      name: m.name,
      time: m.time,
      status: s.label,
      chip: s.chip,
      timeLine: m.time + ' \u00b7 ' + s.label
    };
  }


  /* "2:00 PM" + 30 -> "2:30 PM", so a grace-period time follows the dose time */
  function addMinutes(t, mins) {
    var m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(t || '');
    if (!m) return '';
    var h = parseInt(m[1], 10) % 12;
    if (/PM/i.test(m[3])) h += 12;
    var total = h * 60 + parseInt(m[2], 10) + mins;
    var hh = Math.floor(total / 60) % 24, mm = total % 60;
    var ap = hh >= 12 ? 'PM' : 'AM', h12 = hh % 12;
    if (h12 === 0) h12 = 12;
    return h12 + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap;
  }

  function readPath(obj, path) {
    return path.split('.').reduce(function (o, k) {
      return (o === undefined || o === null) ? undefined : o[k];
    }, obj);
  }

  /* Fills every element that carries data-cg from the data (or from the
     derived view when the name is not a plain data path). */
  function bind() {
    document.querySelectorAll('[data-cg]').forEach(function (el) {
      var key = el.getAttribute('data-cg');
      var val = readPath(CG.data, key);
      if (val === undefined || val === null) val = CG.view[key];
      if (val === undefined || val === null) return;
      el.textContent = val;
    });

    document.querySelectorAll('[data-cg-med]').forEach(function (row) {
      var m = CG.data.meds[parseInt(row.getAttribute('data-cg-med'), 10)];
      if (!m) return;
      var v = medView(m);
      row.querySelectorAll('[data-cg-field]').forEach(function (el) {
        var f = el.getAttribute('data-cg-field');
        if (v[f] !== undefined) el.textContent = v[f];
      });
      row.setAttribute('data-status', m.status);
    });

    if (typeof CG.setBadge === 'function') CG.setBadge(CG.view.unreadCount || 0);
  }

  /* Change one dose's status from anywhere in the site, then persist it */
  function setMedStatus(index, status) {
    var d = clone(CG.data);
    if (!d.meds[index]) return CG.data;
    d.meds[index].status = status;
    return save(d);
  }

  /* Toast: CG.toast('Message') works on every page */
  function toast(message) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'toast mg-toast align-items-center';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<div class="toast-body">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7fe0b0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' +
      '<span></span></div>';
    el.querySelector('span').textContent = message;
    wrap.appendChild(el);
    el.addEventListener('hidden.bs.toast', function () { el.remove(); });
    new bootstrap.Toast(el, { delay: 2800 }).show();
  }

  /* Sidebar active state: matches the link to the current file name, or to body[data-page] */
  function markActive() {
    var file = (location.pathname.split('/').pop() || '').toLowerCase();
    var page = document.body.getAttribute('data-page');
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var href = (a.getAttribute('href') || '').toLowerCase();
      var on = (page && href.replace('.html', '') === page) || (!page && href === file);
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* Sign out buttons (sidebar and avatar menu) */
  function wireSignOut() {
    document.querySelectorAll('[data-signout]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); toast('You have been signed out.'); });
    });
  }

  /* Opening the notifications page marks them read for every page */
  function markNotificationsRead() {
    if (CG.data.notificationsRead) return CG.data;
    var d = clone(CG.data);
    d.notificationsRead = true;
    return save(d);
  }

  /* Shared bell badge: CG.setBadge(0) hides both the sidebar and bell badges */
  function setBadge(n) {
    document.querySelectorAll('[data-badge]').forEach(function (b) {
      b.textContent = n; b.style.display = n > 0 ? '' : 'none';
    });
  }

  var CG = {
    PAGES: PAGES,
    data: load(),
    view: null,
    onReady: onReady,
    toast: toast,
    setBadge: setBadge,
    markActive: markActive,
    markNotificationsRead: markNotificationsRead,
    bind: bind,
    save: save,
    setMedStatus: setMedStatus,
    defaults: clone(DEFAULTS)
  };
  CG.view = derive(CG.data);

  onReady(function () { markActive(); wireSignOut(); bind(); });

  return CG;
})();
