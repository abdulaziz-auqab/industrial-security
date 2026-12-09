(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  // 1. Mobile Nav + Scroll Progress + Active Link
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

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

  function handleScroll() {
    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      scrollProgress.style.width = pct.toFixed(1) + '%';
    }
    const pos = window.scrollY + 130;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
    });
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Staggered Section Reveal + KPI Count-Up
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('revealed'));
  } else {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => revObs.observe(el));
  }

  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count || '0');
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const start = performance.now();
      const duration = 700;
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = (target * eased).toFixed(decimals);
        el.textContent = val + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // 3. Interactive Perimeter Blueprint Map + Animated Patrol Beacon
  const SECTOR_DATA = {
    gateA: {
      code: 'SECTOR 01 // GATE A CONTROL',
      title: 'Gate A — Personnel, Contractor & Visitor Access',
      badge: 'TAIF + QASSIM EXP',
      summary: 'Enforces baseline entry standards at primary access gates by validating employee credentials, contractor permits, and authorized visitor passes prior to barrier release.',
      sla: '< 45 sec / entry',
      rule: 'Zero Unbadged Entry',
      checks: [
        'Inspect valid government/company ID against approved access roster.',
        'Cross-check temporary contractor badge expiry before entry.',
        'Escort or log visitors cleanly with exact entry/exit timestamps.'
      ],
      alignment: 'Direct alignment with Military Police Access Control duties in Taif (Sep 2019 – Oct 2021) and continuous front-line gate security in Qassim (Mar 2024 – Present).'
    },
    gateB: {
      code: 'SECTOR 02 // GATE B CARGO BAY',
      title: 'Gate B — Heavy Cargo, Vehicles & Materials Inspection',
      badge: '2.5 YRS LOGISTICS',
      summary: 'Controls inbound supply trucks and outbound property movements, verifying shipping manifests, vehicle permits, borrowed tools, and physical compartments before clearance.',
      sla: '100% Manifest Match',
      rule: 'Signed Property Pass Req.',
      checks: [
        'Audit physical cargo load against approved material/shipping manifest.',
        'Verify authorized property removal permits for tools, spares, and samples.',
        'Conduct systematic trunk, cab, and under-chassis safety screening.'
      ],
      alignment: 'Proven across 2.5 years as Supply, Materials Inspection & Security Logistics Clerk (Oct 2021 – Mar 2024) managing controlled audit registers and inbound/outbound freight.'
    },
    northPerimeter: {
      code: 'SECTOR 03 // NORTH PERIMETER',
      title: 'North Perimeter — Fence Line & Mobile Patrol Corridor',
      badge: '24/7 ACTIVE PATROL',
      summary: 'Protects outer boundary integrity through timed vehicle and foot patrols along supervisor routes, checking fence tension, perimeter lighting, and intrusion sensors.',
      sla: '45 min patrol cycle',
      rule: 'Immediate Escalation',
      checks: [
        'Verify fence integrity, gate padlocks, and perimeter floodlighting.',
        'Spot-check blind corners and buffer corridors for unfamiliar activity.',
        'Escalate any fence breach or loitering immediately per security SSOP.'
      ],
      alignment: 'Executed daily as Field Security & Perimeter Patrol Specialist (Mar 2024 – Present) and reinforced by Internal Security Operations Instructor training (Jun 2022).'
    },
    tankFarm: {
      code: 'SECTOR 04 // ZONE C UTILITIES',
      title: 'Zone C — Process Utilities & Critical Tank Farm',
      badge: 'HIGH COMPLIANCE',
      summary: 'Safeguards critical industrial assets, utility corridors, and storage facilities from unauthorized access, sabotage, safety violations, or undocumented maintenance activity.',
      sla: 'Dual-Auth Access',
      rule: 'Hot-Work & Entry Permit',
      checks: [
        'Confirm specialized zone clearance and valid work permit prior to access.',
        'Monitor parked service vehicles and equipment near critical piping.',
        'Log hazard observations and boundary checks directly in shift registers.'
      ],
      alignment: 'Built on seven years of disciplined protection of restricted areas, utilities, and equipment in the Saudi Arabian National Guard.'
    },
    commandHub: {
      code: 'SECTOR 05 // COMMAND & ARCHIVE',
      title: 'Security Command Hub — Handovers & Confidential Logs',
      badge: 'ZERO LEAK STANDARD',
      summary: 'Maintains incident registers, lost-and-found safekeeping, shift handover continuity, and confidential bilingual reporting between front-line teams and plant leadership.',
      sla: '100% Shift Traceability',
      rule: 'Strict Confidentiality',
      checks: [
        'Compile clean end-of-shift briefing covering passes, holds, and patrols.',
        'Maintain locked/encrypted custody of confidential incident & visitor registers.',
        'Standardize bilingual escalation summaries for swift supervisor review.'
      ],
      alignment: 'Combines hands-on correspondence & personnel-file administration with BBA Information Systems training for structured audit-ready reporting.'
    }
  };

  const mapZones = Array.from(document.querySelectorAll('.map-zone'));
  const zoneButtons = Array.from(document.querySelectorAll('.zone-btn'));

  function selectZone(zoneKey) {
    const data = SECTOR_DATA[zoneKey] || SECTOR_DATA.gateA;
    mapZones.forEach((el) => el.classList.toggle('active', el.dataset.zone === zoneKey));
    zoneButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.zone === zoneKey));

    document.getElementById('sectorCode').textContent = data.code;
    document.getElementById('sectorTitle').textContent = data.title;
    document.getElementById('sectorStageBadge').textContent = data.badge;
    document.getElementById('sectorSummary').textContent = data.summary;
    document.getElementById('sectorSla').textContent = data.sla;
    document.getElementById('sectorRule').textContent = data.rule;
    document.getElementById('sectorAlignment').textContent = data.alignment;

    const checksEl = document.getElementById('sectorChecks');
    checksEl.innerHTML = data.checks.map((c) => `<li>${escapeHtml(c)}</li>`).join('');
  }

  mapZones.forEach((z) => {
    z.addEventListener('click', () => selectZone(z.dataset.zone));
    z.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectZone(z.dataset.zone);
      }
    });
  });
  zoneButtons.forEach((btn) => btn.addEventListener('click', () => selectZone(btn.dataset.zone)));
  selectZone('gateA');

  // Smooth patrol beacon animation around perimeter track (88,92 -> 668,92 -> 668,336 -> 88,336)
  const patrolDot = document.getElementById('patrolDot');
  const patrolRing = document.getElementById('patrolPulseRing');
  if (patrolDot && patrolRing && !prefersReducedMotion) {
    const waypoints = [
      { x: 88, y: 92 },
      { x: 668, y: 92 },
      { x: 668, y: 336 },
      { x: 88, y: 336 }
    ];
    let segIdx = 0;
    let progress = 0;
    let lastTs = performance.now();
    function stepPatrol(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      progress += dt * 0.24;
      if (progress >= 1) {
        progress -= 1;
        segIdx = (segIdx + 1) % waypoints.length;
      }
      const p1 = waypoints[segIdx];
      const p2 = waypoints[(segIdx + 1) % waypoints.length];
      const cx = p1.x + (p2.x - p1.x) * progress;
      const cy = p1.y + (p2.y - p1.y) * progress;
      patrolDot.setAttribute('cx', cx.toFixed(1));
      patrolDot.setAttribute('cy', cy.toFixed(1));
      patrolRing.setAttribute('cx', cx.toFixed(1));
      patrolRing.setAttribute('cy', cy.toFixed(1));
      const rPulse = 11 + Math.sin(now * 0.005) * 4;
      patrolRing.setAttribute('r', rPulse.toFixed(1));
      requestAnimationFrame(stepPatrol);
    }
    requestAnimationFrame(stepPatrol);
  }

  // 4. Executive Telemetry Dashboard (SVG Chart + Radial Gauges)
  const SHIFT_DATA = {
    shiftA: {
      meta: 'SHIFT A WINDOW · MORNING PEAK INFLUX',
      chartTitle: 'Shift A Hourly Screening Curve (06:00–14:00)',
      vehicles: '142',
      patrols: '18/18',
      passes: '39',
      breaches: '0',
      gauges: { ssop: 100, patrol: 100, permit: 99.3 },
      hourly: [
        { label: '06h', count: 14, rate: '100%', avgSec: 36 },
        { label: '07h', count: 28, rate: '100%', avgSec: 41 },
        { label: '08h', count: 24, rate: '95.8%', avgSec: 44 },
        { label: '09h', count: 19, rate: '100%', avgSec: 38 },
        { label: '10h', count: 16, rate: '100%', avgSec: 35 },
        { label: '11h', count: 15, rate: '100%', avgSec: 34 },
        { label: '12h', count: 12, rate: '100%', avgSec: 32 },
        { label: '13h', count: 14, rate: '100%', avgSec: 37 }
      ],
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Critical Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 99 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: 'Morning contractor influx cleared with zero breaches. One tool-removal manifest (PR-1182 at 08:03) held cleanly at exit lane pending authorized supervisor confirmation.'
    },
    shiftB: {
      meta: 'SHIFT B WINDOW · AFTERNOON DISPATCH AUDIT',
      chartTitle: 'Shift B Hourly Screening Curve (14:00–22:00)',
      vehicles: '118',
      patrols: '18/18',
      passes: '27',
      breaches: '0',
      gauges: { ssop: 100, patrol: 100, permit: 96.6 },
      hourly: [
        { label: '14h', count: 21, rate: '100%', avgSec: 39 },
        { label: '15h', count: 19, rate: '100%', avgSec: 37 },
        { label: '16h', count: 18, rate: '94.4%', avgSec: 46 },
        { label: '17h', count: 16, rate: '100%', avgSec: 35 },
        { label: '18h', count: 13, rate: '100%', avgSec: 33 },
        { label: '19h', count: 11, rate: '100%', avgSec: 31 },
        { label: '20h', count: 10, rate: '100%', avgSec: 30 },
        { label: '21h', count: 10, rate: '100%', avgSec: 30 }
      ],
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Critical Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 96 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: 'Afternoon cargo audit completed safely; one unscheduled bulk carrier staged inside inspection holding bay until updated delivery manifest cleared verification.'
    },
    shiftC: {
      meta: 'SHIFT C WINDOW · NIGHT PERIMETER WATCH',
      chartTitle: 'Shift C Hourly Screening Curve (22:00–06:00)',
      vehicles: '46',
      patrols: '24/24',
      passes: '8',
      breaches: '0',
      gauges: { ssop: 100, patrol: 100, permit: 100 },
      hourly: [
        { label: '22h', count: 8, rate: '100%', avgSec: 31 },
        { label: '23h', count: 6, rate: '100%', avgSec: 29 },
        { label: '00h', count: 4, rate: '100%', avgSec: 28 },
        { label: '01h', count: 3, rate: '100%', avgSec: 28 },
        { label: '02h', count: 3, rate: '100%', avgSec: 27 },
        { label: '03h', count: 5, rate: '100%', avgSec: 30 },
        { label: '04h', count: 7, rate: '100%', avgSec: 32 },
        { label: '05h', count: 10, rate: '100%', avgSec: 35 }
      ],
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Critical Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 100 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: 'Night watch vehicle and foot sweeps completed every 45 minutes across outer boundary and utilities corridors. Lost-and-found ledger and keys handed over intact.'
    },
    all24h: {
      meta: 'FULL 24-HOUR CONSOLIDATED SUMMARY',
      chartTitle: '24-Hour Consolidated Screening Flow (306 Vehicles)',
      vehicles: '306',
      patrols: '60/60',
      passes: '74',
      breaches: '0',
      gauges: { ssop: 100, patrol: 100, permit: 98.7 },
      hourly: [
        { label: '06–09', count: 66, rate: '98.5%', avgSec: 40 },
        { label: '09–12', count: 50, rate: '100%', avgSec: 36 },
        { label: '12–15', count: 47, rate: '100%', avgSec: 37 },
        { label: '15–18', count: 53, rate: '98.1%', avgSec: 39 },
        { label: '18–21', count: 34, rate: '100%', avgSec: 31 },
        { label: '21–00', count: 24, rate: '100%', avgSec: 30 },
        { label: '00–03', count: 10, rate: '100%', avgSec: 28 },
        { label: '03–06', count: 22, rate: '100%', avgSec: 32 }
      ],
      zones: [
        { name: 'Main Gate & Vehicle Search Lane', pct: 100 },
        { name: 'Perimeter Fence & Critical Utilities', pct: 100 },
        { name: 'Materials Receiving & Outbound Bay', pct: 99 },
        { name: 'Contractor & Visitor Badge Control', pct: 100 }
      ],
      note: '24-hour multi-shift summary: zero unauthorized entries, 60/60 patrol checkpoints logged on time, and full chain-of-custody documentation maintained.'
    }
  };

  function setGauge(circleId, textId, pct) {
    const circle = document.getElementById(circleId);
    const label = document.getElementById(textId);
    if (!circle || !label) return;
    const circumference = 2 * Math.PI * 34; // r=34 -> 213.6
    const offset = circumference * (1 - pct / 100);
    circle.setAttribute('stroke-dasharray', circumference.toFixed(1));
    circle.setAttribute('stroke-dashoffset', offset.toFixed(1));
    label.textContent = (pct % 1 === 0 ? pct.toFixed(0) : pct.toFixed(1)) + '%';
  }

  function renderTrafficChart(hourly) {
    const svg = document.getElementById('trafficChartSvg');
    const readout = document.getElementById('chartHoverReadout');
    if (!svg) return;

    const w = 640;
    const h = 230;
    const padL = 42;
    const padR = 20;
    const padT = 22;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxVal = Math.max(...hourly.map((d) => d.count), 10) * 1.18;

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const y = padT + plotH * (1 - t);
      const val = Math.round(maxVal * t);
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E6E3DA" stroke-width="1"/>
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#64707D">${val}</text>
      `;
    }).join('');

    const stepX = plotW / hourly.length;
    const pts = hourly.map((d, idx) => {
      const cx = padL + stepX * idx + stepX / 2;
      const cy = padT + plotH * (1 - d.count / maxVal);
      return { cx, cy, ...d };
    });

    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.cx.toFixed(1)} ${p.cy.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L ${pts[pts.length - 1].cx.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${pts[0].cx.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

    const barsAndDots = pts.map((p, idx) => {
      const barW = Math.min(34, stepX * 0.46);
      const bx = p.cx - barW / 2;
      const bh = padT + plotH - p.cy;
      return `
        <g class="chart-col" data-idx="${idx}" tabindex="0" style="cursor:pointer;">
          <rect x="${bx.toFixed(1)}" y="${p.cy.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="rgba(11, 107, 83, 0.16)" stroke="rgba(11, 107, 83, 0.45)" stroke-width="1"/>
          <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="4.5" fill="#0B6B53" stroke="#FFFFFF" stroke-width="2"/>
          <text x="${p.cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#434E5B">${escapeHtml(p.label)}</text>
        </g>
      `;
    }).join('');

    svg.innerHTML = `
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B6B53" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#0B6B53" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaPath}" fill="url(#areaGrad)"/>
      <path d="${linePath}" fill="none" stroke="#0B6B53" stroke-width="2.2" stroke-linejoin="round"/>
      ${barsAndDots}
    `;

    const cols = svg.querySelectorAll('.chart-col');
    function showPoint(idx) {
      const d = pts[idx];
      if (!d || !readout) return;
      readout.textContent = `${d.label}: ${d.count} vehicles · ${d.rate} SSOP pass · avg ${d.avgSec}s`;
    }
    cols.forEach((col) => {
      const idx = parseInt(col.dataset.idx, 10);
      col.addEventListener('mouseenter', () => showPoint(idx));
      col.addEventListener('click', () => showPoint(idx));
      col.addEventListener('focus', () => showPoint(idx));
    });
    if (pts.length > 0 && readout) {
      showPoint(0);
    }
  }

  const shiftTabs = Array.from(document.querySelectorAll('.shift-tab'));
  function renderShift(key) {
    const data = SHIFT_DATA[key] || SHIFT_DATA.shiftA;
    document.getElementById('shiftWindowMeta').textContent = data.meta;
    document.getElementById('trafficChartTitle').textContent = data.chartTitle;
    document.getElementById('kpiVehicles').textContent = data.vehicles;
    document.getElementById('kpiPatrols').textContent = data.patrols;
    document.getElementById('kpiPasses').textContent = data.passes;
    document.getElementById('kpiBreaches').textContent = data.breaches;
    document.getElementById('handoverText').textContent = data.note;

    setGauge('ringSsop', 'ringSsopVal', data.gauges.ssop);
    setGauge('ringPatrol', 'ringPatrolVal', data.gauges.patrol);
    setGauge('ringPermit', 'ringPermitVal', data.gauges.permit);
    renderTrafficChart(data.hourly);

    const zoneList = document.getElementById('zoneList');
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

  // 5. SSOP Gate-Pass & Live Digital Pass Console
  const INITIAL_LOGS = [
    { time: '06:42', ref: 'GP-4079', zone: 'Gate B · Cargo Bay', movement: 'Material Delivery', vehicle: 'KSA-3190', ssop: '5/5', status: 'CLEARED' },
    { time: '07:15', ref: 'GP-4080', zone: 'Gate A · Main Access', movement: 'Contractor Vehicle', vehicle: 'KSA-7724', ssop: '5/5', status: 'CLEARED' },
    { time: '08:03', ref: 'PR-1182', zone: 'Gate B · Cargo Bay', movement: 'Property Removal', vehicle: 'TRK-2091', ssop: '3/5', status: 'HOLD' },
    { time: '08:30', ref: 'VIS-904', zone: 'Gate A · Main Access', movement: 'Visitor Entry', vehicle: 'BDG-4412', ssop: '5/5', status: 'CLEARED' }
  ];

  let gateLogs = INITIAL_LOGS.map((r) => ({ ...r }));
  let currentFilter = 'all';

  const ssopForm = document.getElementById('ssopForm');
  const liveDecision = document.getElementById('liveDecision');
  const registerBody = document.getElementById('registerBody');
  const filterButtons = Array.from(document.querySelectorAll('.filter-pills .pill'));
  const resetBtn = document.getElementById('resetGateLog');
  const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));

  function updatePassPreview() {
    if (!ssopForm) return;
    const checks = Array.from(ssopForm.querySelectorAll('input[name="chk"]'));
    const passed = checks.filter((c) => c.checked).length;
    const failed = checks.filter((c) => !c.checked).map((c) => c.dataset.label || c.value);

    const movement = document.getElementById('movementType').value;
    const zone = document.getElementById('entryZone').value;
    const ref = document.getElementById('passRef').value.trim() || 'GP-0000';
    const plate = document.getElementById('plateRef').value.trim() || 'KSA-0000';

    document.getElementById('ssopProgressCount').textContent = `${passed} / 5 CHECKS`;
    const segs = Array.from(document.querySelectorAll('#ssopSegments .seg'));
    segs.forEach((seg, i) => {
      seg.className = 'seg';
      if (i < passed) seg.classList.add(passed === 5 ? 'filled' : 'warn');
    });

    const previewCard = document.getElementById('passPreviewCard');
    const stamp = document.getElementById('passStamp');
    document.getElementById('passPreviewRef').textContent = ref;
    document.getElementById('passMovement').textContent = movement;
    document.getElementById('passZone').textContent = zone;
    document.getElementById('passPlate').textContent = plate;
    document.getElementById('passScore').textContent = `${passed} / 5 VERIFIED`;

    if (passed === 5) {
      previewCard.classList.remove('is-hold');
      stamp.className = 'pass-stamp stamp-ok mono';
      stamp.textContent = 'CLEARED FOR ENTRY';
      liveDecision.innerHTML = '<span class="badge badge-ok">STATUS: 5/5 SSOP PASSED · CLEARED FOR ENTRY</span>';
      document.getElementById('passActionText').textContent =
        'All mandatory ID, permit, manifest, physical sweep, and release checks satisfied. Barrier release authorized and entry timestamped in register.';
    } else {
      previewCard.classList.add('is-hold');
      stamp.className = 'pass-stamp stamp-hold mono';
      stamp.textContent = 'HOLD — ESCALATE';
      liveDecision.innerHTML = `<span class="badge badge-danger">STATUS: ${passed}/5 SSOP · HOLD IN BAY &amp; ESCALATE</span>`;
      document.getElementById('passActionText').textContent =
        `Denied gate passage due to failed checkpoint(s): ${failed.join('; ')}. Hold vehicle in inspection lane and notify shift supervisor.`;
    }
  }

  function renderGateTable() {
    if (!registerBody) return;
    const clearedCount = gateLogs.filter((r) => r.status === 'CLEARED').length;
    const holdCount = gateLogs.filter((r) => r.status === 'HOLD').length;
    document.getElementById('countAll').textContent = String(gateLogs.length);
    document.getElementById('countCleared').textContent = String(clearedCount);
    document.getElementById('countHold').textContent = String(holdCount);

    const visible = gateLogs.filter((r) => currentFilter === 'all' || r.status === currentFilter);
    registerBody.innerHTML = visible.map((r) => {
      const badgeCls = r.status === 'CLEARED' ? 'badge-ok' : 'badge-danger';
      const label = r.status === 'CLEARED' ? 'CLEARED' : 'HOLD / ESCALATE';
      return `
        <tr>
          <td class="mono">${escapeHtml(r.time)}</td>
          <td class="mono">${escapeHtml(r.ref)}</td>
          <td>${escapeHtml(r.zone)}</td>
          <td>${escapeHtml(r.movement)}</td>
          <td class="mono">${escapeHtml(r.vehicle)}</td>
          <td class="mono">${escapeHtml(r.ssop)}</td>
          <td><span class="badge ${badgeCls}">${label}</span></td>
        </tr>
      `;
    }).join('');
  }

  if (ssopForm) {
    ssopForm.addEventListener('input', updatePassPreview);
    ssopForm.addEventListener('change', updatePassPreview);

    ssopForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const passed = ssopForm.querySelectorAll('input[name="chk"]:checked').length;
      const status = passed === 5 ? 'CLEARED' : 'HOLD';
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      gateLogs.unshift({
        time: `${hh}:${mm}`,
        ref: document.getElementById('passRef').value.trim() || 'GP-0000',
        zone: document.getElementById('entryZone').value,
        movement: document.getElementById('movementType').value,
        vehicle: document.getElementById('plateRef').value.trim() || 'KSA-0000',
        ssop: `${passed}/5`,
        status
      });
      renderGateTable();
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.preset;
      const checks = Array.from(ssopForm.querySelectorAll('input[name="chk"]'));
      if (p === 'compliant') {
        document.getElementById('movementType').value = 'Material Delivery';
        document.getElementById('entryZone').value = 'Gate B · Cargo Bay';
        document.getElementById('passRef').value = 'GP-4091';
        document.getElementById('plateRef').value = 'KSA-5120';
        checks.forEach((c) => { c.checked = true; });
      } else if (p === 'mismatch') {
        document.getElementById('movementType').value = 'Property Removal';
        document.getElementById('entryZone').value = 'Gate B · Cargo Bay';
        document.getElementById('passRef').value = 'PR-2214';
        document.getElementById('plateRef').value = 'TRK-9034';
        checks.forEach((c) => {
          c.checked = !(c.value === 'manifestMatch' || c.value === 'ppeSafety');
        });
      } else if (p === 'unsearched') {
        document.getElementById('movementType').value = 'Contractor Vehicle';
        document.getElementById('entryZone').value = 'Gate A · Main Access';
        document.getElementById('passRef').value = 'GP-4105';
        document.getElementById('plateRef').value = 'VAN-6621';
        checks.forEach((c) => {
          c.checked = c.value !== 'physicalSearch';
        });
      }
      updatePassPreview();
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderGateTable();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      gateLogs = INITIAL_LOGS.map((r) => ({ ...r }));
      currentFilter = 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      if (ssopForm) {
        ssopForm.querySelectorAll('input[name="chk"]').forEach((c) => { c.checked = true; });
      }
      updatePassPreview();
      renderGateTable();
    });
  }

  updatePassPreview();
  renderGateTable();

  // 6. Commercial Feasibility 5-Year SVG Curve
  const FEASIBILITY_YEARS = [
    { yr: 0, tag: 'YEAR 00 // INITIAL CAPITAL OUTLAY', rev: 'SAR 0.00M', margin: 'N/A', cum: '-SAR 0.85M', note: 'Initial industrial capital deployment, equipment sizing, and facility mobilization phase.' },
    { yr: 1, tag: 'YEAR 01 // INITIAL OPERATIONS', rev: 'SAR 0.92M', margin: '15.7%', cum: '-SAR 0.52M', note: 'Positive operational launch capturing core regional demand while recovering initial capex.' },
    { yr: 2, tag: 'YEAR 02 // APPROACHING PAYBACK CROSSOVER', rev: 'SAR 1.18M', margin: '26.4%', cum: '-SAR 0.14M', note: 'Full breakeven reached cleanly at Year 2.5 before accelerating to SAR 1.43M NPV by Year 5.' },
    { yr: 3, tag: 'YEAR 03 // NET POSITIVE ACCUMULATION', rev: 'SAR 1.46M', margin: '33.8%', cum: '+SAR 0.42M', note: 'Capital fully recovered mid-year; fixed cost leverage boosts recurring net cash generation.' },
    { yr: 4, tag: 'YEAR 04 // SCALE EFFICIENCY', rev: 'SAR 1.72M', margin: '38.2%', cum: '+SAR 1.05M', note: 'Sustained capacity optimization across core accounts expands operating margin toward 40%.' },
    { yr: 5, tag: 'YEAR 05 // MATURE VALUE HORIZON', rev: 'SAR 1.98M', margin: '41.1%', cum: '+SAR 1.78M', note: 'Full five-year horizon delivers SAR 1.43M Net Present Value and 62.5% Internal Rate of Return.' }
  ];

  const yearBtns = Array.from(document.querySelectorAll('.year-btn'));
  function renderCashflow(selectedYr) {
    const svg = document.getElementById('cashflowSvg');
    const activeData = FEASIBILITY_YEARS[selectedYr] || FEASIBILITY_YEARS[2];

    document.getElementById('yrTag').textContent = activeData.tag;
    document.getElementById('yrRev').textContent = activeData.rev;
    document.getElementById('yrMargin').textContent = activeData.margin;
    document.getElementById('yrCum').textContent = activeData.cum;
    document.getElementById('yrNote').textContent = activeData.note;
    yearBtns.forEach((b) => b.classList.toggle('active', parseInt(b.dataset.year, 10) === selectedYr));

    if (!svg) return;
    const vals = [-0.85, -0.52, -0.14, 0.42, 1.05, 1.78];
    const w = 560, h = 230, padL = 52, padR = 26, padT = 22, padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const minY = -1.1, maxY = 2.0;

    const mapY = (v) => padT + plotH * (1 - (v - minY) / (maxY - minY));
    const mapX = (i) => padL + (plotW / 5) * i;

    const zeroY = mapY(0);
    const pts = vals.map((v, i) => ({ x: mapX(i), y: mapY(v), i, v }));
    const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const paybackX = mapX(2.5);

    const nodes = pts.map((p) => {
      const isActive = p.i === selectedYr;
      return `
        <g class="cf-pt" data-yr="${p.i}" style="cursor:pointer;">
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isActive ? 7 : 4.5}" fill="${isActive ? '#C45B12' : '#0B6B53'}" stroke="#FFFFFF" stroke-width="2"/>
          <text x="${p.x.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="${isActive ? '#111820' : '#5F6B79'}" font-weight="${isActive ? '700' : '400'}">Y${p.i}</text>
        </g>
      `;
    }).join('');

    svg.innerHTML = `
      <line x1="${padL}" y1="${mapY(-0.5).toFixed(1)}" x2="${w - padR}" y2="${mapY(-0.5).toFixed(1)}" stroke="#E6E3DA" stroke-width="1"/>
      <line x1="${padL}" y1="${mapY(1.0).toFixed(1)}" x2="${w - padR}" y2="${mapY(1.0).toFixed(1)}" stroke="#E6E3DA" stroke-width="1"/>
      <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${w - padR}" y2="${zeroY.toFixed(1)}" stroke="#9CA8B5" stroke-width="1.3" stroke-dasharray="4 4"/>
      <line x1="${paybackX.toFixed(1)}" y1="${padT}" x2="${paybackX.toFixed(1)}" y2="${padT + plotH}" stroke="#C45B12" stroke-width="1.3" stroke-dasharray="3 3"/>
      <text x="${(paybackX + 6).toFixed(1)}" y="${padT + 14}" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#C45B12" font-weight="600">PAYBACK 2.5 YRS</text>
      <text x="${padL - 8}" y="${(zeroY + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#5F6B79">0M</text>
      <text x="${padL - 8}" y="${(mapY(1.0) + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#5F6B79">+1.0M</text>
      <path d="${pathD}" fill="none" stroke="#0B6B53" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${nodes}
    `;

    svg.querySelectorAll('.cf-pt').forEach((pt) => {
      pt.addEventListener('click', () => renderCashflow(parseInt(pt.dataset.yr, 10)));
    });
  }

  yearBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderCashflow(parseInt(btn.dataset.year, 10)));
  });
  renderCashflow(2);

  // 7. Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('abdulaziz.au.alharbi@gmail.com');
        copyBtn.textContent = 'Copied';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800);
      } catch (_) {
        copyBtn.textContent = 'Copy';
      }
    });
  }
})();
