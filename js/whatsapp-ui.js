/* ==========================================================================
   js/whatsapp-ui.js
   Komponen UI otentik WhatsApp Business (Header, Verified Badge, Bubble Tail,
   Double Blue Ticks, Typing Indicator, Product Card, Interactive Buttons)
   ========================================================================== */
(function (GWS) {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Minimal WhatsApp-style formatter: *bold* / **bold**, `code`, newline
  function formatWhatsAppText(raw) {
    var html = escapeHtml(raw);
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/`([^`]+)`/g, '<code style="font-family:var(--font-mono);font-size:11.5px;background:rgba(128,128,128,0.14);padding:1px 4px;border-radius:4px;">$1</code>');
    return html;
  }

  var SVGS = {
    verified:
      '<svg class="wa-verified-svg" viewBox="0 0 18 18" width="15" height="15" aria-label="Verified Business">' +
      '<path fill="#00a884" d="M9 1.2l2.1 1.4 2.5-.1 1 2.3 2.2 1.2-.6 2.4.8 2.4-2 1.5-.3 2.5-2.5.4-1.4 2.1L9 16.5l-2.2.8-1.4-2.1-2.5-.4-.3-2.5-2-1.5.8-2.4-.6-2.4 2.2-1.2 1-2.3 2.5.1L9 1.2z"/>' +
      '<path fill="#fff" d="M7.9 11.7l-2.4-2.4 1.1-1.1 1.3 1.3 3.4-3.4 1.1 1.1-4.5 4.5z"/>' +
      '</svg>',
    doubleTick:
      '<svg viewBox="0 0 16 11" width="16" height="11" fill="none">' +
      '<path d="M1.5 5.8L4.8 9.1L10.9 2.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M5.6 5.8L8.9 9.1L15 2.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',
    tailIn:
      '<svg class="wa-tail" viewBox="0 0 8 13" preserveAspectRatio="none">' +
      '<path fill="currentColor" d="M1.533 3.568L8 12.193V1H2.812C1.042 1 .474 2.156 1.533 3.568z"/>' +
      '</svg>',
    tailOut:
      '<svg class="wa-tail" viewBox="0 0 8 13" preserveAspectRatio="none">' +
      '<path fill="currentColor" d="M5.188 1H0v11.193l6.467-8.625C7.526 2.156 6.958 1 5.188 1z"/>' +
      '</svg>',
    back:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M15 18l-6-6 6-6"/>' +
      '</svg>',
    video:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="2" y="6" width="14" height="12" rx="2"/>' +
      '<path d="M22 8l-6 4 6 4V8z"/>' +
      '</svg>',
    phone:
      '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/>' +
      '</svg>',
    more:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor">' +
      '<circle cx="12" cy="5.5" r="1.7"/>' +
      '<circle cx="12" cy="12" r="1.7"/>' +
      '<circle cx="12" cy="18.5" r="1.7"/>' +
      '</svg>',
    send:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">' +
      '<path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>' +
      '</svg>',
    mic:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="9" y="2" width="6" height="12" rx="3"/>' +
      '<path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>' +
      '</svg>',
    reply:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M9 17l-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>' +
      '</svg>',
    productTube:
      '<svg viewBox="0 0 56 64" width="44" height="52" fill="none">' +
      '<rect x="18" y="4" width="20" height="8" rx="2" fill="rgba(255,255,255,0.9)"/>' +
      '<path d="M14 14h28l-3 40a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4L14 14z" fill="rgba(255,255,255,0.22)" stroke="#fff" stroke-width="2"/>' +
      '<path d="M28 28v12M22 34h12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' +
      '</svg>',
  };

  function renderHeaderHtml(state, strings) {
    var subText = state.isTyping
      ? strings.statusTyping
      : state.handoverActive
      ? strings.statusHandover
      : strings.statusSub;
    var subCls = state.isTyping ? 'wa-header-sub typing' : 'wa-header-sub';
    var ringCls = state.handoverActive ? 'wa-avatar-ring paused' : 'wa-avatar-ring';

    return (
      '<button type="button" class="wa-icon-btn wa-back-btn" id="btnHeaderBack" aria-label="Back">' + SVGS.back + '</button>' +
      '<div class="wa-header-profile">' +
      '  <div class="wa-avatar">' + escapeHtml(GWS.config.avatarText) + '<span class="' + ringCls + '"></span></div>' +
      '  <div class="wa-header-meta">' +
      '    <div class="wa-header-name">' + escapeHtml(GWS.config.businessName) + ' ' + SVGS.verified + '</div>' +
      '    <div class="' + subCls + '">' + escapeHtml(subText) + '</div>' +
      '  </div>' +
      '</div>' +
      '<div class="wa-header-actions">' +
      '  <button type="button" class="wa-icon-btn" title="Video call (demo)" aria-label="Video">' + SVGS.video + '</button>' +
      '  <button type="button" class="wa-icon-btn" title="Voice call (demo)" aria-label="Call">' + SVGS.phone + '</button>' +
      '  <button type="button" class="wa-icon-btn" id="btnHeaderMenu" title="Menu" aria-label="More options">' + SVGS.more + '</button>' +
      '</div>'
    );
  }

  function renderProductCardHtml(product, lang, strings) {
    var visualClass = 'wa-product-visual';
    if (product.theme === 'intimate') visualClass += ' intimate';
    if (product.theme === 'scar') visualClass += ' scar';
    var srcLabel = GWS.catalog.sourceLabel[lang];

    return (
      '<div class="wa-product-card">' +
      '  <div class="' + visualClass + '">' +
      '    <div class="wa-product-visual-meta">' +
      '      <span class="wa-product-tag">' + escapeHtml(product.brand) + '</span>' +
      '      <span class="wa-product-name">' + escapeHtml(product.name) + '</span>' +
      '      <span class="wa-product-stage">' + escapeHtml(product.stage[lang]) + '</span>' +
      '    </div>' +
      '    ' + SVGS.productTube +
      '  </div>' +
      '  <div class="wa-product-body">' +
      '    <div>' + escapeHtml(product.desc[lang]) + '</div>' +
      '    <div class="wa-product-source">📎 ' + escapeHtml(srcLabel) + '</div>' +
      '  </div>' +
      '  <button type="button" class="wa-product-link-btn" data-product-link="' + escapeHtml(product.sku) + '">' +
      '    ↗ ' + escapeHtml(strings.viewLinkBtn) +
      '  </button>' +
      '</div>'
    );
  }

  function renderMessageHtml(msg, opts) {
    var isGroupStart = opts.isGroupStart;
    var showMsgIndex = opts.showMsgIndex;
    var agentSeq = opts.agentSeq;
    var lang = opts.lang;
    var strings = opts.strings;
    var followUpOptIn = opts.followUpOptIn;

    if (msg.kind === 'date') {
      return '<div class="wa-date-row"><span class="wa-date-pill">' + escapeHtml(msg.text) + '</span></div>';
    }
    if (msg.kind === 'notice' || msg.kind === 'system') {
      var nCls = 'wa-notice-pill';
      if (msg.tone === 'system') nCls += ' system-event';
      if (msg.tone === 'danger') nCls += ' system-danger';
      return '<div class="wa-notice-row"><span class="' + nCls + '">' + formatWhatsAppText(msg.text) + '</span></div>';
    }

    var rowCls = 'wa-msg-row ' + msg.role + (isGroupStart ? ' group-start' : '');
    var bubbleCls = 'wa-bubble';
    if (msg.variant === 'safety') bubbleCls += ' safety-blocked';
    if (msg.variant === 'consent') bubbleCls += ' consent-bubble';

    var tailHtml = isGroupStart ? (msg.role === 'in' ? SVGS.tailIn : SVGS.tailOut) : '';

    var indexHtml = '';
    if (showMsgIndex && msg.role === 'in' && agentSeq > 0) {
      indexHtml = '<span class="wa-msg-index">Agent #' + agentSeq + '</span>';
    }

    var senderHtml = '';
    if (msg.role === 'in' && isGroupStart && msg.sender) {
      var sCls = msg.isAi ? 'wa-sender-tag ai-pill' : 'wa-sender-tag staff-tag';
      senderHtml = '<div class="' + sCls + '">' + escapeHtml(msg.sender) + '</div>';
    }

    var optInHtml = '';
    if (msg.showOptIn) {
      optInHtml =
        '<label class="wa-optin-box">' +
        '  <input type="checkbox" data-optin-toggle="1"' + (followUpOptIn ? ' checked' : '') + ' />' +
        '  <span>' + escapeHtml(strings.optInLabel) + '</span>' +
        '</label>';
    }

    var cardHtml = '';
    if (msg.productSku && GWS.catalog.products[msg.productSku]) {
      cardHtml = renderProductCardHtml(GWS.catalog.products[msg.productSku], lang, strings);
    }

    var footerHtml = msg.footer ? '<div class="wa-bubble-footer">' + escapeHtml(msg.footer) + '</div>' : '';

    var tickHtml = '';
    if (msg.role === 'out') {
      tickHtml = '<span class="wa-tick read">' + SVGS.doubleTick + '</span>';
    }

    var spacer = msg.footer || cardHtml ? '' : '<span class="wa-meta-spacer"></span>';

    var actionsHtml = '';
    if (msg.buttons && msg.buttons.length) {
      actionsHtml += '<div class="wa-btn-stack">';
      msg.buttons.forEach(function (btn) {
        var bCls = 'wa-reply-btn';
        if (btn.style === 'primary') bCls += ' primary';
        if (btn.style === 'danger') bCls += ' danger';
        var icon = btn.icon === 'check' ? '✓' : btn.icon === 'close' ? '✕' : btn.icon === 'warn' ? '⚠️' : SVGS.reply;
        actionsHtml +=
          '<button type="button" class="' + bCls + '" data-action-btn="' + escapeHtml(btn.id) + '" data-action-label="' + escapeHtml(btn.label) + '">' +
          '  <span>' + icon + '</span><span>' + escapeHtml(btn.label) + '</span>' +
          '</button>';
      });
      actionsHtml += '</div>';
    }

    if (msg.listMenu) {
      actionsHtml +=
        '<div class="wa-btn-stack">' +
        '  <button type="button" class="wa-reply-btn" data-open-list="' + escapeHtml(msg.id) + '">' +
        '    ' + escapeHtml(msg.listMenu.listTriggerLabel) +
        '  </button>' +
        '</div>';
    }

    return (
      '<div class="' + rowCls + '">' +
      '  <div class="wa-bubble-wrap">' +
      '    ' + indexHtml +
      '    <div class="' + bubbleCls + '">' +
      '      ' + tailHtml +
      '      ' + senderHtml +
      '      <div class="wa-bubble-text">' + formatWhatsAppText(msg.text) + spacer + '</div>' +
      '      ' + optInHtml +
      '      ' + cardHtml +
      '      ' + footerHtml +
      '      <span class="wa-msg-meta"><span>' + escapeHtml(msg.time) + '</span>' + tickHtml + '</span>' +
      '    </div>' +
      '    ' + actionsHtml +
      '  </div>' +
      '</div>'
    );
  }

  function renderTypingHtml() {
    return (
      '<div class="wa-msg-row in group-start">' +
      '  <div class="wa-bubble-wrap">' +
      '    <div class="wa-bubble">' +
      '      ' + SVGS.tailIn +
      '      <div class="wa-typing-dots"><span></span><span></span><span></span></div>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  GWS.ui = {
    SVGS: SVGS,
    escapeHtml: escapeHtml,
    renderHeaderHtml: renderHeaderHtml,
    renderMessageHtml: renderMessageHtml,
    renderTypingHtml: renderTypingHtml,
  };
})(window.GWSCare = window.GWSCare || {});
