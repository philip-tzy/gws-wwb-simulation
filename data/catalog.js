/* ==========================================================================
   data/catalog.js
   Katalog Demo GWS Wellness (wund+ & Oliv+) — berlabel Draft, pending GWS approval [V-02]
   ========================================================================== */
(function (GWS) {
  'use strict';

  GWS.catalog = {
    sourceLabel: {
      id: 'Sumber: Draft KB Lokal v0.4 (menunggu verifikasi resmi GWS [V-02])',
      en: 'Source: Local Draft KB v0.4 (pending official GWS verification [V-02])',
    },
    products: {
      wund_wash: {
        sku: 'WUND-STAGE1-DEMO',
        theme: 'wound',
        brand: 'wund+ (Demo)',
        name: 'wund+ Regeneration / Cleansing Care',
        stage: {
          id: 'Tahap 1 — Luka ringan / awal [Draft SKU]',
          en: 'Stage 1 — Minor fresh wound care [Draft SKU]',
        },
        desc: {
          id: 'Informasi komposisi & klaim terdaftar menunggu konfirmasi resmi GWS Wellness [V-02]. Cocok hanya untuk demo alur tahap awal.',
          en: 'Registered ingredients and approved claims pending official GWS Wellness confirmation [V-02]. Used strictly for Stage 1 flow demo.',
        },
        url: 'https://shopee.co.id/gws-wellness?ref=gwscare-s1-demo',
      },
      wund_hydro: {
        sku: 'WUND-STAGE2-DEMO',
        theme: 'wound',
        brand: 'wund+ (Demo)',
        name: 'wund+ Recovery Care (Tahap Lanjutan)',
        stage: {
          id: 'Tahap 2 — Luka mulai menutup [Draft SKU]',
          en: 'Stage 2 — Closing / recovery stage [Draft SKU]',
        },
        desc: {
          id: 'Membantu menjaga kelembapan kulit saat proses pemulihan (draft deskripsi demo — bukan klaim medis). Cek label kemasan resmi.',
          en: 'Supports skin hydration during recovery (demo draft text — not a clinical claim). Always follow official packaging instructions.',
        },
        url: 'https://shopee.co.id/gws-wellness?ref=gwscare-s2-demo',
      },
      wund_scar: {
        sku: 'WUND-SCAR-DEMO',
        theme: 'scar',
        brand: 'wund+ (Demo)',
        name: 'wund+ Scar Care (Bekas Luka)',
        stage: {
          id: 'Tahap 3 — Luka sudah menutup / bekas luka [Draft SKU]',
          en: 'Stage 3 — Closed-healed / scar care [Draft SKU]',
        },
        desc: {
          id: 'Opsi perawatan bekas luka untuk kulit yang sudah tertutup rapat. Detail komposisi lengkap tertera pada kemasan resmi [V-02].',
          en: 'Scar care option intended for intact, closed-healed skin. Full ingredient details appear on official packaging [V-02].',
        },
        url: 'https://shopee.co.id/gws-wellness?ref=gwscare-scar-demo',
      },
      oliv_care: {
        sku: 'OLIV-INTIMATE-DEMO',
        theme: 'intimate',
        brand: 'Oliv+ (Demo)',
        name: 'Oliv+ Daily Intimate Care',
        stage: {
          id: 'Perawatan harian area intim (tanpa gejala infeksi)',
          en: 'Daily intimate care (no infection symptoms)',
        },
        desc: {
          id: 'Opsi perawatan harian non-klinis untuk kenyamanan rutin. Jika muncul nyeri, perih, atau gatal berat, segera konsultasi ke tenaga medis.',
          en: 'Non-clinical daily care option for routine comfort. If pain, burning, or severe itching occurs, consult a healthcare professional.',
        },
        url: 'https://shopee.co.id/gws-wellness?ref=gwscare-oliv-demo',
      },
    },
  };
})(window.GWSCare = window.GWSCare || {});
