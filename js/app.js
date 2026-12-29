/* ==========================================================================
   js/app.js
   Entry point: wiring seluruh event UI, composer, image drag/drop/paste blocker,
   tab studio, dan inisialisasi awal Turn 1
   ========================================================================== */
(function (GWS) {
  'use strict';

  function bindGlobalEvents() {
    var els = GWS.renderer.getEls();

    // Language switch
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang !== GWS.state.get().lang) {
          GWS.state.update({ lang: nextLang });
          GWS.state.resetSession(true);
          GWS.engine.bootTurn1();
        }
      });
    });

    // Viewport switch (Mobile / WhatsApp Web Desktop)
    document.querySelectorAll('[data-device-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        GWS.state.update({ device: btn.getAttribute('data-device-btn') });
      });
    });

    // Dark / Light mode
    document.getElementById('btnToggleTheme').addEventListener('click', function () {
      var cur = GWS.state.get().theme;
      GWS.state.update({ theme: cur === 'dark' ? 'light' : 'dark' });
    });

    // Toggle message numbering (Figure I.4)
    document.getElementById('btnToggleMsgIndex').addEventListener('click', function () {
      GWS.state.update({ showMsgIndex: !GWS.state.get().showMsgIndex });
    });

    // Clean Screenshot Mode
    document.getElementById('btnCleanMode').addEventListener('click', function () {
      GWS.state.update({ cleanMode: true });
    });
    document.getElementById('btnExitCleanMode').addEventListener('click', function () {
      GWS.state.update({ cleanMode: false });
    });

    // Studio tabs
    document.querySelectorAll('.studio-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        GWS.state.update({ activeTab: tab.getAttribute('data-tab') });
      });
    });

    // Send message helper
    function submitComposer() {
      var text = els.input.value.trim();
      if (!text) {
        GWS.renderer.showToast(
          GWS.state.get().lang === 'id'
            ? '🎙️ Rekaman suara dinonaktifkan pada prototipe lokal (0 audio disimpan).'
            : '🎙️ Voice notes are disabled in this local prototype (0 audio stored).'
        );
        return;
      }
      els.input.value = '';
      els.input.style.height = 'auto';
      GWS.renderer.updateFabIcon();
      GWS.engine.handleUserText(text);
    }

    document.getElementById('btnSendOrMic').addEventListener('click', submitComposer);
    els.input.addEventListener('input', function () {
      els.input.style.height = 'auto';
      els.input.style.height = Math.min(els.input.scrollHeight, 108) + 'px';
      GWS.renderer.updateFabIcon();
    });
    els.input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submitComposer();
      }
    });

    // Emoji quick insert
    document.getElementById('btnEmoji').addEventListener('click', function () {
      els.input.value += '😊';
      els.input.focus();
      GWS.renderer.updateFabIcon();
    });

    // Attachment popover & camera block
    document.getElementById('btnAttach').addEventListener('click', function () {
      var isHidden = els.attachSheet.classList.contains('hidden');
      GWS.renderer.closeAllOverlays();
      if (isHidden) {
        els.backdrop.classList.remove('hidden');
        els.attachSheet.classList.remove('hidden');
      }
    });
    document.getElementById('btnCamera').addEventListener('click', function () {
      GWS.renderer.closeAllOverlays();
      GWS.engine.triggerPhotoBlocked('Kamera');
    });
    els.backdrop.addEventListener('click', GWS.renderer.closeAllOverlays);

    // Block pasted image blobs (Data Minimisation AUD-01)
    els.input.addEventListener('paste', function (e) {
      if (e.clipboardData && e.clipboardData.files && e.clipboardData.files.length > 0) {
        e.preventDefault();
        GWS.engine.triggerPhotoBlocked('Paste Image');
      }
    });

    // Block drag-and-drop files on chat column
    var chatCol = document.getElementById('waChatColumn');
    var dropOverlay = document.getElementById('waDropBlocker');
    chatCol.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropOverlay.classList.remove('hidden');
    });
    chatCol.addEventListener('dragleave', function (e) {
      if (e.target === dropOverlay || !chatCol.contains(e.relatedTarget)) {
        dropOverlay.classList.add('hidden');
      }
    });
    chatCol.addEventListener('drop', function (e) {
      e.preventDefault();
      dropOverlay.classList.add('hidden');
      GWS.engine.triggerPhotoBlocked('Drag & Drop File');
    });

    // Scroll to bottom FAB
    var scrollFab = document.getElementById('waScrollFab');
    els.chatBody.addEventListener('scroll', function () {
      var dist = els.chatBody.scrollHeight - els.chatBody.scrollTop - els.chatBody.clientHeight;
      scrollFab.classList.toggle('hidden', dist < 120);
    });
    scrollFab.addEventListener('click', function () {
      els.chatBody.scrollTop = els.chatBody.scrollHeight;
    });

    // Delegated clicks inside chat & overlays
    chatCol.addEventListener('click', function (e) {
      var headerMenuBtn = e.target.closest('#btnHeaderMenu');
      if (headerMenuBtn) {
        var isHidden = els.overflowMenu.classList.contains('hidden');
        GWS.renderer.closeAllOverlays();
        if (isHidden) {
          els.backdrop.classList.remove('hidden');
          els.overflowMenu.classList.remove('hidden');
        }
        return;
      }

      var resumeBtn = e.target.closest('#btnResumeAi');
      if (resumeBtn) {
        GWS.state.update({ handoverActive: false });
        GWS.state.addMessage({
          kind: 'system',
          tone: 'system',
          text: GWS.state.get().lang === 'id' ? 'AI Sales Consultant diaktifkan kembali.' : 'AI Sales Consultant resumed.',
        });
        return;
      }

      var actionBtn = e.target.closest('[data-action-btn]');
      if (actionBtn) {
        GWS.engine.handleAction(
          actionBtn.getAttribute('data-action-btn'),
          actionBtn.getAttribute('data-action-label')
        );
        return;
      }

      var listTrigger = e.target.closest('[data-open-list]');
      if (listTrigger) {
        var msgId = listTrigger.getAttribute('data-open-list');
        var msg = GWS.state.get().messages.find(function (m) { return m.id === msgId; });
        GWS.renderer.openListSheet(msg);
        return;
      }

      var closeList = e.target.closest('#btnCloseListSheet');
      if (closeList) {
        GWS.renderer.closeAllOverlays();
        return;
      }

      var listOpt = e.target.closest('[data-list-opt-id]');
      if (listOpt) {
        var optId = listOpt.getAttribute('data-list-opt-id');
        var optLabel = listOpt.getAttribute('data-list-opt-label');
        GWS.renderer.closeAllOverlays();
        GWS.engine.handleAction(optId, optLabel);
        return;
      }

      var prodLink = e.target.closest('[data-product-link]');
      if (prodLink) {
        var sku = prodLink.getAttribute('data-product-link');
        GWS.state.get().kpi.trackedLinkClicks += 1;
        GWS.state.logAudit('TRACKED_LINK_CLICKED', 'Simulated Shopee tracked link click SKU=' + sku, 'ATTR-DEMO');
        GWS.renderer.showToast(GWS.config.i18n[GWS.state.get().lang].linkCopiedToast);
        return;
      }

      var attachBtn = e.target.closest('[data-attach-id]');
      if (attachBtn) {
        var isBlocked = attachBtn.getAttribute('data-attach-blocked') === '1';
        var label = attachBtn.getAttribute('data-attach-label');
        GWS.renderer.closeAllOverlays();
        if (isBlocked) {
          GWS.engine.triggerPhotoBlocked(label);
        } else {
          GWS.engine.handleAction('btn_talk_staff', GWS.state.get().lang === 'id' ? 'Hubungi Staf / CS' : 'Contact CS Staff');
        }
        return;
      }

      var menuItem = e.target.closest('[data-menu-act]');
      if (menuItem) {
        var act = menuItem.getAttribute('data-menu-act');
        GWS.renderer.closeAllOverlays();
        if (act === 'lang') {
          var nl = GWS.state.get().lang === 'id' ? 'en' : 'id';
          GWS.state.update({ lang: nl });
          GWS.state.resetSession(true);
          GWS.engine.bootTurn1();
        } else if (act === 'theme') {
          GWS.state.update({ theme: GWS.state.get().theme === 'dark' ? 'light' : 'dark' });
        } else if (act === 'handover') {
          GWS.engine.handleAction('btn_talk_staff', GWS.state.get().lang === 'id' ? 'Minta Admin / CS' : 'Talk to Staff');
        } else if (act === 'delete') {
          GWS.engine.handleUserText(GWS.state.get().lang === 'id' ? 'hapus data' : 'delete data');
        } else if (act === 'reset') {
          GWS.state.resetSession(true);
          GWS.engine.bootTurn1();
        }
      }
    });

    // Separate Opt-In checkbox (PRV-02)
    chatCol.addEventListener('change', function (e) {
      if (e.target && e.target.matches('[data-optin-toggle]')) {
        var checked = e.target.checked;
        GWS.state.update({ followUpOptIn: checked });
        GWS.state.logAudit('FOLLOWUP_OPTIN_CHANGED', 'followup_opt_in=' + checked, 'PRV-02');
        var stStrings = GWS.config.i18n[GWS.state.get().lang];
        GWS.renderer.showToast(checked ? stStrings.optInYes : stStrings.optInNo);
      }
    });

    // Delegated clicks inside Studio Panel
    document.getElementById('studioBody').addEventListener('click', function (e) {
      var scBtn = e.target.closest('[data-scenario-id]');
      if (scBtn) {
        var testId = scBtn.getAttribute('data-scenario-id');
        var sc = GWS.rules.testScenarios.find(function (item) { return item.testId === testId; });
        if (!sc) return;
        if (sc.action === 'reset_turn1') {
          GWS.state.resetSession(true);
          GWS.engine.bootTurn1();
        } else if (sc.action === 'block_photo') {
          GWS.engine.triggerPhotoBlocked('Galeri (Demo Uji)');
        } else if (sc.action === 'run_safe_scar') {
          GWS.engine.runSafeScarScenario();
        } else if (sc.action === 'send_text') {
          GWS.engine.handleUserText(sc.payload[GWS.state.get().lang]);
        }
        return;
      }

      if (e.target.closest('#btnExportAudit')) {
        GWS.studio.exportJson();
        return;
      }

      if (e.target.closest('#btnTriggerDeleteFromPanel')) {
        GWS.engine.handleUserText(GWS.state.get().lang === 'id' ? 'hapus data' : 'delete data');
        return;
      }

      if (e.target.closest('#btnSimulate403Mgmt')) {
        var box = document.getElementById('rbacResultBox');
        if (box) {
          box.className = 'st-log-box';
          box.textContent = JSON.stringify({
            status: 403,
            error: 'FORBIDDEN',
            role: 'GWS_MANAGEMENT',
            endpoint: 'GET /api/v1/tickets/' + GWS.state.get().sessionId,
            reason: 'Role restricted to aggregate KPI only (PRV-06 / AUD-06).',
          }, null, 2);
          GWS.state.logAudit('RBAC_403_MGMT_DENIED', 'GWS_MANAGEMENT denied access to ticket detail', 'AUD-06');
        }
        return;
      }

      if (e.target.closest('#btnSimulateMedika403')) {
        var mbox = document.getElementById('medika403Box');
        if (mbox) {
          mbox.className = 'st-log-box';
          mbox.textContent = JSON.stringify({
            status: 403,
            error: 'FORBIDDEN',
            actor_role: 'GWS_MEDIKA_CS',
            target_entity: 'GWS_WELLNESS',
            reason: 'Cross-entity isolation enforced (PRV-04 / PRV-05).',
          }, null, 2);
          GWS.state.logAudit('RBAC_403_CROSS_ENTITY_DENIED', 'GWS_MEDIKA_CS blocked from GWS_WELLNESS ticket', 'PRV-05');
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    GWS.renderer.init();
    GWS.studio.init();
    bindGlobalEvents();
    GWS.engine.bootTurn1();
  });
})(window.GWSCare = window.GWSCare || {});
