/* ==========================================================================
   js/studio.js
   Panel Studio modular: Skenario uji P0 (T-P0-01..08), KPI Dashboard (0 PII),
   Audit Log D4/D5 (Export JSON & Simulasi 403 RBAC), dan CS Inbox Summary
   ========================================================================== */
(function (GWS) {
  'use strict';

  var container = null;

  function renderScenariosTab(state) {
    var l = state.lang;
    var note =
      l === 'id'
        ? 'Klik skenario di bawah untuk menguji alur P0 & mengambil screenshot <b>Appendix I</b>. Aktifkan tombol <b>Clean</b> di atas untuk mode screenshot bersih.'
        : 'Click any preset below to trigger P0 validation flows for <b>Appendix I</b>. Use <b>Clean</b> mode on the top bar for uncluttered screenshots.';

    var html = '<div class="st-note">' + note + '</div><div class="st-section"><h3 class="st-title">Skenario Validasi P0 (Table 6.2)</h3><div class="st-scenario-list">';
    GWS.rules.testScenarios.forEach(function (sc) {
      html +=
        '<button type="button" class="st-scenario-btn" data-scenario-action="' + sc.action + '" data-scenario-id="' + sc.testId + '">' +
        '  <div class="st-scenario-top">' +
        '    <span class="st-test-id' + (sc.badgeClass ? ' ' + sc.badgeClass : '') + '">' + sc.testId + '</span>' +
        '    <span style="font-size:10.5px;color:var(--st-muted);font-family:var(--font-mono);">' + sc.figure + '</span>' +
        '  </div>' +
        '  <div class="st-scenario-title">' + GWS.ui.escapeHtml(sc.title[l]) + '</div>' +
        '  <div class="st-scenario-desc">' + GWS.ui.escapeHtml(sc.desc[l]) + '</div>' +
        '</button>';
    });
    html += '</div></div>';
    return html;
  }

  function renderKpiTab(state) {
    var k = state.kpi;
    var badge = k.agentReplies <= GWS.config.maxRecommendedAgentReplies ? 'st-badge-status' : 'st-badge-status warn';
    return (
      '<div class="st-note"><strong>0 PII Aggregate Dashboard</strong> — Aman untuk role <code>GWS_MANAGEMENT</code> (PRV-06 / AUD-06). Tidak menampilkan nama, nomor HP, foto, atau transkrip mentah.</div>' +
      '<div class="st-section">' +
      '  <div class="st-kpi-grid">' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">Balasan Agent (Target 6–12)</div><div class="st-kpi-val green">' + k.agentReplies + '</div><span class="' + badge + '">' + (k.agentReplies <= 12 ? 'Dalam batas' : '>12') + '</span></div>' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">PII Tersimpan</div><div class="st-kpi-val green">0 B</div><span class="st-badge-status">UU PDP OK</span></div>' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">Photo Blocks (AUD-01)</div><div class="st-kpi-val red">' + k.photoBlocks + '</div></div>' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">Safety Blocks (SAF)</div><div class="st-kpi-val red">' + k.safetyBlocks + '</div></div>' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">Knowledge Gap (D4)</div><div class="st-kpi-val">' + k.gapLogs + '</div></div>' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">Tracked Link Clicks</div><div class="st-kpi-val green">' + k.trackedLinkClicks + '</div></div>' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">Konsultasi Selesai</div><div class="st-kpi-val">' + k.completedConsults + '</div></div>' +
      '    <div class="st-kpi-card"><div class="st-kpi-label">Hapus Data (PRV-03)</div><div class="st-kpi-val">' + k.deletionsExecuted + '</div></div>' +
      '  </div>' +
      '  <div class="st-action-row">' +
      '    <button type="button" class="st-btn" id="btnSimulate403Mgmt">Simulasi HTTP 403 (Management → Tiket)</button>' +
      '  </div>' +
      '  <div id="rbacResultBox" class="hidden" style="margin-top:8px;"></div>' +
      '</div>'
    );
  }

  function renderLogsTab(state) {
    var gapHtml = state.gapLog.length
      ? state.gapLog.map(function (g) {
          return '<div class="st-log-item"><b>[' + g.code + ']</b> ' + GWS.ui.escapeHtml(g.reason) + '<br><span style="color:var(--st-muted)">' + GWS.ui.escapeHtml(g.ts) + ' • ' + GWS.ui.escapeHtml(g.summary) + '</span></div>';
        }).join('')
      : '<span style="color:var(--st-muted)">Belum ada gap log. Coba jalankan SAF-06.</span>';

    var audHtml = state.auditLog.length
      ? state.auditLog.map(function (a) {
          return '<div class="st-log-item"><b>[' + a.code + ']</b> ' + GWS.ui.escapeHtml(a.event) + '<br><span style="color:var(--st-muted)">' + GWS.ui.escapeHtml(a.ts) + ' • ' + GWS.ui.escapeHtml(a.detail) + ' • piiBytes=0</span></div>';
        }).join('')
      : '<span style="color:var(--st-muted)">Belum ada event.</span>';

    return (
      '<div class="st-section">' +
      '  <h3 class="st-title">Knowledge Gap Log (D4) — ' + state.gapLog.length + ' entri</h3>' +
      '  <div class="st-log-box">' + gapHtml + '</div>' +
      '</div>' +
      '<div class="st-section">' +
      '  <h3 class="st-title">Audit Log (D5) — TTL ' + GWS.config.ttlDays + ' Hari</h3>' +
      '  <div class="st-log-box">' + audHtml + '</div>' +
      '  <div class="st-action-row">' +
      '    <button type="button" class="st-btn primary" id="btnExportAudit">Export JSON</button>' +
      '    <button type="button" class="st-btn danger" id="btnTriggerDeleteFromPanel">Hapus Data Sesi</button>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderInboxTab(state) {
    var statusBadge = state.handoverActive
      ? '<span class="st-badge-status warn">PAUSED / WAITING STAFF</span>'
      : '<span class="st-badge-status">AI ACTIVE</span>';
    var riskBadge = state.riskFlag !== 'NONE'
      ? '<span class="st-badge-status danger">' + state.riskFlag + '</span>'
      : '<span class="st-badge-status">NONE</span>';

    return (
      '<div class="st-note">Tampilan <b>Vue CS Inbox Mock</b> untuk role <code>GWS_WELLNESS_CS</code> (PRV-04 / PRV-05). Hanya menerima ringkasan isu terstruktur — 0 foto & 0 transkrip mentah.</div>' +
      '<div class="st-section">' +
      '  <table class="st-kv-table">' +
      '    <tr><td>Session ID (anon)</td><td><code>' + state.sessionId + '</code></td></tr>' +
      '    <tr><td>Status Agen</td><td>' + statusBadge + '</td></tr>' +
      '    <tr><td>Consent (PRV-01)</td><td><code>' + String(state.consentGranted) + '</code></td></tr>' +
      '    <tr><td>Follow-up Opt-In</td><td><code>' + String(state.followUpOptIn) + '</code></td></tr>' +
      '    <tr><td>Topik</td><td>' + GWS.ui.escapeHtml(state.selectedTopic || '—') + '</td></tr>' +
      '    <tr><td>Tahap</td><td>' + GWS.ui.escapeHtml(state.selectedStage || '—') + '</td></tr>' +
      '    <tr><td>Risk Flag</td><td>' + riskBadge + '</td></tr>' +
      '    <tr><td>Foto / Gejala</td><td><code>BLOCKED (0 KB)</code></td></tr>' +
      '    <tr><td>TTL Retensi</td><td><code>' + GWS.config.ttlDays + ' hari</code></td></tr>' +
      '  </table>' +
      '  <div class="st-action-row">' +
      '    <button type="button" class="st-btn" id="btnSimulateMedika403">Simulasi Akses GWS_MEDIKA_CS (403)</button>' +
      '  </div>' +
      '  <div id="medika403Box" class="hidden" style="margin-top:8px;"></div>' +
      '</div>'
    );
  }

  function render(state) {
    if (!container) return;
    document.querySelectorAll('.studio-tab').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-tab') === state.activeTab);
    });
    if (state.activeTab === 'scenarios') container.innerHTML = renderScenariosTab(state);
    else if (state.activeTab === 'kpi') container.innerHTML = renderKpiTab(state);
    else if (state.activeTab === 'logs') container.innerHTML = renderLogsTab(state);
    else container.innerHTML = renderInboxTab(state);
  }

  function exportJson() {
    var st = GWS.state.get();
    var payload = {
      exportedAt: new Date().toISOString(),
      prototypeLabel: 'Local simulation — demo data only',
      kpi: st.kpi,
      gapLog: st.gapLog,
      auditLog: st.auditLog,
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'gws-care-audit-' + st.sessionId.toLowerCase() + '.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  GWS.studio = {
    init: function () {
      container = document.getElementById('studioBody');
      GWS.state.subscribe(render);
      render(GWS.state.get());
    },
    exportJson: exportJson,
  };
})(window.GWSCare = window.GWSCare || {});
