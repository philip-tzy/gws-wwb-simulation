# GWS CARE+ — Modular WhatsApp Business Simulator

Prototipe **100% offline & modular** (tanpa CDN, tanpa npm, tanpa CORS `type="module"`) yang meniru tampilan **WhatsApp Business** asli (mode Mobile Android/iOS & Desktop WhatsApp Web, Light & Dark mode, ID/EN dwibahasa).

## Cara Menjalankan
1. Ekstrak folder `gws-care-plus-whatsapp-modular/`.
2. Double-click `index.html` langsung di Chrome/Edge/Firefox.
3. Klik tombol **Clean** di pojok kanan atas untuk menyembunyikan panel kontrol saat mengambil screenshot **Appendix I**.

## Struktur Modular
```text
gws-care-plus-whatsapp-modular/
├── index.html             # Shell semantik + urutan load script offline-safe
├── css/
│   ├── tokens.css         # Token warna WhatsApp Light/Dark + wallpaper doodle SVG inline
│   ├── layout.css         # Bezel mobile, layout WhatsApp Web 2 kolom, clean mode
│   ├── whatsapp.css       # Komponen otentik: header, bubble + SVG tail, ticks, typing, composer
│   └── components.css     # Interactive buttons, list sheet, product card, attach sheet, studio panel
├── data/
│   ├── config.js          # Konfigurasi global, teks UI ID/EN, flag privasi & prototype
│   ├── catalog.js         # Katalog SKU demo (wund+ / Oliv+) berlabel Draft [V-02]
│   ├── rules.js           # Rule safety red-flag (SAF-01..04), anti-halusinasi (SAF-06), preset P0
│   └── qa-data.js         # Turn 1 AI disclosure, consent gate, intake tombol, 3-part Q&A (EVD-GWS-013)
└── js/
    ├── state.js           # Single source of truth + subscriber pattern (0 PII)
    ├── whatsapp-ui.js     # Pure UI template builder khusus elemen WhatsApp asli
    ├── engine.js          # Logic orkestrasi: consent, intake, red-flag, gap log, stop/hapus, handover
    ├── renderer.js        # Menghubungkan state ke DOM WhatsApp + overlay/toast
    ├── studio.js          # Panel kanan: skenario P0, KPI (0 PII), Audit Log D4/D5, CS Inbox
    └── app.js             # Entry point & binding event (termasuk blocker paste/drag-drop foto)
```

## Catatan Penting (Sesuai Aturan Proposal)
- Seluruh aliran ditandai **"Prototype — Meta Business Agent disimulasikan secara lokal; data demo saja."**
- Rule safety ditandai **"Draft, pending GWS approval."**
- Upload foto/kamera/drag-and-drop/paste gambar diblokir di sisi klien (**0 KB tersimpan**) untuk kepatuhan Data Minimisation (**UU PDP Art. 20 / T-P0-03 / AUD-01**).
- Gunakan tombol **# No** di top bar untuk menampilkan nomor urut balasan agent (`Agent #1`, `Agent #2`, ...) saat mengambil screenshot **Figure I.4 (T-P0-08)**.
