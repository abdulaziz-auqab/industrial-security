(function () {
  'use strict';

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const open = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link highlight on scroll
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function updateActiveNav() {
    const pos = window.scrollY + 120;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // DEMO 1: SSOP Gate-Pass & Vehicle Inspection Console
  const INITIAL_LOGS = [
    { time: '06:42', ref: 'GP-4079', movement: 'Material Delivery', vehicle: 'KSA-3190', ssop: '5/5', status: 'CLEARED' },
    { time: '07:15', ref: 'GP-4080', movement: 'Contractor Vehicle', vehicle: 'KSA-7724', ssop: '5/5', status: 'CLEARED' },
    { time: '08:03', ref: 'PR-1182', movement: 'Property Removal', vehicle: 'TRK-2091', ssop: '3/5', status: 'HOLD' },
    { time: '08:30', ref: 'VIS-904', movement: 'Visitor Entry', vehicle: 'BDG-4412', ssop: '5/5', status: 'CLEARED' }
  ];

  let gateLogs = INITIAL_LOGS.map((row) => ({ ...row }));
  let currentFilter = 'all';

  const ssopForm = document.getElementById('ssopForm');
  const liveDecision = document.getElementById('liveDecision');
  const registerBody = document.getElementById('registerBody');
  const filterButtons = Array.from(document.querySelectorAll('.filter-pills .pill'));
  const resetBtn = document.getElementById('resetGateLog');

  function getCheckedCount() {
    if (!ssopForm) return 0;
    return ssopForm.querySelectorAll('input[name="chk"]:checked').length;
  }

  function updateLivePreview() {
    if (!liveDecision) return;
    const passed = getCheckedCount();
    if (passed === 5) {
      liveDecision.innerHTML = '<span class="badge badge-ok">STATUS PREVIEW: 5/5 SSOP PASSED · READY FOR CLEARANCE</span>';
    } else {
      liveDecision.innerHTML = `<span class="badge badge-danger">STATUS PREVIEW: ${passed}/5 SSOP · HOLD / ESCALATE TO SHIFT LEAD</span>`;
    }
  }

  function renderGateTable() {
    if (!registerBody) return;
    const clearedCount = gateLogs.filter((r) => r.status === 'CLEARED').length;
    const holdCount = gateLogs.filter((r) => r.status === 'HOLD').length;

    const cAll = document.getElementById('countAll');
    const cClr = document.getElementById('countCleared');
    const cHold = document.getElementById('countHold');
    if (cAll) cAll.textContent = String(gateLogs.length);
    if (cClr) cClr.textContent = String(clearedCount);
    if (cHold) cHold.textContent = String(holdCount);

    const visible = gateLogs.filter((r) => currentFilter === 'all' || r.status === currentFilter);
    registerBody.innerHTML = visible.map((r) => {
      const badgeCls = r.status === 'CLEARED' ? 'badge-ok' : 'badge-danger';
      const label = r.status === 'CLEARED' ? 'CLEARED' : 'HOLD / ESCALATE';
      return `
        <tr>
          <td class="mono">${r.time}</td>
          <td class="mono">${escapeHtml(r.ref)}</td>
          <td>${escapeHtml(r.movement)}</td>
          <td class="mono">${escapeHtml(r.vehicle)}</td>
          <td class="mono">${r.ssop}</td>
          <td><span class="badge ${badgeCls}">${label}</span></td>
        </tr>
      `;
    }).join('');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  if (ssopForm) {
    ssopForm.querySelectorAll('input[name="chk"]').forEach((chk) => {
      chk.addEventListener('change', updateLivePreview);
    });

    ssopForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const passed = getCheckedCount();
      const status = passed === 5 ? 'CLEARED' : 'HOLD';
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const movement = document.getElementById('movementType').value;
      const ref = document.getElementById('passRef').value.trim() || 'GP-0000';
      const vehicle = document.getElementById('plateRef').value.trim() || 'KSA-0000';

      gateLogs.unshift({
        time: `${hh}:${mm}`,
        ref,
        movement,
        vehicle,
        ssop: `${passed}/5`,
        status
      });
      renderGateTable();
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderGateTable();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      gateLogs = INITIAL_LOGS.map((row) => ({ ...row }));
      currentFilter = 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      if (ssopForm) {
        ssopForm.querySelectorAll('input[name="chk"]').forEach((c) => { c.checked = true; });
      }
      updateLivePreview();
      renderGateTable();
    });
  }

  updateLivePreview();
  renderGateTable();

  // DEMO 2: Shift Handover & Patrol KPI Monitor
  const SHIFT_DATA = {
    shiftA: {
      vehicles: '142',
      patrols: '18/18',
      passes: '39',
      breaches: '0',
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Restricted Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 100 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: 'Morning contractor influx completed with 100% permit matching. One incomplete tool-removal manifest (PR-1182) held at exit until authorized supervisor verification.'
    },
    shiftB: {
      vehicles: '118',
      patrols: '18/18',
      passes: '27',
      breaches: '0',
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Restricted Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 96 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: 'Afternoon dispatch audit completed cleanly; one delayed bulk carrier rescheduled inside holding lane pending updated shipping manifest verification.'
    },
    shiftC: {
      vehicles: '46',
      patrols: '24/24',
      passes: '8',
      breaches: '0',
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Restricted Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 100 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: 'Night shift vehicle and foot perimeter rounds executed every 45 minutes. Gate lighting, boundary locks, and lost-and-found safe handed over intact.'
    },
    all24h: {
      vehicles: '306',
      patrols: '60/60',
      passes: '74',
      breaches: '0',
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Restricted Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 99 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: 'Full 24-hour cycle consolidated across three shifts: zero unauthorized entries, 100% patrol checkpoint completion, and continuous SSOP log traceability.'
    }
  };

  const shiftTabs = Array.from(document.querySelectorAll('.shift-tab'));
  const zoneList = document.getElementById('zoneList');

  function renderShift(key) {
    const data = SHIFT_DATA[key] || SHIFT_DATA.shiftA;
    document.getElementById('kpiVehicles').textContent = data.vehicles;
    document.getElementById('kpiPatrols').textContent = data.patrols;
    document.getElementById('kpiPasses').textContent = data.passes;
    document.getElementById('kpiBreaches').textContent = data.breaches;
    document.getElementById('handoverText').textContent = data.note;

    if (zoneList) {
      zoneList.innerHTML = data.zones.map((z) => `
        <div class="zone-row">
          <div class="zone-meta">
            <span>${escapeHtml(z.name)}</span>
            <span class="mono">${z.pct}%</span>
          </div>
          <div class="zone-bar-track" role="progressbar" aria-valuenow="${z.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(z.name)}">
            <div class="zone-bar-fill" style="width: ${z.pct}%"></div>
          </div>
        </div>
      `).join('');
    }
  }

  shiftTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      shiftTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderShift(tab.dataset.shift);
    });
  });

  renderShift('shiftA');
})();
