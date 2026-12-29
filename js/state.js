/* ==========================================================================
   js/state.js
   Store terpusat dengan pola subscriber (single source of truth, 0 PII)
   ========================================================================== */
(function (GWS) {
  'use strict';

  var listeners = [];

  function formatNow() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return hh + ':' + mm;
  }

  function isoNow() {
    return new Date().toISOString();
  }

  function initialState() {
    return {
      lang: 'id',
      theme: 'light',
      device: 'mobile',
      showMsgIndex: false,
      cleanMode: false,
      activeTab: 'scenarios',
      isTyping: false,

      // Session privacy & consultation flags (NO name, NO phone, NO photo bytes, NO raw transcript in KPI/Inbox)
      sessionId: 'SES-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
      consentGranted: null, // null | true | false
      followUpOptIn: false,
      handoverActive: false,
      selectedTopic: null,
      selectedStage: null,
      riskFlag: 'NONE',
      dataDeleted: false,

      // Messages rendered inside chat simulator
      messages: [],

      // Aggregate KPI (0 PII — safe for GWS_MANAGEMENT)
      kpi: {
        sessionsStarted: 1,
        completedConsults: 0,
        agentReplies: 0,
        photoBlocks: 0,
        safetyBlocks: 0,
        gapLogs: 0,
        trackedLinkClicks: 0,
        deletionsExecuted: 0,
      },

      // Simulated DB D4 (Knowledge Gap Log) & D5 (Audit Log)
      gapLog: [],
      auditLog: [],
    };
  }

  var state = initialState();

  function notify() {
    listeners.forEach(function (fn) {
      fn(state);
    });
  }

  GWS.state = {
    get: function () {
      return state;
    },
    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (item) { return item !== fn; });
      };
    },
    formatNow: formatNow,
    update: function (patch) {
      Object.keys(patch).forEach(function (k) {
        state[k] = patch[k];
      });
      notify();
    },
    addMessage: function (msg) {
      var time = msg.time || formatNow();
      var fullMsg = Object.assign({
        id: 'm-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        time: time,
        status: msg.role === 'out' ? 'read' : null,
      }, msg);
      state.messages.push(fullMsg);
      if (fullMsg.role === 'in' && fullMsg.kind !== 'system') {
        state.kpi.agentReplies += 1;
      }
      notify();
      return fullMsg;
    },
    logAudit: function (eventType, detail, code) {
      state.auditLog.unshift({
        ts: isoNow(),
        session: state.sessionId,
        code: code || 'AUD',
        event: eventType,
        detail: detail,
        piiBytes: 0,
      });
      notify();
    },
    logGap: function (reason, querySummary) {
      state.kpi.gapLogs += 1;
      state.gapLog.unshift({
        ts: isoNow(),
        code: 'SAF-06',
        reason: reason,
        category: state.selectedTopic || 'general',
        summary: querySummary.slice(0, 80),
        status: 'DRAFT_REVIEW',
      });
      this.logAudit('KNOWLEDGE_GAP_LOGGED', reason, 'D4-GAP');
    },
    resetSession: function (keepPrefs) {
      var lang = state.lang;
      var theme = state.theme;
      var device = state.device;
      var showMsgIndex = state.showMsgIndex;
      var activeTab = state.activeTab;
      var prevSessions = state.kpi.sessionsStarted;
      state = initialState();
      if (keepPrefs) {
        state.lang = lang;
        state.theme = theme;
        state.device = device;
        state.showMsgIndex = showMsgIndex;
        state.activeTab = activeTab;
        state.kpi.sessionsStarted = prevSessions + 1;
      }
      notify();
    },
    clearAllMessagesForDelete: function () {
      state.messages = [];
      state.consentGranted = null;
      state.followUpOptIn = false;
      state.selectedTopic = null;
      state.selectedStage = null;
      state.riskFlag = 'NONE';
      state.dataDeleted = true;
      state.kpi.deletionsExecuted += 1;
      notify();
    },
    notify: notify,
  };
})(window.GWSCare = window.GWSCare || {});
