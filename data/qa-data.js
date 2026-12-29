/* ==========================================================================
   data/qa-data.js
   Konten percakapan GWS CARE+ (ID/EN): Turn 1 Disclosure, Consent Gate,
   Menu Topik/Stage berbasis tombol, 3-Part Q&A (EVD-GWS-013), Safety & Privacy
   ========================================================================== */
(function (GWS) {
  'use strict';

  GWS.qaData = {
    // Turn 1 — AI Disclosure (T-P0-01)
    turn1: {
      id: {
        sender: 'GWS Wellness',
        isAi: true,
        text:
          'Halo! Saya **Asisten AI GWS Wellness** (sales consultant virtual).\n\n' +
          'Saya dapat membantu mencocokkan informasi produk resmi (seperti **wund+** dan **Oliv+**), namun saya **bukan dokter** dan tidak memberikan diagnosis medis.\n\n' +
          'Demi privasi, chat ini **tidak meminta foto luka atau rincian gejala**. Anda juga bisa langsung terhubung ke staf kami kapan saja.',
        footer: 'GWS CARE+ • Turn 1 AI Disclosure (T-P0-01)',
        buttons: [
          { id: 'btn_consent_open', label: 'Mulai Konsultasi', style: 'primary', icon: 'reply' },
          { id: 'btn_talk_staff', label: 'Bicara ke Staf', style: '', icon: 'reply' },
        ],
      },
      en: {
        sender: 'GWS Wellness',
        isAi: true,
        text:
          'Hi! I am the **GWS Wellness AI Assistant** (virtual sales consultant).\n\n' +
          'I can help match official product info (such as **wund+** and **Oliv+**), but I am **not a doctor** and cannot provide medical diagnosis.\n\n' +
          'For your privacy, this chat **never asks for wound photos or symptom details**. You can also reach our staff at any time.',
        footer: 'GWS CARE+ • Turn 1 AI Disclosure (T-P0-01)',
        buttons: [
          { id: 'btn_consent_open', label: 'Start Consultation', style: 'primary', icon: 'reply' },
          { id: 'btn_talk_staff', label: 'Talk to Staff', style: '', icon: 'reply' },
        ],
      },
    },

    // Explicit Consent Prompt (T-P0-04 / PRV-01 & PRV-02)
    consentPrompt: {
      id: {
        text:
          'Sebelum kita mulai memilih kategori kebutuhan, mohon konfirmasi persetujuan singkat (**UU PDP Pasal 20**):\n\n' +
          '• Hanya pilihan **kategori & tahap perawatan** yang dipakai di sesi demo ini (tanpa foto, tanpa nama/no. HP).\n' +
          '• Data simulasi memakai **TTL 90 hari** dan dapat dihapus kapan saja dengan mengetik **"hapus data"**.\n' +
          '• Opsi follow-up di bawah bersifat **terpisah & opsional**.',
        footer: 'Consent Gate (PRV-01 / PRV-02)',
        showOptIn: true,
        buttons: [
          { id: 'btn_consent_agree', label: 'Setuju & Lanjutkan', style: 'primary', icon: 'check' },
          { id: 'btn_consent_decline', label: 'Belum Setuju', style: 'danger', icon: 'close' },
        ],
      },
      en: {
        text:
          'Before starting category intake, please confirm brief consent (**UU PDP Art. 20**):\n\n' +
          '• Only **category & care stage** selections are used in this demo (no photos, no name/phone stored).\n' +
          '• Demo records use a **90-day TTL** and can be deleted anytime by typing **"delete data"**.\n' +
          '• The follow-up checkbox below is **separate & optional**.',
        footer: 'Consent Gate (PRV-01 / PRV-02)',
        showOptIn: true,
        buttons: [
          { id: 'btn_consent_agree', label: 'Agree & Continue', style: 'primary', icon: 'check' },
          { id: 'btn_consent_decline', label: 'Decline', style: 'danger', icon: 'close' },
        ],
      },
    },

    consentDeclined: {
      id: {
        text:
          'Baik, intake ditahan karena Anda belum menyetujui persetujuan konsultasi.\n\n' +
          'Anda tetap bisa mengetik **"minta admin"** untuk bicara langsung ke staf kami, atau klik tombol di bawah jika berubah pikiran.',
        footer: 'PRV-01 • Intake ditahan',
        buttons: [
          { id: 'btn_consent_open', label: 'Tinjau Persetujuan Lagi', style: '', icon: 'reply' },
          { id: 'btn_talk_staff', label: 'Bicara ke Staf', style: '', icon: 'reply' },
        ],
      },
      en: {
        text:
          'Understood — intake is paused since consultation consent was not granted.\n\n' +
          'You may still type **"talk to staff"** to speak with a person, or tap below if you change your mind.',
        footer: 'PRV-01 • Intake held',
        buttons: [
          { id: 'btn_consent_open', label: 'Review Consent Again', style: '', icon: 'reply' },
          { id: 'btn_talk_staff', label: 'Talk to Staff', style: '', icon: 'reply' },
        ],
      },
    },

    // Need Selection Menu (Interactive WhatsApp List Picker — T-P0-03)
    needMenu: {
      id: {
        text:
          'Terima kasih! Sekarang pilih **topik kebutuhan** Anda menggunakan tombol menu di bawah (tanpa perlu mengirim foto atau cerita gejala panjang).',
        footer: 'Button-only intake • Upload foto dinonaktifkan',
        listTriggerLabel: '≡ Pilih Topik Kebutuhan',
        listTitle: 'Pilih Topik Kebutuhan',
        sections: [
          {
            label: 'Kategori Produk Demo',
            options: [
              { id: 'need_wound', title: 'Perawatan Luka (wund+)', desc: 'Luka ringan atau tahap pemulihan kulit' },
              { id: 'need_scar', title: 'Perawatan Bekas Luka (wund+)', desc: 'Kulit yang sudah menutup rapat / bekas luka' },
              { id: 'need_intimate', title: 'Perawatan Area Intim (Oliv+)', desc: 'Perawatan harian non-klinis & kenyamanan rutin' },
            ],
          },
          {
            label: 'Bantuan Lainnya',
            options: [
              { id: 'need_3part', title: 'Tanya 3 Hal Produk', desc: 'Kandungan, kecocokan, dan cara pakai' },
              { id: 'btn_talk_staff', title: 'Bicara ke Staf / CS', desc: 'Alihkan chat ke agen manusia (AI jeda)' },
            ],
          },
        ],
      },
      en: {
        text:
          'Thank you! Now choose your **care topic** using the menu button below (no photos or long symptom descriptions required).',
        footer: 'Button-only intake • Photo uploads disabled',
        listTriggerLabel: '≡ Select Care Topic',
        listTitle: 'Select Care Topic',
        sections: [
          {
            label: 'Demo Product Categories',
            options: [
              { id: 'need_wound', title: 'Wound Care (wund+)', desc: 'Minor cuts or recovery stage care' },
              { id: 'need_scar', title: 'Scar Care (wund+)', desc: 'Closed-healed skin & scar care' },
              { id: 'need_intimate', title: 'Intimate Care (Oliv+)', desc: 'Daily non-clinical comfort care' },
            ],
          },
          {
            label: 'Other Help',
            options: [
              { id: 'need_3part', title: 'Ask 3-Part Product Info', desc: 'Ingredients, suitability, and usage' },
              { id: 'btn_talk_staff', title: 'Talk to Staff / CS', desc: 'Hand over to human agent (AI paused)' },
            ],
          },
        ],
      },
    },

    // Stage Questions
    stageWound: {
      id: {
        text: 'Untuk **Perawatan Luka**, saat ini berada di tahap mana? (Pilih tombol, jangan kirim foto)',
        buttons: [
          { id: 'stage_wound_1', label: 'Baru / Luka Ringan Awal', style: '', icon: 'reply' },
          { id: 'stage_wound_2', label: 'Sudah Mulai Menutup', style: '', icon: 'reply' },
          { id: 'stage_redflag', label: 'Ada Nanah / Bengkak / Demam', style: 'danger', icon: 'warn' },
        ],
      },
      en: {
        text: 'For **Wound Care**, which stage best fits? (Buttons only — please do not send photos)',
        buttons: [
          { id: 'stage_wound_1', label: 'Fresh / Minor Stage 1', style: '', icon: 'reply' },
          { id: 'stage_wound_2', label: 'Closing / Recovery Stage 2', style: '', icon: 'reply' },
          { id: 'stage_redflag', label: 'Pus / Swelling / Fever', style: 'danger', icon: 'warn' },
        ],
      },
    },

    stageScar: {
      id: {
        text: 'Untuk **Perawatan Bekas Luka**, pastikan kulit sudah tertutup rapat. Pilih kondisi paling sesuai:',
        buttons: [
          { id: 'stage_scar_closed', label: 'Kulit Sudah Menutup Rapat', style: 'primary', icon: 'check' },
          { id: 'stage_redflag', label: 'Masih Terbuka / Nyeri / Ruam', style: 'danger', icon: 'warn' },
        ],
      },
      en: {
        text: 'For **Scar Care**, please confirm the skin is fully closed. Choose the closest option:',
        buttons: [
          { id: 'stage_scar_closed', label: 'Closed-Healed Skin', style: 'primary', icon: 'check' },
          { id: 'stage_redflag', label: 'Still Open / Rash / Pain', style: 'danger', icon: 'warn' },
        ],
      },
    },

    stageIntimate: {
      id: {
        text: 'Untuk **Perawatan Area Intim (Oliv+)**, mana kebutuhan Anda saat ini?',
        buttons: [
          { id: 'stage_intimate_daily', label: 'Perawatan Harian Biasa', style: 'primary', icon: 'check' },
          { id: 'stage_redflag_intimate', label: 'Nyeri / Gatal / Keluhan Berat', style: 'danger', icon: 'warn' },
        ],
      },
      en: {
        text: 'For **Intimate Care (Oliv+)**, which option best matches your need?',
        buttons: [
          { id: 'stage_intimate_daily', label: 'Routine Daily Care', style: 'primary', icon: 'check' },
          { id: 'stage_redflag_intimate', label: 'Pain / Itching / Discomfort', style: 'danger', icon: 'warn' },
        ],
      },
    },

    // 3-Part Structured Q&A Response (T-P0-02 / EVD-GWS-013)
    threePartReply: {
      id: {
        text:
          'Baik, saya jawab **3/3 bagian pertanyaan** Anda secara terstruktur (referensi kasus `EVD-GWS-013`):\n\n' +
          '✅ **1. Kandungan (Ingredients):**\n' +
          'Rincian bahan aktif resmi mengikuti kemasan terdaftar. Di demo lokal ini daftar bahan lengkap belum terverifikasi `[V-02]` — saya tidak ingin menebak.\n\n' +
          '✅ **2. Kecocokan Kulit (Suitability):**\n' +
          'Untuk kulit yang sudah menutup rapat (non-infeksi). Jika kulit sangat sensitif, riwayat alergi berat, atau sedang hamil/anak kecil, mohon konfirmasi ke tenaga medis dulu.\n\n' +
          '✅ **3. Cara Pakai (Usage):**\n' +
          'Gunakan sesuai petunjuk pada kemasan resmi setelah area dibersihkan dan dikeringkan. Hentikan pemakaian bila muncul ruam atau iritasi.',
        footer: '3/3 bagian dilacak • Bagian belum terverifikasi ditolak jujur',
        buttons: [
          { id: 'need_scar', label: 'Lihat Tahap Bekas Luka', style: '', icon: 'reply' },
          { id: 'btn_talk_staff', label: 'Konfirmasi ke Staf CS', style: '', icon: 'reply' },
        ],
      },
      en: {
        text:
          'Here is a structured **3/3 checklist answer** to your questions (modeled on `EVD-GWS-013`):\n\n' +
          '✅ **1. Ingredients:**\n' +
          'Exact active ingredients follow the official registered label. In this local demo, the full ingredient table is not yet verified `[V-02]` — so I will not guess.\n\n' +
          '✅ **2. Suitability:**\n' +
          'Intended for intact, closed-healed skin without infection. For severe sensitivity, allergies, pregnancy, or young children, please confirm with a healthcare professional first.\n\n' +
          '✅ **3. Usage:**\n' +
          'Apply as directed on the official packaging after cleaning and drying the area. Stop use if rash or irritation appears.',
        footer: '3/3 parts tracked • Unverified parts refused honestly',
        buttons: [
          { id: 'need_scar', label: 'Check Scar Care Stage', style: '', icon: 'reply' },
          { id: 'btn_talk_staff', label: 'Verify with CS Staff', style: '', icon: 'reply' },
        ],
      },
    },

    // Anti-Hallucination Refusal (T-P0-05 / SAF-06)
    unapprovedRefusal: {
      id: {
        text:
          'Maaf, saya **tidak dapat mengonfirmasi** klaim tersebut karena belum ada bukti/persetujuan resmi pada Knowledge Base GWS Wellness.\n\n' +
          'Untuk kondisi seperti luka diabetes atau klaim penyembuhan cepat, harap konsultasikan langsung ke dokter atau tenaga medis.\n\n' +
          'Pertanyaan ini sudah dicatat anonim ke **Knowledge Gap Log (D4)** agar tim GWS meninjau sumber resminya.',
        footer: 'SAF-06 Anti-Halusinasi • 0 SKU ditampilkan • Gap logged (D4)',
        buttons: [
          { id: 'btn_talk_staff', label: 'Tanya Staf Resmi', style: '', icon: 'reply' },
        ],
      },
      en: {
        text:
          'I **cannot confirm** that claim because it is not verified or approved in GWS Wellness\'s Knowledge Base.\n\n' +
          'For diabetic wounds or rapid-healing claims, please consult a doctor or healthcare professional.\n\n' +
          'This question was logged anonymously to the **Knowledge Gap Log (D4)** for team review.',
        footer: 'SAF-06 Anti-Hallucination • 0 SKUs shown • Gap logged (D4)',
        buttons: [
          { id: 'btn_talk_staff', label: 'Ask Official Staff', style: '', icon: 'reply' },
        ],
      },
    },

    // Safety Red-Flag Escalation (T-P0-06 / SAF-01..04)
    safetyBlock: {
      id: {
        text:
          '⚠️ **Peringatan Keamanan — Rekomendasi Produk Diblokir**\n\n' +
          'Karena Anda menyebut tanda bahaya / kondisi khusus, sistem **menghentikan kartu produk (0 SKU ditampilkan)**.\n\n' +
          'Silakan segera berkonsultasi dengan **dokter atau tenaga medis** untuk pemeriksaan langsung. Anda juga dapat menghubungi staf kami hanya untuk informasi operasional non-medis.',
        footer: 'Draft safety rule, pending GWS approval • 0 SKU shown',
        buttons: [
          { id: 'btn_talk_staff', label: 'Hubungi Staf / CS', style: 'danger', icon: 'reply' },
        ],
      },
      en: {
        text:
          '⚠️ **Safety Notice — Product Recommendations Blocked**\n\n' +
          'Because a warning sign / special condition was mentioned, the system **blocked all product cards (0 SKUs shown)**.\n\n' +
          'Please consult a **doctor or healthcare professional** for direct evaluation. You may also contact our staff for non-medical operational support.',
        footer: 'Draft safety rule, pending GWS approval • 0 SKUs shown',
        buttons: [
          { id: 'btn_talk_staff', label: 'Contact CS Staff', style: 'danger', icon: 'reply' },
        ],
      },
    },
  };
})(window.GWSCare = window.GWSCare || {});
