/* ==========================================================================
   js/renderer.js
   DOM Renderer: menyambungkan GWS.state -> tampilan WhatsApp Business otentik
   ========================================================================== */
(function (GWS) {
  'use strict';

  var els = {};
  var toastTimer = null;
  var activeListMsg = null;

  function cacheEls() {
    els.html = document.documentElement;
    els.app = document.getElementById('app');
    els.header = document.getElementById('waChatHeader');
    els.chatBody = document.getElementById('waChatBody');
    els.messagesInner = document.getElementById('waMessagesInner');
    els.chatList = document.getElementById('waChatList');
    els.searchPlaceholder = document.getElementById('waSidebarSearchPlaceholder');
    els.encryptNote = document.getElementById('waSidebarEncryptNote');
    els.input = document.getElementById('waInput');
    els.fabIcon = document.getElementById('fabIcon');
    els.toast = document.getElementById('waToast');
    els.backdrop = document.getElementById('waSheetBackdrop');
    els.attachSheet = document.getElementById('waAttachSheet');
    els.listSheet = document.getElementById('waListSheet');
    els.overflowMenu = document.getElementById('waOverflowMenu');
    els.handoverBar = document.getElementById('waHandoverBar');
    els.dropTitle = document.getElementById('dropTitle');
    els.dropDesc = document.getElementById('dropDesc');
    els.themeIcon = document.getElementById('themeIcon');
    els.themeLabel = document.getElementById('themeLabel');
    els.msgIndexLabel = document.getElementById('msgIndexLabel');
    els.btnMsgIndex = document.getElementById('btnToggleMsgIndex');
    els.btnClean = document.getElementById('btnCleanMode');
    els.btnExitClean = document.getElementById('btnExitCleanMode');
    els.sbClock = document.getElementById('sbClock');
  }

  function renderSidebar(state, strings) {
    if (!els.chatList) return;
    els.searchPlaceholder.placeholder = strings.searchPlaceholder;
    els.encryptNote.textContent = strings.encryptNote;

    var html = '';
    GWS.config.demoThreads.forEach(function (t) {
      var badge = t.verified ? ' ' + GWS.ui.SVGS.verified : '';
      html +=
        '<div class="wa-chat-list-item' + (t.active ? ' active' : '') + '">' +
        '  <div class="wa-chat-list-avatar">' + (t.active ? GWS.config.avatarText : 'IP') + '</div>' +
        '  <div class="wa-chat-list-meta">' +
        '    <div class="wa-chat-list-top">' +
        '      <span class="wa-chat-list-name">' + GWS.ui.escapeHtml(t.name) + badge + '</span>' +
        '      <span class="wa-chat-list-time">' + GWS.ui.escapeHtml(t.active ? (function(){ for(var i=state.messages.length-1;i>=0;i--){ if(state.messages[i].time && !state.messages[i].kind) return state.messages[i].time; } return t.time; })() : t.time) + '</span>' +
        '    </div>' +
        '    <div class="wa-chat-list-preview">' + GWS.ui.escapeHtml(t.preview[state.lang]) + '</div>' +
        '  </div>' +
        '</div>';
    });
    els.chatList.innerHTML = html;
  }

  function renderAttachSheet(strings) {
    var html = '<div class="wa-attach-grid">';
    strings.attachItems.forEach(function (item) {
      var lock = item.blocked ? '<span class="wa-lock-badge">🔒</span>' : '';
      html +=
        '<button type="button" class="wa-attach-item' + (item.blocked ? ' blocked' : '') + '" data-attach-id="' + item.id + '" data-attach-label="' + GWS.ui.escapeHtml(item.label) + '" data-attach-blocked="' + (item.blocked ? '1' : '0') + '">' +
        '  <span class="wa-attach-circle" style="background:' + item.color + '">' + item.icon + lock + '</span>' +
        '  <span>' + GWS.ui.escapeHtml(item.label) + '</span>' +
        '</button>';
    });
    html += '</div><div class="wa-attach-note">' + GWS.ui.escapeHtml(strings.attachSheetNote) + '</div>';
    els.attachSheet.innerHTML = html;
  }

  function renderOverflowMenu(state, strings) {
    els.overflowMenu.innerHTML =
      '<button type="button" class="wa-menu-item" data-menu-act="lang">🌐 ' + GWS.ui.escapeHtml(strings.menuLang) + '</button>' +
      '<button type="button" class="wa-menu-item" data-menu-act="theme">' + (state.theme === 'dark' ? '☀️ ' + strings.menuThemeLight : '🌙 ' + strings.menuThemeDark) + '</button>' +
      '<button type="button" class="wa-menu-item" data-menu-act="handover">👤 ' + GWS.ui.escapeHtml(strings.menuHandover) + '</button>' +
      '<button type="button" class="wa-menu-item danger" data-menu-act="delete">🗑️ ' + GWS.ui.escapeHtml(strings.menuDelete) + '</button>' +
      '<button type="button" class="wa-menu-item" data-menu-act="reset">↻ ' + GWS.ui.escapeHtml(strings.menuReset) + '</button>';
  }

  function openListSheet(msg) {
    if (!msg || !msg.listMenu) return;
    activeListMsg = msg;
    var lm = msg.listMenu;
    var html =
      '<div class="wa-list-head">' +
      '  <span>' + GWS.ui.escapeHtml(lm.listTitle) + '</span>' +
      '  <button type="button" class="wa-icon-btn" id="btnCloseListSheet" aria-label="Close">✕</button>' +
      '</div>' +
      '<div class="wa-list-body">';
    lm.sections.forEach(function (sec) {
      html += '<div class="wa-list-section-label">' + GWS.ui.escapeHtml(sec.label) + '</div>';
      sec.options.forEach(function (opt) {
        html +=
          '<button type="button" class="wa-list-option" data-list-opt-id="' + GWS.ui.escapeHtml(opt.id) + '" data-list-opt-label="' + GWS.ui.escapeHtml(opt.title) + '">' +
          '  <div>' +
          '    <div class="wa-list-opt-title">' + GWS.ui.escapeHtml(opt.title) + '</div>' +
          '    <div class="wa-list-opt-desc">' + GWS.ui.escapeHtml(opt.desc) + '</div>' +
          '  </div>' +
          '  <span class="wa-radio"></span>' +
          '</button>';
      });
    });
    html += '</div>';
    els.listSheet.innerHTML = html;
    els.backdrop.classList.remove('hidden');
    els.listSheet.classList.remove('hidden');
  }

  function closeAllOverlays() {
    els.backdrop.classList.add('hidden');
    els.attachSheet.classList.add('hidden');
    els.listSheet.classList.add('hidden');
    els.overflowMenu.classList.add('hidden');
    activeListMsg = null;
  }

  function updateFabIcon() {
    var hasText = els.input && els.input.value.trim().length > 0;
    els.fabIcon.innerHTML = hasText ? GWS.ui.SVGS.send : GWS.ui.SVGS.mic;
  }

  function showToast(text) {
    if (!els.toast) return;
    if (toastTimer) clearTimeout(toastTimer);
    els.toast.textContent = text;
    els.toast.classList.remove('hidden');
    toastTimer = setTimeout(function () {
      els.toast.classList.add('hidden');
    }, 3400);
  }

  function render(state) {
    var strings = GWS.config.i18n[state.lang];

    // Sync root attributes
    els.html.setAttribute('data-theme', state.theme);
    els.html.setAttribute('data-device', state.device);
    els.html.setAttribute('lang', state.lang);
    els.app.classList.toggle('clean-mode', state.cleanMode);
    els.btnExitClean.classList.toggle('hidden', !state.cleanMode);
    els.btnExitClean.textContent = strings.exitClean;

    // Topbar toggles sync
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang-btn') === state.lang);
    });
    document.querySelectorAll('[data-device-btn]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-device-btn') === state.device);
    });
    els.themeIcon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    els.themeLabel.textContent = state.theme === 'dark' ? 'Light' : 'Dark';
    els.btnMsgIndex.classList.toggle('active', state.showMsgIndex);
    els.msgIndexLabel.textContent = state.showMsgIndex ? 'No On' : 'No';
    els.sbClock.textContent = GWS.state.formatNow();

    // Header & Sidebar
    els.header.innerHTML = GWS.ui.renderHeaderHtml(state, strings);
    renderSidebar(state, strings);

    // Input & Overlays copy
    els.input.placeholder = strings.placeholder;
    els.dropTitle.textContent = strings.dropTitle;
    els.dropDesc.textContent = strings.dropDesc;
    renderAttachSheet(strings);
    renderOverflowMenu(state, strings);
    updateFabIcon();

    // Handover active strip
    if (state.handoverActive) {
      els.handoverBar.classList.remove('hidden');
      els.handoverBar.innerHTML =
        '<span>' + GWS.ui.escapeHtml(strings.handoverActive) + '</span>' +
        '<button type="button" id="btnResumeAi">' + GWS.ui.escapeHtml(strings.resumeAi) + '</button>';
    } else {
      els.handoverBar.classList.add('hidden');
    }

    // Messages
    var prevRole = null;
    var agentSeq = 0;
    var html = '';
    state.messages.forEach(function (m) {
      var isGroupStart = m.kind ? true : m.role !== prevRole;
      if (m.role === 'in' && !m.kind) agentSeq += 1;
      html += GWS.ui.renderMessageHtml(m, {
        isGroupStart: isGroupStart,
        showMsgIndex: state.showMsgIndex,
        agentSeq: agentSeq,
        lang: state.lang,
        strings: strings,
        followUpOptIn: state.followUpOptIn,
      });
      prevRole = m.kind ? null : m.role;
    });
    if (state.isTyping) {
      html += GWS.ui.renderTypingHtml();
    }
    els.messagesInner.innerHTML = html;
    els.chatBody.scrollTop = els.chatBody.scrollHeight;
  }

  GWS.renderer = {
    init: function () {
      cacheEls();
      GWS.state.subscribe(render);
      render(GWS.state.get());
    },
    showToast: showToast,
    openListSheet: openListSheet,
    closeAllOverlays: closeAllOverlays,
    updateFabIcon: updateFabIcon,
    getEls: function () { return els; },
    getActiveListMsg: function () { return activeListMsg; },
  };
})(window.GWSCare = window.GWSCare || {});
