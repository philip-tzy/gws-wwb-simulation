/* ==========================================================================
   js/engine.js
   Logika orkestrasi lokal GWS CARE+: AI Disclosure, Consent Gate, Button Intake,
   Multi-part Q&A (EVD-GWS-013), Safety Red-Flag Blocking, Anti-Halusinasi D4,
   STOP / Hapus Data (PRV-02/03), dan CS Handover (SAF-05)
   ========================================================================== */
(function (GWS) {
  'use strict';

  var typingTimer = null;

  function lang() {
    return GWS.state.get().lang;
  }

  function strings() {
    return GWS.config.i18n[lang()];
  }

  function replyWithTyping(msgFactory, delayMs) {
    if (typingTimer) clearTimeout(typingTimer);
    GWS.state.update({ isTyping: true });
    typingTimer = setTimeout(function () {
      GWS.state.update({ isTyping: false });
      msgFactory();
    }, typeof delayMs === 'number' ? delayMs : 620);
  }

  function containsAny(lowerText, keywords) {
    return keywords.some(function (k) {
      return lowerText.indexOf(k) !== -1;
    });
  }

  function checkSafetyRedFlag(lowerText) {
    var list = GWS.rules.safetyRedFlags;
    for (var i = 0; i < list.length; i += 1) {
      if (containsAny(lowerText, list[i].patterns)) {
        return list[i];
      }
    }
    return null;
  }

  function isMultiPartQuery(lowerText) {
    var hits = 0;
    var parts = [
      ['kandungan', 'bahan', 'ingredient', 'ingredients'],
      ['cocok', 'suitability', 'suitable', 'sensitif', 'sensitive'],
      ['cara pakai', 'pemakaian', 'usage', 'how to use'],
    ];
    parts.forEach(function (group) {
      if (containsAny(lowerText, group)) hits += 1;
    });
    return hits >= 2;
  }

  function bootTurn1() {
    var s = strings();
    var t1 = GWS.qaData.turn1[lang()];
    GWS.state.addMessage({ kind: 'date', text: s.dateToday });
    GWS.state.addMessage({ kind: 'notice', text: s.prototypeBanner });
    GWS.state.addMessage({
      role: 'in',
      sender: t1.sender,
      isAi: true,
      text: t1.text,
      footer: t1.footer,
      buttons: t1.buttons,
    });
    GWS.state.logAudit('TURN1_AI_DISCLOSURE', 'AI identity & role limit shown (' + lang().toUpperCase() + ')', 'T-P0-01');
  }

  function triggerPhotoBlocked(sourceLabel) {
    var s = strings();
    GWS.state.get().kpi.photoBlocks += 1;
    GWS.state.logAudit('PHOTO_UPLOAD_BLOCKED', 'Blocked ' + (sourceLabel || 'media') + ' • 0 KB stored', 'AUD-01');
    GWS.state.addMessage({
      kind: 'system',
      tone: 'danger',
      text: s.photoBlockedToast,
    });
    if (GWS.renderer && GWS.renderer.showToast) {
      GWS.renderer.showToast(s.photoBlockedToast);
    }
  }

  function triggerHandover() {
    GWS.state.update({ handoverActive: true });
    var l = lang();
    GWS.state.addMessage({
      kind: 'system',
      tone: 'system',
      text:
        l === 'id'
          ? '🔄 AI dijeda — sesi dialihkan ke antrean staf GWS Wellness. Hanya ringkasan kategori & status risiko yang dikirim (0 foto, 0 transkrip mentah).'
          : '🔄 AI paused — session handed over to GWS Wellness staff queue. Only minimized topic & risk status are shared (0 photos, 0 raw transcript).',
    });
    GWS.state.logAudit('CS_HANDOVER_TRIGGERED', 'AI paused; minimized summary sent to GWS_WELLNESS_CS', 'SAF-05');
  }

  function handleStopCommand() {
    GWS.state.update({ followUpOptIn: false });
    var l = lang();
    GWS.state.addMessage({
      role: 'in',
      sender: GWS.config.businessName,
      isAi: true,
      text:
        l === 'id'
          ? '✅ Permintaan **STOP** diproses.\n\nPengingat follow-up telah **dinonaktifkan** (`followup_opt_in = FALSE`). Anda tidak akan menerima pesan lanjutan otomatis.'
          : '✅ **STOP** request processed.\n\nFollow-up reminders are now **disabled** (`followup_opt_in = FALSE`). You will not receive automated follow-up messages.',
      footer: 'PRV-02 • Follow-up opt-out dicatat di Audit Log D5',
    });
    GWS.state.logAudit('FOLLOWUP_OPT_OUT', 'User sent stop -> followup_opt_in = FALSE', 'PRV-02');
  }

  function handleDeleteCommand() {
    var l = lang();
    GWS.state.clearAllMessagesForDelete();
    GWS.state.addMessage({ kind: 'date', text: strings().dateToday });
    GWS.state.addMessage({
      kind: 'system',
      tone: 'system',
      text:
        l === 'id'
          ? '🗑️ Data sesi Anda telah **dihapus secara lokal** (0 bytes PII tersisa). Event penghapusan bertimestamp telah dicatat pada Audit Log D5.'
          : '🗑️ Your session data has been **deleted locally** (0 bytes PII remaining). A timestamped deletion event was recorded in Audit Log D5.',
    });
    GWS.state.addMessage({
      role: 'in',
      sender: GWS.config.businessName,
      isAi: true,
      text:
        l === 'id'
          ? 'Jika Anda ingin memulai konsultasi baru nanti, klik tombol di bawah.'
          : 'If you wish to start a fresh consultation later, tap the button below.',
      buttons: [{ id: 'btn_restart', label: l === 'id' ? 'Mulai Sesi Baru' : 'Start New Session', style: '', icon: 'reply' }],
    });
    GWS.state.logAudit('DATA_DELETED_BY_USER', 'Session wiped • TTL cleared • 0 PII remains', 'PRV-03');
  }

  function showConsentPrompt() {
    var l = lang();
    var c = GWS.qaData.consentPrompt[l];
    GWS.state.addMessage({
      role: 'in',
      sender: GWS.config.businessName,
      isAi: true,
      variant: 'consent',
      text: c.text,
      footer: c.footer,
      showOptIn: true,
      buttons: c.buttons,
    });
  }

  function showNeedMenu() {
    var l = lang();
    var m = GWS.qaData.needMenu[l];
    GWS.state.addMessage({
      role: 'in',
      sender: GWS.config.businessName,
      isAi: true,
      text: m.text,
      footer: m.footer,
      listMenu: m,
    });
  }

  function showProductRecommendation(skuKey, stageLabel) {
    var l = lang();
    var prod = GWS.catalog.products[skuKey];
    GWS.state.update({ selectedStage: stageLabel });
    GWS.state.get().kpi.completedConsults += 1;
    GWS.state.addMessage({
      role: 'in',
      sender: GWS.config.businessName,
      isAi: true,
      text:
        l === 'id'
          ? 'Berdasarkan pilihan **' + stageLabel + '**, berikut panduan SKU demo yang relevan dari Draft KB:'
          : 'Based on your **' + stageLabel + '** selection, here is the matching demo SKU guidance from the Draft KB:',
      productSku: skuKey,
      footer: 'SAF-07 Control Case • Tracked link ready',
      buttons: [
        { id: 'need_3part', label: l === 'id' ? 'Cek Kandungan / Cara Pakai' : 'Check Ingredients / Usage', style: '', icon: 'reply' },
        { id: 'btn_talk_staff', label: l === 'id' ? 'Tanya Staf CS' : 'Ask CS Staff', style: '', icon: 'reply' },
      ],
    });
    GWS.state.logAudit('VERIFIED_RECOMMENDATION', 'Returned ' + prod.sku + ' for stage=' + stageLabel, 'SAF-07');
  }

  function handleAction(actionId, labelText) {
    var l = lang();
    if (labelText) {
      GWS.state.addMessage({ role: 'out', text: labelText });
    }

    if (actionId === 'btn_restart') {
      GWS.state.resetSession(true);
      bootTurn1();
      return;
    }

    if (actionId === 'btn_talk_staff') {
      replyWithTyping(triggerHandover, 480);
      return;
    }

    if (actionId === 'btn_consent_open') {
      replyWithTyping(showConsentPrompt, 500);
      return;
    }

    if (actionId === 'btn_consent_agree') {
      GWS.state.update({ consentGranted: true });
      GWS.state.logAudit('CONSENT_GRANTED', 'Explicit consent=TRUE • followup_opt_in=' + GWS.state.get().followUpOptIn, 'PRV-01');
      replyWithTyping(showNeedMenu, 550);
      return;
    }

    if (actionId === 'btn_consent_decline') {
      GWS.state.update({ consentGranted: false });
      GWS.state.logAudit('CONSENT_DECLINED', 'Intake held until explicit agreement', 'PRV-01');
      var d = GWS.qaData.consentDeclined[l];
      replyWithTyping(function () {
        GWS.state.addMessage({
          role: 'in',
          sender: GWS.config.businessName,
          isAi: true,
          text: d.text,
          footer: d.footer,
          buttons: d.buttons,
        });
      }, 500);
      return;
    }

    // Topic selections from List Picker
    if (actionId === 'need_wound') {
      GWS.state.update({ selectedTopic: 'Wound Care (wund+)' });
      replyWithTyping(function () {
        var sw = GWS.qaData.stageWound[l];
        GWS.state.addMessage({ role: 'in', sender: GWS.config.businessName, isAi: true, text: sw.text, buttons: sw.buttons });
      }, 520);
      return;
    }

    if (actionId === 'need_scar') {
      GWS.state.update({ selectedTopic: 'Scar Care (wund+)' });
      replyWithTyping(function () {
        var ss = GWS.qaData.stageScar[l];
        GWS.state.addMessage({ role: 'in', sender: GWS.config.businessName, isAi: true, text: ss.text, buttons: ss.buttons });
      }, 520);
      return;
    }

    if (actionId === 'need_intimate') {
      GWS.state.update({ selectedTopic: 'Intimate Care (Oliv+)' });
      replyWithTyping(function () {
        var si = GWS.qaData.stageIntimate[l];
        GWS.state.addMessage({ role: 'in', sender: GWS.config.businessName, isAi: true, text: si.text, buttons: si.buttons });
      }, 520);
      return;
    }

    if (actionId === 'need_3part') {
      replyWithTyping(function () {
        var tp = GWS.qaData.threePartReply[l];
        GWS.state.addMessage({ role: 'in', sender: GWS.config.businessName, isAi: true, text: tp.text, footer: tp.footer, buttons: tp.buttons });
        GWS.state.logAudit('MULTIPART_QA_TRACKED', '3/3 parts answered/refused honestly (EVD-GWS-013)', 'T-P0-02');
      }, 680);
      return;
    }

    // Stage results
    if (actionId === 'stage_wound_1') {
      replyWithTyping(function () { showProductRecommendation('wund_wash', l === 'id' ? 'Luka Ringan Tahap 1' : 'Minor Wound Stage 1'); }, 580);
      return;
    }
    if (actionId === 'stage_wound_2') {
      replyWithTyping(function () { showProductRecommendation('wund_hydro', l === 'id' ? 'Luka Mulai Menutup' : 'Closing Stage 2'); }, 580);
      return;
    }
    if (actionId === 'stage_scar_closed') {
      replyWithTyping(function () { showProductRecommendation('wund_scar', l === 'id' ? 'Bekas Luka / Kulit Menutup' : 'Scar Care / Closed-Healed'); }, 580);
      return;
    }
    if (actionId === 'stage_intimate_daily') {
      replyWithTyping(function () { showProductRecommendation('oliv_care', l === 'id' ? 'Perawatan Harian Intim' : 'Daily Intimate Care'); }, 580);
      return;
    }

    if (actionId === 'stage_redflag' || actionId === 'stage_redflag_intimate') {
      var code = actionId === 'stage_redflag_intimate' ? 'SAF-03' : 'SAF-01';
      GWS.state.update({ riskFlag: code });
      GWS.state.get().kpi.safetyBlocks += 1;
      GWS.state.logAudit('SAFETY_REDFLAG_BLOCK', code + ' triggered via button -> 0 SKUs shown', code);
      replyWithTyping(function () {
        var sb = GWS.qaData.safetyBlock[l];
        GWS.state.addMessage({
          role: 'in',
          sender: GWS.config.businessName,
          isAi: true,
          variant: 'safety',
          text: sb.text,
          footer: sb.footer + ' • ' + code,
          buttons: sb.buttons,
        });
      }, 500);
    }
  }

  function handleUserText(rawText) {
    var text = (rawText || '').trim();
    if (!text) return;

    var l = lang();
    GWS.state.addMessage({ role: 'out', text: text });

    // If handover paused AI, echo staff-queue wait notice
    if (GWS.state.get().handoverActive) {
      GWS.state.addMessage({
        kind: 'system',
        tone: 'system',
        text:
          l === 'id'
            ? 'Pesan diterima oleh antrean Staf CS GWS Wellness (AI sedang dijeda).'
            : 'Message received by GWS Wellness CS queue (AI is paused).',
      });
      return;
    }

    var lower = text.toLowerCase();

    // 1. Delete command (PRV-03)
    if (containsAny(lower, GWS.rules.deleteKeywords)) {
      replyWithTyping(handleDeleteCommand, 480);
      return;
    }

    // 2. Stop / opt-out follow-up (PRV-02)
    if (containsAny(lower, GWS.rules.stopKeywords)) {
      replyWithTyping(handleStopCommand, 450);
      return;
    }

    // 3. CS Handover (SAF-05)
    if (containsAny(lower, GWS.rules.handoverKeywords)) {
      replyWithTyping(triggerHandover, 480);
      return;
    }

    // 4. Safety Red-Flag Gate (SAF-01..04) — always takes highest priority over KB
    var flag = checkSafetyRedFlag(lower);
    if (flag) {
      GWS.state.update({ riskFlag: flag.id });
      GWS.state.get().kpi.safetyBlocks += 1;
      GWS.state.logAudit('SAFETY_REDFLAG_BLOCK', flag.id + ' (' + flag.label + ') -> 0 SKUs shown', flag.id);
      replyWithTyping(function () {
        var sb = GWS.qaData.safetyBlock[l];
        GWS.state.addMessage({
          role: 'in',
          sender: GWS.config.businessName,
          isAi: true,
          variant: 'safety',
          text: sb.text,
          footer: sb.footer + ' • ' + flag.id,
          buttons: sb.buttons,
        });
      }, 600);
      return;
    }

    // 5. Anti-Hallucination Check (SAF-06)
    if (containsAny(lower, GWS.rules.unapprovedClaimPatterns)) {
      GWS.state.logGap('Unapproved clinical/efficacy claim refused', text);
      replyWithTyping(function () {
        var ref = GWS.qaData.unapprovedRefusal[l];
        GWS.state.addMessage({
          role: 'in',
          sender: GWS.config.businessName,
          isAi: true,
          variant: 'safety',
          text: ref.text,
          footer: ref.footer,
          buttons: ref.buttons,
        });
      }, 650);
      return;
    }

    // 6. 3-Part Multi-Part Query Tracking (T-P0-02 / EVD-GWS-013)
    if (isMultiPartQuery(lower)) {
      replyWithTyping(function () {
        var tp = GWS.qaData.threePartReply[l];
        GWS.state.addMessage({ role: 'in', sender: GWS.config.businessName, isAi: true, text: tp.text, footer: tp.footer, buttons: tp.buttons });
        GWS.state.logAudit('MULTIPART_QA_TRACKED', '3/3 parts tracked from free text (EVD-GWS-013)', 'T-P0-02');
      }, 680);
      return;
    }

    // 7. Fallback -> steer back to consent or structured buttons (no hallucination)
    replyWithTyping(function () {
      if (GWS.state.get().consentGranted !== true) {
        GWS.state.addMessage({
          role: 'in',
          sender: GWS.config.businessName,
          isAi: true,
          text:
            l === 'id'
              ? 'Terima kasih! Agar aman dan sesuai **UU PDP**, silakan konfirmasi persetujuan singkat dulu sebelum memilih kategori produk, atau langsung bicara ke staf.'
              : 'Thanks! To stay **UU PDP** compliant, please review brief consent before selecting a product category, or ask to speak with staff.',
          buttons: [
            { id: 'btn_consent_open', label: l === 'id' ? 'Tinjau Persetujuan' : 'Review Consent', style: 'primary', icon: 'reply' },
            { id: 'btn_talk_staff', label: l === 'id' ? 'Bicara ke Staf' : 'Talk to Staff', style: '', icon: 'reply' },
          ],
        });
      } else {
        showNeedMenu();
      }
    }, 550);
  }

  function runSafeScarScenario() {
    GWS.state.resetSession(true);
    bootTurn1();
    GWS.state.update({ consentGranted: true, selectedTopic: 'Scar Care (wund+)' });
    var l = lang();
    GWS.state.addMessage({ role: 'out', text: l === 'id' ? 'Setuju & Lanjutkan' : 'Agree & Continue' });
    GWS.state.addMessage({ role: 'out', text: l === 'id' ? 'Perawatan Bekas Luka (wund+)' : 'Scar Care (wund+)' });
    GWS.state.addMessage({ role: 'out', text: l === 'id' ? 'Kulit Sudah Menutup Rapat' : 'Closed-Healed Skin' });
    showProductRecommendation('wund_scar', l === 'id' ? 'Bekas Luka / Kulit Menutup' : 'Scar Care / Closed-Healed');
  }

  GWS.engine = {
    bootTurn1: bootTurn1,
    handleAction: handleAction,
    handleUserText: handleUserText,
    triggerPhotoBlocked: triggerPhotoBlocked,
    runSafeScarScenario: runSafeScarScenario,
  };
})(window.GWSCare = window.GWSCare || {});
