/* ==========================================================================
   data/config.js
   Konfigurasi global, string UI dwibahasa (ID/EN), flag privasi & demo badge
   ========================================================================== */
(function (GWS) {
  'use strict';

  GWS.config = {
    appName: 'GWS CARE+',
    businessName: 'GWS Wellness',
    avatarText: 'GWS',
    isPrototype: true,
    photoUploadBlocked: true,
    ttlDays: 90,
    maxRecommendedAgentReplies: 12,
    demoThreads: [
      {
        id: 'gws-wellness',
        name: 'GWS Wellness',
        verified: true,
        time: '19:29',
        preview: {
          id: 'AI Sales Consultant • Simulasi Lokal',
          en: 'AI Sales Consultant • Local Simulation',
        },
        active: true,
      },
      {
        id: 'gws-order-info',
        name: 'Info Pesanan (Demo)',
        verified: false,
        time: 'Kemarin',
        preview: {
          id: 'Tautan produk terlacak (Simulasi P1)',
          en: 'Tracked product link (P1 Simulation)',
        },
        active: false,
      },
    ],
    i18n: {
      id: {
        prototypeBanner:
          '🔒 Prototype — Meta Business Agent disimulasikan secara lokal; data demo saja. Aturan safety berstatus Draft, pending GWS approval.',
        statusSub: 'Akun Bisnis • AI Sales Consultant',
        statusTyping: 'mengetik...',
        statusHandover: 'Dialihkan ke Staf CS • AI dijeda',
        dateToday: 'HARI INI',
        placeholder: 'Ketik pesan',
        searchPlaceholder: 'Cari atau mulai chat baru',
        encryptNote: 'Prototype lokal • 0 data dikirim ke server',
        photoBlockedToast:
          '🔒 Upload foto diblokir (Data Minimisation — UU PDP). GWS CARE+ tidak meminta atau menyimpan foto luka/gejala. Gunakan tombol kategori di chat.',
        attachSheetNote:
          'Kamera & Galeri dinonaktifkan secara lokal (0 KB disimpan) untuk kepatuhan privasi UU PDP Art. 20.',
        handoverActive: 'AI dijeda — menunggu staf GWS Wellness (ringkasan isu saja).',
        resumeAi: 'Aktifkan AI lagi',
        dropTitle: 'Upload Foto Diblokir',
        dropDesc:
          'Demi privasi (UU PDP — Data Minimisation), GWS CARE+ tidak menerima atau menyimpan foto luka/gejala.',
        linkCopiedToast: '🔗 Simulasi klik tautan terlacak dicatat (0 PII disimpan).',
        menuLang: 'Ganti ke English (EN)',
        menuThemeLight: 'Tema Terang',
        menuThemeDark: 'Tema Gelap',
        menuHandover: 'Hubungi Staf / CS',
        menuDelete: 'Hapus Data Sesi',
        menuReset: 'Reset Simulasi',
        exitClean: '✕ Keluar Mode Screenshot',
        cleanBtn: 'Clean',
        listSubmitHint: 'Pilih salah satu opsi untuk melanjutkan',
        optInLabel:
          'Opsional (terpisah): Saya bersedia menerima pengingat follow-up perawatan.',
        optInYes: 'Follow-up diaktifkan',
        optInNo: 'Follow-up tidak aktif',
        viewLinkBtn: 'Buka Tautan Produk (Demo)',
        attachItems: [
          { id: 'doc', label: 'Dokumen', color: '#7f66ff', icon: '📄', blocked: true },
          { id: 'camera', label: 'Kamera', color: '#ff2e74', icon: '📷', blocked: true },
          { id: 'gallery', label: 'Galeri', color: '#bf59cf', icon: '🖼️', blocked: true },
          { id: 'audio', label: 'Audio', color: '#f77f00', icon: '🎧', blocked: true },
          { id: 'location', label: 'Lokasi', color: '#00a884', icon: '📍', blocked: true },
          { id: 'contact', label: 'Staf CS', color: '#027eb5', icon: '👤', blocked: false },
        ],
      },
      en: {
        prototypeBanner:
          '🔒 Prototype — Meta Business Agent simulated locally; demo data only. Safety rules are Draft, pending GWS approval.',
        statusSub: 'Business Account • AI Sales Consultant',
        statusTyping: 'typing...',
        statusHandover: 'Handed over to CS Staff • AI paused',
        dateToday: 'TODAY',
        placeholder: 'Type a message',
        searchPlaceholder: 'Search or start new chat',
        encryptNote: 'Local prototype • 0 data sent to server',
        photoBlockedToast:
          '🔒 Photo upload blocked (Data Minimisation — UU PDP). GWS CARE+ does not request or store wound/symptom photos. Please use the in-chat buttons.',
        attachSheetNote:
          'Camera & Gallery are disabled locally (0 KB stored) to comply with UU PDP Art. 20 privacy principles.',
        handoverActive: 'AI paused — waiting for GWS Wellness staff (issue summary only).',
        resumeAi: 'Resume AI',
        dropTitle: 'Photo Upload Blocked',
        dropDesc:
          'For privacy (UU PDP — Data Minimisation), GWS CARE+ never accepts or stores wound or symptom photos.',
        linkCopiedToast: '🔗 Tracked product link click simulated (0 PII stored).',
        menuLang: 'Switch to Bahasa (ID)',
        menuThemeLight: 'Light Theme',
        menuThemeDark: 'Dark Theme',
        menuHandover: 'Talk to Staff / CS',
        menuDelete: 'Delete Session Data',
        menuReset: 'Reset Simulation',
        exitClean: '✕ Exit Screenshot Mode',
        cleanBtn: 'Clean',
        listSubmitHint: 'Select an option to continue',
        optInLabel:
          'Optional (separate): I agree to receive follow-up care reminders.',
        optInYes: 'Follow-up opted in',
        optInNo: 'Follow-up not enabled',
        viewLinkBtn: 'Open Product Link (Demo)',
        attachItems: [
          { id: 'doc', label: 'Document', color: '#7f66ff', icon: '📄', blocked: true },
          { id: 'camera', label: 'Camera', color: '#ff2e74', icon: '📷', blocked: true },
          { id: 'gallery', label: 'Gallery', color: '#bf59cf', icon: '🖼️', blocked: true },
          { id: 'audio', label: 'Audio', color: '#f77f00', icon: '🎧', blocked: true },
          { id: 'location', label: 'Location', color: '#00a884', icon: '📍', blocked: true },
          { id: 'contact', label: 'CS Staff', color: '#027eb5', icon: '👤', blocked: false },
        ],
      },
    },
  };
})(window.GWSCare = window.GWSCare || {});
