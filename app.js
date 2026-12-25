(() => {
  const I18N = {
    id: {
      'nav.products': 'Produk',
      'nav.demo': 'Demo',
      'nav.features': 'Fitur',
      'nav.cta': 'Mulai Sekarang',
      'hero.badge': '{\\an8} Rangkaian Takarir & Terjemahan',
      'hero.headline': 'Terjemahkan Takarir <span class="highlight">.ass</span> ke Bahasa Indonesia Alami—Tanpa Merusak Tag.',
      'hero.lead':
        'Dibuat khusus untuk fansubber anime, pelokal film, dan penerjemah media. Pertahankan setiap <code>{\\pos}</code>, <code>{\\an8}</code>, gambar vektor, dan pemisah baris <code>\\N</code> saat menerjemahkan massal dengan langganan AI CLI milikmu sendiri.',
      'hero.ctaPrimary': 'Jelajahi Produk',
      'hero.ctaSecondary': 'Lihat Demo Langsung',
      'tabs.before': 'Sebelum (EN)',
      'tabs.after': 'Sesudah (ID)',
      'tabs.side': 'Berdampingan',
      'products.web.eyebrow': 'Rangkaian Produk · Web',
      'products.web.title': 'Alat .ass berbasis web & peramban',
      'products.web.desc':
        'Jalankan UI lokal lewat Node.js atau langsung olah takarir di studio peramban—tanpa perlu membuka Aegisub.',
      'products.aegisub.eyebrow': 'Rangkaian Produk · Aegisub',
      'products.aegisub.title': 'Otomasi terjemahan & typeset di dalam Aegisub',
      'products.aegisub.desc':
        'Makro Automation 4 yang berjalan langsung di grid Aegisub untuk menerjemahkan dialog hingga auto-typeset papan/sign 3D.',
      'products.p1.tag': 'Aplikasi Web · Node.js',
      'products.p1.title': 'Takarir AI Web App',
      'products.p1.desc':
        'Penerjemah batch <code>.ass</code> lokal berbasis Node.js dengan progres SSE langsung, filter gaya cerdas, konteks lintas-batch 8 baris, catatan glosarium, dan penyuntingan baris langsung.',
      'products.p2.tag': 'Aegisub Terjemah Otomatis',
      'products.p2.title': 'Takarir AI for Aegisub',
      'products.p2.desc':
        'Makro Automation 4 mandiri (<code>takarir-ai.lua</code>) yang menerjemahkan langsung di dalam grid Aegisub memakai CLI <code>agy</code>, <code>claude</code>, <code>codex</code>, <code>gemini</code>, atau Gemini API di macOS, Windows, dan Linux.',
      'products.p3.tag': 'Studio Peramban',
      'products.p3.title': 'AegCanvas',
      'products.p3.desc':
        'Studio takarir <code>.ass</code> berbasis web yang menggabungkan transkripsi audio Whisper, penyelarasan gelombang suara interaktif, dan perenderan kanvas <code>libass</code> langsung di peramban.',
      'products.githubLink': 'Lihat di GitHub →',
      'products.p3.label': 'Buka AegCanvas →',
      'acfeat.eyebrow': 'Demo Fitur · AegCanvas',
      'acfeat.title': 'Lihat setiap fitur beraksi',
      'acfeat.desc': 'Video demo ringkas tiap fitur utama AegCanvas—langsung putar tanpa meninggalkan halaman.',
      'acfeat.f1.title': 'Buka Video & Takarir Instan',
      'acfeat.f1.desc': 'Muat file .mkv dan .ass lokal langsung di peramban dengan pratinjau langsung.',
      'acfeat.f2.title': 'AI Pipeline (Cloud & Lokal)',
      'acfeat.f2.desc': 'Transkripsi audio Whisper dan terjemahan otomatis lewat Groq atau jembatan lokal Takarir AI.',
      'acfeat.f3.title': 'Waveform & Deteksi Keyframe',
      'acfeat.f3.desc': 'Atur timing di gelombang suara, deteksi pergantian adegan 2-pass, dan snap tepat ke marker keyframe.',
      'acfeat.f4.title': 'AI Auto-Typeset 3D',
      'acfeat.f4.desc': 'Tandai area \\clip, hasilkan mask & teks perspektif otomatis, poles warna, hingga hasil akhir rapi.',
      'acfeat.f5.title': 'Skrip Automation Lua',
      'acfeat.f5.desc': 'Jalankan skrip Aegisub .lua seperti colorize.lua lengkap dengan GUI dan pratinjau langsung.',
      'acfeat.f6.title': 'Ekspor .ASS, .SRT & .VTT',
      'acfeat.f6.desc': 'Unduh takarir siap pakai untuk muxing MKV, YouTube, maupun pemutar web.',
      'bridge.eyebrow': 'Zero-Cost Bridge · Lokal + Cloud',
      'bridge.title': 'AegCanvas + Takarir AI = <span class="accent">$0</span> Alur Lokal',
      'bridge.desc': 'Gabungkan studio peramban AegCanvas dengan server lokal Takarir AI (<code>localhost:3456</code>). Gunakan langganan CLI milikmu sendiri (<code>agy</code>, <code>claude</code>, <code>codex</code>, <code>gemini</code>) tanpa biaya koin.',
      'bridge.modeTranslate': 'Terjemahan Batch',
      'bridge.modeTypeset': 'AI Auto-Typeset',
      'bridge.modePipeline': 'Pipeline Penuh',
      'bridge.costBadge': '0 KOIN · PAKAI CLI LOKAL',
      'products.p4.tag': 'Aegisub Typeset Otomatis',
      'products.p4.title': 'Takarir AI: Auto-Typeset',
      'products.p4.desc':
        'OCR papan/sign multimodal + terjemahan langsung di Aegisub, perspektif 3D deterministik, pencocokan gradien 5-stop presisi piksel via <code>ffmpeg</code>, serta unduhan otomatis Google Fonts dan deteksi keluarga TTF.',
      'products.zoomHint': 'Klik untuk perbesar',
      'lightbox.close': 'Tutup',
      'typeset.eyebrow': 'Auto-Typeset Visual Showcase',
      'typeset.title': 'Dari Sumber ke \\clip hingga Hasil Typeset',
      'typeset.desc':
        'Tandai area dengan <code>\\clip</code> di Aegisub—<code>Takarir AI: Auto-Typeset</code> mendeteksi perspektif 3D, menutupi teks asli dengan gradien presisi, memilih font yang serasi, dan merender ulang secara otomatis.',
      'typeset.toolbarLabel': 'Alur Kerja: Sumber → Klip \\clip → Hasil Auto-Typeset',
      'typeset.tabBrochure': 'Brosur Cetak',
      'typeset.tabEssay': 'Esai Tulisan Tangan',
      'typeset.step1': '1. Sumber',
      'typeset.step2': '2. Klip <code>\\clip</code>',
      'typeset.step2Plain': '2. Klip \\clip',
      'typeset.step3': '3. Hasil Auto-Typeset',
      'features.eyebrow': 'Mengapa GarisMiring-an8',
      'features.title': 'Dirancang untuk kasus nyata fansub & pelokalan',
      'features.desc':
        'Penerjemah umum sering merusak tag override dan waktu tayang. Kami membangun alur yang memahami format ASS sejak awal.',
      'features.f1.title': 'Pelestarian Tag Asli ASS',
      'features.f1.desc':
        'Menjaga <code>[Script Info]</code>, <code>[V4+ Styles]</code>, <code>[Fonts]</code>, gambar vektor <code>{\\p1}</code>, tag override sebaris, dan pemisah baris <code>\\N</code> tetap utuh.',
      'features.f2.title': 'Bahasa Indonesia Alami & Konteks Penutur',
      'features.f2.desc':
        'Memanfaatkan nama penutur, jendela konteks geser 8 baris lintas-batch, dan catatan glosarium khusus agar kata ganti, sapaan, dan gaya bicara tetap konsisten.',
      'features.f3.title': 'Dukungan Langganan Multi-CLI',
      'features.f3.desc':
        'Gunakan login CLI <code>agy</code>, <code>claude</code>, <code>codex</code>, atau <code>gemini</code> yang sudah ada—dengan cadangan otomatis ke <code>GEMINI_API_KEY</code> bila diperlukan.',
      'features.f4.title': 'Alur Kerja Lokal Tanpa Jejak',
      'features.f4.desc':
        'Tanpa bundler, tanpa basis data eksternal, dan tanpa perantara SaaS. Naskah takarirmu tetap berada di perangkatmu dari awal hingga ekspor <code>.id.ass</code>.',
      'demo.eyebrow': 'Showcase Sebelum & Sesudah',
      'demo.title': 'Hasil nyata [Events] .ass, berdampingan',
      'demo.desc':
        'Dari <em>Kyouran Reijou Nia Liston</em>—lihat bagaimana <code>{\\pos(960,181.4)}</code>, <code>{\\an8}</code>, stempel waktu, gaya, dan jeda <code>\\N</code> tetap terjaga.',
      'demo.copy': 'Salin .ass Indonesia',
      'demo.copied': 'Tersalin!',
      'demo.copyFailed': 'Gagal menyalin',
      'demo.beforeHead': 'Sebelum (Inggris)',
      'demo.afterHead': 'Sesudah (Indonesia)',
      'footer.tagline': 'Perangkat takarir Indonesia berbasis ASS.',
    },
    en: {
      'nav.products': 'Products',
      'nav.demo': 'Demo',
      'nav.features': 'Features',
      'nav.cta': 'Get Started',
      'hero.badge': '{\\an8} Subtitle & Translation Suite',
      'hero.headline': 'Translate <span class="highlight">.ass</span> Subtitles to Natural Indonesian—Zero Broken Tags.',
      'hero.lead':
        'Built for anime fansubbers, film localizers, and media translators. Preserve every <code>{\\pos}</code>, <code>{\\an8}</code>, vector drawing, and <code>\\N</code> line break while batch-translating with your own AI CLI subscriptions.',
      'hero.ctaPrimary': 'Explore Products',
      'hero.ctaSecondary': 'See Live Demo',
      'tabs.before': 'Before (EN)',
      'tabs.after': 'After (ID)',
      'tabs.side': 'Side-by-Side',
      'products.web.eyebrow': 'Product Suite · Web',
      'products.web.title': 'Web & browser-based .ass tools',
      'products.web.desc':
        'Run a local Node.js UI or edit subtitles directly in a browser studio—no Aegisub required.',
      'products.aegisub.eyebrow': 'Product Suite · Aegisub',
      'products.aegisub.title': 'Automated translation & typesetting inside Aegisub',
      'products.aegisub.desc':
        'Automation 4 macros that run directly inside your Aegisub grid—from dialogue translation to 3D sign auto-typesetting.',
      'products.p1.tag': 'Web App · Node.js',
      'products.p1.title': 'Takarir AI Web App',
      'products.p1.desc':
        'Local Node.js <code>.ass</code> batch translator with live SSE progress, smart style filtering, 8-line cross-batch context, custom glossary notes, and inline translation editing.',
      'products.p2.tag': 'Aegisub Auto Translate',
      'products.p2.title': 'Takarir AI for Aegisub',
      'products.p2.desc':
        'Self-contained Automation 4 macro (<code>takarir-ai.lua</code>) that translates directly inside your Aegisub grid using <code>agy</code>, <code>claude</code>, <code>codex</code>, <code>gemini</code> CLIs, or Gemini API on macOS, Windows, and Linux.',
      'products.p3.tag': 'Browser Studio',
      'products.p3.title': 'AegCanvas',
      'products.p3.desc':
        'Web-based <code>.ass</code> subtitle studio combining Whisper audio transcription, interactive waveform timing, and live <code>libass</code> canvas rendering directly in the browser.',
      'products.githubLink': 'View on GitHub →',
      'products.p3.label': 'Open AegCanvas →',
      'acfeat.eyebrow': 'Feature Demos · AegCanvas',
      'acfeat.title': 'See every feature in action',
      'acfeat.desc': 'Short compressed demo clips for each core AegCanvas feature—play directly on the page.',
      'acfeat.f1.title': 'Open Video & Subtitles Instantly',
      'acfeat.f1.desc': 'Load local .mkv and .ass files directly in the browser with live preview.',
      'acfeat.f2.title': 'AI Pipeline (Cloud & Local)',
      'acfeat.f2.desc': 'Whisper audio transcription and automatic translation via Groq or the local Takarir AI bridge.',
      'acfeat.f3.title': 'Waveform & Keyframe Detection',
      'acfeat.f3.desc': 'Edit timing on the waveform, detect scene changes in 2 passes, and snap cleanly to keyframe markers.',
      'acfeat.f4.title': 'AI Auto-Typeset 3D',
      'acfeat.f4.desc': 'Draw a \\clip region, generate perspective-matched masks & text, polish colors, and see the final result.',
      'acfeat.f5.title': 'Lua Automation Scripts',
      'acfeat.f5.desc': 'Run real Aegisub .lua scripts like colorize.lua with full GUI dialogs and live preview.',
      'acfeat.f6.title': 'Export .ASS, .SRT & .VTT',
      'acfeat.f6.desc': 'Download ready-to-use subtitles for MKV muxing, YouTube, and web players.',
      'bridge.eyebrow': 'Zero-Cost Bridge · Local + Cloud',
      'bridge.title': 'AegCanvas + Takarir AI = <span class="accent">$0</span> Local Workflow',
      'bridge.desc': 'Connect the AegCanvas browser studio to your local Takarir AI server (<code>localhost:3456</code>). Run your own CLI subscription (<code>agy</code>, <code>claude</code>, <code>codex</code>, <code>gemini</code>) with zero coin cost.',
      'bridge.modeTranslate': 'Batch Translate',
      'bridge.modeTypeset': 'AI Auto-Typeset',
      'bridge.modePipeline': 'Full Pipeline',
      'bridge.costBadge': '0 COINS · USES LOCAL CLI',
      'products.p4.tag': 'Aegisub Auto-Typeset',
      'products.p4.title': 'Takarir AI: Auto-Typeset',
      'products.p4.desc':
        'Multimodal sign OCR + translation right inside Aegisub, deterministic 3D perspective, pixel-exact <code>ffmpeg</code> 5-stop gradient mask matching, plus automatic Google Fonts download and TTF family detection.',
      'products.zoomHint': 'Click to enlarge',
      'lightbox.close': 'Close',
      'typeset.eyebrow': 'Auto-Typeset Visual Showcase',
      'typeset.title': 'From Source to \\clip to Final Typeset',
      'typeset.desc':
        'Mark any region with <code>\\clip</code> in Aegisub—<code>Takarir AI: Auto-Typeset</code> solves 3D perspective, masks original text with pixel-accurate gradients, picks matching fonts, and re-renders automatically.',
      'typeset.toolbarLabel': 'Workflow: Source → Clipped \\clip → Auto-Typeset Result',
      'typeset.tabBrochure': 'Printed Brochure',
      'typeset.tabEssay': 'Handwritten Essay',
      'typeset.step1': '1. Source',
      'typeset.step2': '2. Clipped <code>\\clip</code>',
      'typeset.step2Plain': '2. Clipped \\clip',
      'typeset.step3': '3. Auto-Typeset Result',
      'features.eyebrow': 'Why GarisMiring-an8',
      'features.title': 'Designed around real fansub & localization edge cases',
      'features.desc':
        'Generic translators mangled override tags and broke timing. We built an ASS-first pipeline from the ground up.',
      'features.f1.title': 'ASS-Native Tag Preservation',
      'features.f1.desc':
        'Keeps <code>[Script Info]</code>, <code>[V4+ Styles]</code>, <code>[Fonts]</code>, <code>{\\p1}</code> vector drawings, inline override tags, and <code>\\N</code> line breaks completely intact.',
      'features.f2.title': 'Natural Indonesian & Speaker Context',
      'features.f2.desc':
        'Uses character speaker names, an 8-line cross-batch sliding context window, and custom glossary notes to keep pronouns, honorifics, and tone consistent.',
      'features.f3.title': 'Multi-CLI Subscription Support',
      'features.f3.desc':
        'Use your existing <code>agy</code>, <code>claude</code>, <code>codex</code>, or <code>gemini</code> CLI login—with automatic fallback to <code>GEMINI_API_KEY</code> when needed.',
      'features.f4.title': 'Zero-Footprint Local Workflow',
      'features.f4.desc':
        'No bundlers, no external databases, and no third-party SaaS middlemen. Your subtitle scripts stay on your machine from parse to <code>.id.ass</code> export.',
      'demo.eyebrow': 'Before & After Showcase',
      'demo.title': 'Real .ass [Events] output, side by side',
      'demo.desc':
        'From <em>Kyouran Reijou Nia Liston</em>—notice how <code>{\\pos(960,181.4)}</code>, <code>{\\an8}</code>, timestamps, styles, and <code>\\N</code> breaks remain untouched.',
      'demo.copy': 'Copy Indonesian .ass',
      'demo.copied': 'Copied!',
      'demo.copyFailed': 'Copy failed',
      'demo.beforeHead': 'Before (English)',
      'demo.afterHead': 'After (Indonesian)',
      'footer.tagline': 'ASS-native Indonesian subtitle tooling.',
    },
  };

  let currentLang = 'id';
  let currentHeroMode = 'before';

  const HERO_BEFORE = [
    {
      meta: 'Dialogue: 0,0:00:00.00,0:00:03.69,Roboto Medium (Signs),,0,0,0,,',
      tags: ['{\\pos(960,181.4)}'],
      text: 'Kyouran Reijou Nia Liston Mini Anime',
    },
    {
      meta: 'Dialogue: 0,0:00:09.61,0:00:12.78,Roboto Medium,,0,0,0,,',
      tags: ['{\\an8}'],
      text: "One more time!\\NLet's have one more match, Nia!",
    },
    {
      meta: 'Dialogue: 0,0:00:16.79,0:00:20.58,Roboto Medium,,0,0,0,,',
      tags: [],
      text: 'I was running while\\Nwearing weighted wristbands.',
    },
  ];

  const HERO_AFTER = [
    {
      meta: 'Dialogue: 0,0:00:00.00,0:00:03.69,Roboto Medium (Signs),,0,0,0,,',
      tags: ['{\\pos(960,181.4)}'],
      text: 'Anime Mini Kyouran Reijou Nia Liston',
    },
    {
      meta: 'Dialogue: 0,0:00:09.61,0:00:12.78,Roboto Medium,,0,0,0,,',
      tags: ['{\\an8}'],
      text: 'Sekali lagi!\\NAyo tanding sekali lagi, Nia!',
    },
    {
      meta: 'Dialogue: 0,0:00:16.79,0:00:20.58,Roboto Medium,,0,0,0,,',
      tags: [],
      text: 'Aku berlari sambil\\Nmemakai gelang pemberat.',
    },
  ];

  const DEMO_BEFORE_ASS = `[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:00.00,0:00:03.69,Roboto Medium (Signs),,0,0,0,,{\\pos(960,181.4)}Kyouran Reijou Nia Liston Mini Anime
Dialogue: 0,0:00:00.00,0:00:03.69,Roboto Medium (Signs),,0,0,0,,{\\pos(960,973.4)}My Dog is Even Faster Memorandum
Dialogue: 0,0:00:05.19,0:00:07.78,Roboto Medium,,0,0,0,,I... I lost.
Dialogue: 0,0:00:08.21,0:00:10.19,Roboto Medium,,0,0,0,,Well then, off to strike the set...
Dialogue: 0,0:00:09.61,0:00:12.78,Roboto Medium,,0,0,0,,{\\an8}One more time!\\NLet's have one more match, Nia!
Dialogue: 0,0:00:13.71,0:00:15.15,Roboto Medium,,0,0,0,,But...
Dialogue: 0,0:00:15.15,0:00:16.69,Roboto Medium,,0,0,0,,To tell you the truth...
Dialogue: 0,0:00:16.79,0:00:20.58,Roboto Medium,,0,0,0,,I was running while\\Nwearing weighted wristbands.
Dialogue: 0,0:00:21.02,0:00:22.89,Roboto Medium,,0,0,0,,Now then, once more!
Dialogue: 0,0:00:24.31,0:00:25.79,Roboto Medium,,0,0,0,,Okay...
Dialogue: 0,0:00:27.26,0:00:30.05,Roboto Medium,,0,0,0,,I... I lost.
Dialogue: 0,0:00:32.94,0:00:34.24,Roboto Medium,,0,0,0,,Well then, now...
Dialogue: 0,0:00:33.67,0:00:34.99,Roboto Medium,,0,0,0,,{\\an8}I'm not done yet!
Dialogue: 0,0:00:35.21,0:00:40.11,Roboto Medium,,0,0,0,,It looks like it's finally time to use the\\NAltoire family's secret running style.
Dialogue: 0,0:00:40.48,0:00:42.91,Roboto Medium,,0,0,0,,Why didn't you use it a moment ago...?
Dialogue: 0,0:00:42.91,0:00:44.69,Roboto Medium,,0,0,0,,Now then, once more!
Dialogue: 0,0:00:49.37,0:00:51.64,Roboto Medium,,0,0,0,,I lost again!
Dialogue: 0,0:00:54.87,0:00:57.43,Roboto Medium,,0,0,0,,Do you want me to give you a handicap?
Dialogue: 0,0:00:58.45,0:01:01.55,Roboto Medium,,0,0,0,,Winning in such a way would bring\\Nshame upon the Altoire family.
Dialogue: 0,0:01:02.53,0:01:05.90,Roboto Medium,,0,0,0,,But... if you're willing to go that far...
Dialogue: 0,0:01:10.30,0:01:10.98,Roboto Medium,,0,0,0,,Nia...
Dialogue: 0,0:01:11.65,0:01:13.85,Roboto Medium,,0,0,0,,After resting for a bit...
Dialogue: 0,0:01:14.49,0:01:16.65,Roboto Medium,,0,0,0,,One last match...
Dialogue: 0,0:01:18.18,0:01:20.23,Roboto Medium,,0,0,0,,She hates losing more than I expected.`;

  const DEMO_AFTER_ASS = `[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:00.00,0:00:03.69,Roboto Medium (Signs),,0,0,0,,{\\pos(960,181.4)}Anime Mini Kyouran Reijou Nia Liston
Dialogue: 0,0:00:00.00,0:00:03.69,Roboto Medium (Signs),,0,0,0,,{\\pos(960,973.4)}Catatan Anjingku Bahkan Lebih Cepat
Dialogue: 0,0:00:05.19,0:00:07.78,Roboto Medium,,0,0,0,,Aku... Aku kalah.
Dialogue: 0,0:00:08.21,0:00:10.19,Roboto Medium,,0,0,0,,Kalau begitu, saatnya membereskan set...
Dialogue: 0,0:00:09.61,0:00:12.78,Roboto Medium,,0,0,0,,{\\an8}Sekali lagi!\\NAyo tanding sekali lagi, Nia!
Dialogue: 0,0:00:13.71,0:00:15.15,Roboto Medium,,0,0,0,,Tapi...
Dialogue: 0,0:00:15.15,0:00:16.69,Roboto Medium,,0,0,0,,Sejujurnya...
Dialogue: 0,0:00:16.79,0:00:20.58,Roboto Medium,,0,0,0,,Aku berlari sambil\\Nmemakai gelang pemberat.
Dialogue: 0,0:00:21.02,0:00:22.89,Roboto Medium,,0,0,0,,Nah, sekali lagi!
Dialogue: 0,0:00:24.31,0:00:25.79,Roboto Medium,,0,0,0,,Baiklah...
Dialogue: 0,0:00:27.26,0:00:30.05,Roboto Medium,,0,0,0,,Aku... Aku kalah.
Dialogue: 0,0:00:32.94,0:00:34.24,Roboto Medium,,0,0,0,,Kalau begitu, sekarang...
Dialogue: 0,0:00:33.67,0:00:34.99,Roboto Medium,,0,0,0,,{\\an8}Aku belum selesai!
Dialogue: 0,0:00:35.21,0:00:40.11,Roboto Medium,,0,0,0,,Sepertinya akhirnya tiba saatnya menggunakan\\Ngaya lari rahasia keluarga Altoire.
Dialogue: 0,0:00:40.48,0:00:42.91,Roboto Medium,,0,0,0,,Kenapa tidak kau pakai tadi...?
Dialogue: 0,0:00:42.91,0:00:44.69,Roboto Medium,,0,0,0,,Nah, sekali lagi!
Dialogue: 0,0:00:49.37,0:00:51.64,Roboto Medium,,0,0,0,,Aku kalah lagi!
Dialogue: 0,0:00:54.87,0:00:57.43,Roboto Medium,,0,0,0,,Mau aku beri keringanan?
Dialogue: 0,0:00:58.45,0:01:01.55,Roboto Medium,,0,0,0,,Menang dengan cara seperti itu akan\\Nmempermalukan keluarga Altoire.
Dialogue: 0,0:01:02.53,0:01:05.90,Roboto Medium,,0,0,0,,Tapi... kalau kau sampai sebegitunya...
Dialogue: 0,0:01:10.30,0:01:10.98,Roboto Medium,,0,0,0,,Nia...
Dialogue: 0,0:01:11.65,0:01:13.85,Roboto Medium,,0,0,0,,Setelah istirahat sebentar...
Dialogue: 0,0:01:14.49,0:01:16.65,Roboto Medium,,0,0,0,,Satu pertandingan terakhir...
Dialogue: 0,0:01:18.18,0:01:20.23,Roboto Medium,,0,0,0,,Dia ternyata lebih tidak mau kalah dari dugaanku.`;

  function t(key) {
    const dict = I18N[currentLang] || I18N.id;
    return dict[key] || I18N.id[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.lang = currentLang;

    try {
      localStorage.setItem('gm_lang', currentLang);
    } catch {
      // Ignore storage restrictions
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      el.innerHTML = t(key);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderHeroPreview(currentHeroMode);
  }

  function createAssLineElement(item) {
    const div = document.createElement('div');
    div.className = 'ass-line';

    const meta = document.createElement('span');
    meta.className = 'ass-meta';
    meta.textContent = item.meta;
    div.appendChild(meta);

    for (const tag of item.tags) {
      const tagEl = document.createElement('span');
      tagEl.className = 'ass-tag';
      tagEl.textContent = tag;
      div.appendChild(tagEl);
    }

    const parts = item.text.split('\\N');
    parts.forEach((part, idx) => {
      if (idx > 0) {
        const brTag = document.createElement('span');
        brTag.className = 'ass-tag';
        brTag.textContent = '\\N';
        div.appendChild(brTag);
      }
      div.appendChild(document.createTextNode(part));
    });

    return div;
  }

  function renderHeroPreview(mode) {
    currentHeroMode = mode;
    const container = document.getElementById('heroPreviewBody');
    if (!container) return;
    container.innerHTML = '';

    if (mode === 'side') {
      const grid = document.createElement('div');
      grid.className = 'side-grid';

      const left = document.createElement('div');
      const leftLabel = document.createElement('div');
      leftLabel.className = 'side-col-label';
      leftLabel.textContent = t('tabs.before');
      left.appendChild(leftLabel);
      HERO_BEFORE.forEach((line) => left.appendChild(createAssLineElement(line)));

      const right = document.createElement('div');
      const rightLabel = document.createElement('div');
      rightLabel.className = 'side-col-label';
      rightLabel.textContent = t('tabs.after');
      right.appendChild(rightLabel);
      HERO_AFTER.forEach((line) => right.appendChild(createAssLineElement(line)));

      grid.append(left, right);
      container.appendChild(grid);
      return;
    }

    const lines = mode === 'after' ? HERO_AFTER : HERO_BEFORE;
    lines.forEach((line) => container.appendChild(createAssLineElement(line)));
  }

  function setupHeroTabs() {
    const buttons = document.querySelectorAll('[data-hero-tab]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderHeroPreview(btn.getAttribute('data-hero-tab'));
      });
    });
    renderHeroPreview('before');
  }

  function setupDemoSection() {
    const beforeCode = document.getElementById('demoBeforeCode');
    const afterCode = document.getElementById('demoAfterCode');
    const panelsWrap = document.getElementById('demoPanels');
    const beforePanel = document.getElementById('demoBeforePanel');
    const afterPanel = document.getElementById('demoAfterPanel');
    const copyBtn = document.getElementById('copyDemoBtn');
    const tabBtns = document.querySelectorAll('[data-demo-tab]');

    if (beforeCode) beforeCode.textContent = DEMO_BEFORE_ASS;
    if (afterCode) afterCode.textContent = DEMO_AFTER_ASS;

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const mode = btn.getAttribute('data-demo-tab');
        if (mode === 'before') {
          panelsWrap.classList.add('single');
          beforePanel.classList.remove('hidden');
          afterPanel.classList.add('hidden');
        } else if (mode === 'after') {
          panelsWrap.classList.add('single');
          beforePanel.classList.add('hidden');
          afterPanel.classList.remove('hidden');
        } else {
          panelsWrap.classList.remove('single');
          beforePanel.classList.remove('hidden');
          afterPanel.classList.remove('hidden');
        }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(DEMO_AFTER_ASS);
          } else {
            const ta = document.createElement('textarea');
            ta.value = DEMO_AFTER_ASS;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          copyBtn.textContent = t('demo.copied');
          setTimeout(() => {
            copyBtn.textContent = t('demo.copy');
          }, 1800);
        } catch {
          copyBtn.textContent = t('demo.copyFailed');
          setTimeout(() => {
            copyBtn.textContent = t('demo.copy');
          }, 1800);
        }
      });
    }
  }

  function setupLanguageToggle() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    let savedLang = 'id';
    try {
      savedLang = localStorage.getItem('gm_lang') || 'id';
    } catch {
      savedLang = 'id';
    }
    applyLanguage(savedLang);
  }

  function setupMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function setupRevealAnimations() {
    const items = document.querySelectorAll('.section > .container, .reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function setupLightbox() {
    const modal = document.getElementById('lightboxModal');
    const imgEl = document.getElementById('lightboxImg');
    const titleEl = document.getElementById('lightboxTitle');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    if (!modal || !imgEl || !titleEl) return;

    let lastTrigger = null;

    function openLightbox(trigger) {
      const src = trigger.getAttribute('data-lightbox-src');
      const titleKey = trigger.getAttribute('data-lightbox-title-key');
      const title = titleKey ? t(titleKey) : '';
      if (!src) return;

      lastTrigger = trigger;
      imgEl.src = src;
      imgEl.alt = title;
      titleEl.textContent = title;
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (modal.classList.contains('hidden')) return;
      modal.classList.add('hidden');
      imgEl.src = '';
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(btn));
    });

    modal.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeLightbox();
      }
    });
  }

  function setupTypesetShowcase() {
    const SETS = {
      brochure: [
        './assets/takarir-typeset-brochure-source.jpg',
        './assets/takarir-typeset-brochure-clip.jpg',
        './assets/takarir-typeset-brochure-result.jpg',
      ],
      essay: [
        './assets/takarir-typeset-essay-source.jpg',
        './assets/takarir-typeset-essay-clip.jpg',
        './assets/takarir-typeset-essay-result.jpg',
      ],
    };

    const buttons = document.querySelectorAll('[data-typeset-tab]');
    const stepBtns = [
      document.getElementById('typesetBtn1'),
      document.getElementById('typesetBtn2'),
      document.getElementById('typesetBtn3'),
    ];
    const stepImgs = [
      document.getElementById('typesetImg1'),
      document.getElementById('typesetImg2'),
      document.getElementById('typesetImg3'),
    ];

    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-typeset-tab');
        const paths = SETS[key] || SETS.brochure;

        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        paths.forEach((src, idx) => {
          if (stepBtns[idx]) stepBtns[idx].setAttribute('data-lightbox-src', src);
          if (stepImgs[idx]) stepImgs[idx].src = src;
        });
      });
    });
  }

  function setupLocalBridgeFlow() {
    const board = document.getElementById('flowBoard');
    if (!board) return;

    const modeTabs = Array.from(document.querySelectorAll('[data-bridge-mode]'));
    const nodes = Array.from(board.querySelectorAll('[data-node]'));
    const cliPills = Array.from(board.querySelectorAll('[data-cli]'));
    const browserChip = document.getElementById('nodeBrowserChip');
    const cliTitle = document.getElementById('nodeCliTitle');
    const resultTitle = document.getElementById('nodeResultTitle');
    const resultMeta = document.getElementById('nodeResultMeta');
    const inspectorLabel = document.getElementById('inspectorLabel');
    const inspectorDesc = document.getElementById('inspectorDesc');
    const bridgeCmd = document.getElementById('bridgeCmd');
    const copyBtn = document.getElementById('bridgeCopyBtn');

    let currentMode = 'translate';
    let currentCli = 'agy';
    let currentNode = 'browser';

    const MODE_DATA = {
      translate: {
        endpoint: 'POST /api/translate-lines',
        resultTitle: 'Grid Updated',
        resultMeta: 'ASS tags & timing intact',
        notes: {
          browser: 'AegCanvas mengirim batch baris .ass (id, speaker, text, dan tag override) langsung ke bridge lokalmu.',
          bridge: 'server.js menerima request dengan header CORS + Private Network Access (HTTPS -> localhost:3456).',
          cli: 'Menjalankan CLI lokal dengan konteks lintas-batch 8 baris dan catatan glosarium.',
          result: 'Baris terjemahan langsung masuk kembali ke tabel AegCanvas dengan 0 koin terpakai.',
        },
      },
      typeset: {
        endpoint: 'POST /api/typeset',
        resultTitle: 'Mask + 3D Text',
        resultMeta: 'Auto Google Font & gradient',
        notes: {
          browser: 'Mengirim crop area \\clip (8px padding) + frame penuh untuk konteks pencahayaan ke bridge lokalmu.',
          bridge: 'Menyimpan crop.png & full.png ke folder sementara lalu menghapusnya otomatis setelah selesai.',
          cli: 'Meminta model vision CLI membaca teks hanya di dalam crop dan memilih Google Font paling serasi.',
          result: 'Layer 0 mask + Layer 1 teks perspektif 3D langsung dirender di kanvas AegCanvas (0 koin).',
        },
      },
      pipeline: {
        endpoint: 'Whisper -> /api/translate-lines',
        resultTitle: 'Full .ASS Ready',
        resultMeta: 'Timed + translated in 1 click',
        notes: {
          browser: 'FFmpeg.wasm memecah audio 16kHz mono 64k MP3 dengan overlap 10 detik untuk transkripsi Whisper.',
          bridge: 'Setelah transkrip siap, AegCanvas otomatis meneruskan batch dialog ke Takarir AI di localhost:3456.',
          cli: 'Menerjemahkan seluruh episode memakai sesi CLI lokal pilihanmu tanpa batas koin API.',
          result: 'Skrip .ass lengkap (timing + terjemahan) langsung siap dipoles dan diekspor.',
        },
      },
    };

    function renderInspector() {
      const data = MODE_DATA[currentMode] || MODE_DATA.translate;
      if (browserChip) browserChip.textContent = data.endpoint;
      if (cliTitle) cliTitle.textContent = `${currentCli} CLI`;
      if (resultTitle) resultTitle.textContent = data.resultTitle;
      if (resultMeta) resultMeta.textContent = data.resultMeta;
      if (inspectorLabel) {
        const labels = {
          browser: 'NODE 01 · BROWSER',
          bridge: 'NODE 02 · LOCAL SERVER',
          cli: `NODE 03 · ${currentCli.toUpperCase()} CLI`,
          result: 'NODE 04 · $0.00 OUTPUT',
        };
        inspectorLabel.textContent = labels[currentNode] || labels.browser;
      }
      if (inspectorDesc) inspectorDesc.textContent = data.notes[currentNode] || data.notes.browser;
      if (bridgeCmd) {
        bridgeCmd.textContent = `cd takarir-ai && npm start   # provider: ${currentCli}`;
      }
    }

    modeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        currentMode = tab.getAttribute('data-bridge-mode') || 'translate';
        modeTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderInspector();
      });
    });

    nodes.forEach((node) => {
      node.addEventListener('click', () => {
        currentNode = node.getAttribute('data-node') || 'browser';
        nodes.forEach((n) => n.classList.toggle('active', n === node));
        renderInspector();
      });
    });

    cliPills.forEach((pill) => {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        currentCli = pill.getAttribute('data-cli') || 'agy';
        currentNode = 'cli';
        cliPills.forEach((p) => p.classList.toggle('active', p === pill));
        nodes.forEach((n) => n.classList.toggle('active', n.getAttribute('data-node') === 'cli'));
        renderInspector();
      });
    });

    if (copyBtn && bridgeCmd) {
      copyBtn.addEventListener('click', () => {
        const cmd = 'cd takarir-ai && npm start';
        navigator.clipboard?.writeText(cmd).then(() => {
          const prev = copyBtn.textContent;
          copyBtn.textContent = 'COPIED';
          setTimeout(() => { copyBtn.textContent = prev || 'COPY'; }, 1400);
        });
      });
    }

    renderInspector();
  }

  setupHeroTabs();
  setupDemoSection();
  setupTypesetShowcase();
  setupLocalBridgeFlow();
  setupLanguageToggle();
  setupMobileMenu();
  setupRevealAnimations();
  setupLightbox();
})();
