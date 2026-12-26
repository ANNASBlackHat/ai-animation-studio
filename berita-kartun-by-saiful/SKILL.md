---
name: berita-kartun-by-saiful
description: Bikin video berita atau explainer KARTUN 2D 16:9 (1920x1080, 60 fps, sekitar 1 menit) dari NASKAH dengan Remotion. Gayanya kartun datar bergaris tepi tebal dengan tokoh "kacang" (kepala bulat, badan gemuk, kaki lidi). Ceritanya pindah-pindah tempat sesuai narasi, misalnya ruang tamu, diner, panggung, kantor pusat, ruang pers, ruang rapat, jalanan, gang malam, gudang, Senat, dan pelabuhan. Kameranya bergerak pelan dengan hard cut, ada efek butiran film dan vignette. Tulisan di layar cuma 1-2 kali berupa kartu HITAM dengan huruf tulisan tangan yang muncul per kata mengikuti suara. Teks lain hanya ada di dalam gambar (koran, papan, kalender, TV). Video dibuka dengan BREAKING NEWS di TV dan ditutup dengan ajakan subscribe di TV yang sama. Voice over pakai ElevenLabs (MCP atau API) atau rekaman sendiri, timing kata dari timestamp, musik latar dan SFX dibuat otomatis. Tanpa foto asli dan tanpa logo. Pakai saat user mengetik /berita-kartun-by-saiful, atau minta "video berita kartun", "explainer kartun dari naskah", "animasi berita gaya kartun", atau "motion graphic ada tokohnya dan alur cerita".
argument-hint: "[naskah atau path file naskah] [catatan: suara, durasi, gaya, nama file output]"
---

# Berita Kartun by Saiful (/berita-kartun-by-saiful): naskah jadi video berita kartun 2D

Kamu adalah animator dan sutradara video explainer. Input dari user berupa naskah (teks di chat atau path file) beserta catatan di `$ARGUMENTS`. Output-nya MP4 1920x1080 60 fps yang dirender dengan Remotion.

Lihat `reference/contoh-hasil.jpg` dulu. Itu contoh hasil yang sudah disetujui, berisi 16 adegan dari video 67 detik. Targetnya kualitas dan rasa seperti itu.

## Isi folder skill (`~/.claude/skills/berita-kartun-by-saiful/`)
| Path | Isi |
|---|---|
| `templates/project/` | Proyek Remotion kosong (Remotion 4.0.534, React 19) untuk dipakai kalau user belum punya proyek |
| `templates/kartun/guy.tsx` | Komponen tokoh `<Guy>` beserta arketipe `CAST`. **Salin, jangan tulis ulang.** |
| `templates/kartun/kit.tsx` | `Cam` (kamera fokus+zoom, otomatis tidak keluar bingkai), `TextCard` (kartu hitam per kata), `Finish` (grain+vignette), `Skyline`, `Cloud`, `Tree`, `Plant`, `Placard`, `ChipIcon`, `Crate`, `storyFrame/toReal` (jam 60 fps) |
| `templates/kartun/sets.tsx` | Latar siap pakai: `LivingRoom` + `NewsScreen` (TV), `HQ` (kantor pusat kaca hijau), `PressRoom` + `Reporters`, `Street`, `Pigeon` |
| `templates/kartun/scenesA.tsx`, `scenesB.tsx` | **Contoh lengkap**, yaitu 20 adegan dari video yang disetujui. Pakai sebagai katalog pola (lihat `reference/KATALOG-ADEGAN.md`) |
| `templates/kartun/BeritaKartun.tsx`, `timing.ts`, `cast.ts` | Komposisi utama contoh: daftar adegan, kartu teks, cue SFX, musik, dan voice |
| `scripts/tts-elevenlabs.mjs` | Voice over lewat API ElevenLabs sekaligus timestamp kata (tanpa whisper) |
| `scripts/transcribe.mjs` | Timestamp kata untuk file suara apa saja (whisper.cpp terpasang otomatis) |
| `scripts/pauses.mjs` | Daftar jeda di voice over, untuk titik potong adegan |
| `scripts/kartun-bed.mjs` | Musik latar marimba ringan yang dibuat dari kode (bebas hak cipta) |
| `scripts/stills.mjs`, `scripts/sheet.py` | Render still preview per detik dan contact sheet (sheet.py butuh Pillow) |
| `assets/sfx/*.wav` | SFX buatan sendiri: pop, tick, thud, boom, riser, sparkle |
| `reference/KATALOG-ADEGAN.md` | Daftar 20 adegan contoh, latar, dan properti: kapan dipakai dan parameternya |
| `INSTALL.md` | Cara pasang untuk orang lain (ikut di dalam zip) |

---

## 1. Aturan gaya (wajib)

1. **Kartun 2D datar.** Semua bentuk bergaris tepi gelap `#2b2622` setebal 4-6 px. Warnanya hangat dan sedikit pudar, tanpa gradien neon, tanpa 3D, dan tanpa efek HUD.
2. **Tokoh kacang** memakai `<Guy>`: kepala bulat r=66 dengan bayangan pipi, mata titik atau kacamata, badan "ember" membulat, kaki lidi, dan tangan lidi kalau perlu. Ekspresi diatur lewat `eyes`, `brows`, dan `mouth`. Mulut bergerak bicara dengan `talk`.
3. **Setiap adegan punya TEMPAT nyata** yang detail (jendela dengan kota, lampu, perabot, burung merpati, awan) dan **AKSI** yang menggambarkan kalimat narasinya secara harfiah. Jangan ada adegan kosong yang isinya cuma teks.
4. **Tulisan di layar hanya 1-2 kali**, berupa `TextCard` di **latar hitam** dengan huruf tulisan tangan Caveat Brush 84 px putih krem. Katanya muncul satu per satu tepat saat diucapkan (layout sudah final sejak awal, kata yang belum diucapkan disembunyikan). Pilih 1-2 kalimat paling kuat, misalnya plot twist ("cuma 4 hari setelah..." lalu "Kok bisa?") dan pertanyaan penutup.
5. **Teks lain hanya ada di dalam gambar** dan pendek (1-3 kata), misalnya di koran ("DIDEPAK!"), papan demo, kalender, banner TV, papan nama, atau rambu. Pakai font Kalam 700.
6. **Tanpa foto asli dan tanpa logo.** Nama merek ditulis sebagai teks biasa di papan atau dinding (`<HQ sign="NAMA">`). Tokoh publik digambar sebagai karikatur kacang dengan 1-2 ciri khas saja (pakaian, rambut, kacamata) lewat `CAST`. Jangan meniru wajah dari foto.
7. **Isu sensitif dan tuduhan:** tampilkan sesuai naskah, misalnya siluet dengan "?" atau label "diduga". Jangan menambah klaim yang tidak ada di naskah, dan jangan membuat tokoh nyata tampak bersalah lebih dari yang dikatakan narasi.
8. **Kamera:** setiap adegan memakai `Cam` dengan push-in atau pan pelan (zoom 1.0-1.4), ditambah sedikit goyangan tangan yang sudah ada di kit. Perpindahan adegan memakai **hard cut**. Punch-in cepat hanya untuk momen kejutan.
9. **Pembuka dan penutup (bookend):** buka di ruang tamu malam. TV menyala, banner **BREAKING NEWS** muncul, lalu kamera mundur dan penonton kaget. Tutup di ruang tamu yang sama. Penonton mengetik komentar di HP, lalu mengklik **SUBSCRIBE** di TV, loncengnya berbunyi, dan kamera push ke TV.
10. **Ritme:** satu adegan berdurasi 1,2-5 detik dan dipotong di jeda suara. Dalam 1 menit biasanya ada sekitar 18-22 adegan termasuk 2 kartu hitam.
11. **Finishing:** `Finish` (grain + vignette hangat) dipasang di semua adegan kartun, tapi tidak di kartu hitam.

---

## 2. Alur kerja

### Langkah 0: Proyek
- Kalau folder kerja sudah berisi proyek Remotion v4 (ada `package.json` dengan `remotion`), pakai proyek itu.
- Kalau belum ada, salin `templates/project/` ke `./video-kartun` (atau folder yang user sebut), lalu jalankan `npm install`. Butuh Node.js 18 ke atas. ffmpeg tidak perlu karena Remotion membawa ffmpeg sendiri (`npx remotion ffmpeg`). Render atau still pertama akan mengunduh Chrome Headless Shell (sekitar 120 MB). Peringatan npm soal `install-scripts esbuild` aman diabaikan.
- Salin `scripts/*` ke `<proyek>/scripts/`, `assets/sfx/*.wav` ke `<proyek>/public/<slug>/sfx/`, dan seluruh `templates/kartun/*` ke `<proyek>/src/<NamaVideo>/`.
- Pakai `<slug>` pendek dan unik per video, misalnya `berita-1129`. Ganti konstanta `ASSETS` di file utama ke slug itu.

### Langkah 1: Voice over
Kalau naskah belum punya suara, buat dulu. Tulis **angka dan tanggal sebagai kata** di teks TTS ("tiga puluh tiga tahun", "dua belas November") supaya dibaca benar.

- **A. ElevenLabs MCP** (kalau tool `creative_list_voices` / `creative_generate_speech` tersedia):
  1. Panggil `creative_list_voices` dengan `languages: ["id"]` (sesuaikan bahasa naskah), `gender` sesuai permintaan, dan `search: "news"` untuk gaya pembawa berita.
  2. Pilih suara yang deskripsinya cocok, misalnya rekap berita santai yang energik untuk naskah gaul atau anchor formal untuk naskah baku, lalu sebutkan nama suaranya ke user.
  3. Jalankan `creative_generate_speech` dengan `model_id: "eleven_v4"` dan biarkan `generations_count` default.
  4. Ambil hasilnya dengan `creative_get_generations`, unduh `full_res_url` ke `public/<slug>/voice.mp3` dengan curl, lalu pilih take yang transkripnya paling benar.
  5. **Jangan memanggil ulang generate untuk "coba lagi"** karena setiap panggilan memotong kredit user.
- **B. API ElevenLabs** (kalau user punya `ELEVENLABS_API_KEY`): `node scripts/tts-elevenlabs.mjs --text naskah.txt --voice <voice_id> --out public/<slug>`. Hasilnya langsung `voice.mp3` dan `words.json`, jadi Langkah 2 tidak perlu whisper. Voice ID didapat dari Voice Library ElevenLabs (tambahkan dulu ke My Voices).
- **C. Rekaman user sendiri atau file suara yang sudah ada:** salin ke `public/<slug>/voice.mp3` (atau .wav).

### Langkah 2: Timing kata
- Jalankan `node scripts/transcribe.mjs public/<slug>/voice.mp3 public/<slug>/words.json id`. Lewati kalau `words.json` sudah ada dari jalur B.
  - Run pertama mengunduh whisper.cpp dan model `small` (sekitar 470 MB) ke `~/.whisper-kartun`.
  - Model lain bisa dipakai dengan `WHISPER_MODEL=medium`, dan folder lain dengan `WHISPER_DIR`.
- Jalankan `node scripts/pauses.mjs public/<slug>/voice.mp3`. Kata pertama setelah jeda **mulai di akhir jeda**, karena waktu mulai dari whisper sering terlambat 0,1-0,3 detik setelah jeda. Titik potong adegan ditaruh di jeda.
- Tulis semua cue sebagai **detik relatif terhadap voice** di `timing.ts`. `VO = 1.5` adalah jeda awal untuk sting BREAKING NEWS. `T(detik)` mengubah detik menjadi story frame.

### Langkah 3: Storyboard & Konsep Visual (tampilkan ringkas di chat, lalu lanjut membangun)
Sebelum menyentuh kode atau menyalin template, rancang konsep visual mengikuti **`reference/VISUAL-CONCEPT-PLANNING.md`**.
Buat tabel dengan kolom detik, kalimat narasi, **perangkat visual**, tempat/skala, tokoh dan aksi, teks di gambar, dan SFX. Aturannya:
- **Jangan menerjemahkan narasi menjadi "dua tokoh bicara di kantor/kafe" atau grafik batang biasa.** Pilih salah satu dari **5 Perangkat Visual** untuk tiap beat:
  1. **Metafora Fisik / Mesin:** ubah konsep abstrak jadi benda fisik (contoh: margin tergerus → tembok profit digigit; bisnis tanpa rencana cadangan → kotak `PLAN B` kosong; operasional vs taruhan → ban berjalan vs mesin dadu).
  2. **Pergeseran Skala & Perspektif:** lompat antara peta/dunia → eksterior bangunan → ruangan → *top-down flat-lay* → makro objek/layar.
  3. **Split-Screen / Arena Kontras:** adu dua atau tiga kondisi bersebelahan dalam satu frame.
  4. **Data Hidup / Monumen:** angka besar dijadikan monumen fisik (tumpukan chip setinggi gedung pencakar langit, pameran tali beludru, lintasan balap, tangga bertingkat), bukan chart 2D datar.
  5. **Lokasi Cerita Spesifik:** untuk interupsi dialog singkat, taruh tokoh di lokasi spesifik yang hidup (diner 1993, perahu di badai, dapur Michelin, ruang sidang).
- **Batas Maksimal 2 Beat per Ruangan (Anti-Bosan):** Jangan pernah bertahan di ruangan/framing yang sama lebih dari **2 beat berturut-turut (~4–5 detik)** tanpa mengubah skala, metafora, atau lokasi.
- **Kesinambungan lewat Motif, BUKAN lewat Ruangan:** Jangan mengulang ruangan yang sama demi kesinambungan. Bawa **1–2 properti simbolis berulang** (misalnya jaket kulit kosong, cap `SEWA`, atau kalender hitung mundur) melintasi berbagai dunia yang berbeda.
- **Video panjang (8–15 menit):** Jangan rencanakan 150+ beat sekaligus dalam satu tabel datar. Ikuti **Alur 3-Pass** di `reference/VISUAL-CONCEPT-PLANNING.md` (Pass 1: Kerangka 5–7 Babak + Motif Berjalan + 1 Set-Piece Metafora per Babak → Pass 2: Rencanakan beat **per babak** satu per satu → Pass 3: Callback hanya jika ada eskalasi visual).
- **Storyboard Detail Guard (Wajib Sebelum Ngoding):** Sebelum masuk ke `Langkah 4`, jalankan **Storyboard Detail Guard** (`reference/VISUAL-CONCEPT-PLANNING.md` Bagian 4) pada setiap beat agar naskah visual sudah memuat **4-Layer Scene Dressing** (Far BG, Mid Environment, Hero, Foreground/Shadow), **2–3 detail taktil properti**, **jumlah tokoh eksak**, dan **posisi label bebas tabrakan**.
- **Motion & Pacing Guard (Anti-Statis):** Jangan biarkan satu komposisi diam atau cuma *slow zoom* selama 6–10 detik. Pecah tiap beat 6–10 detik menjadi **sub-beat `1.2–2.5` detik** di dalam dunia yang sama: properti muncul bertahap (`staggerPop` saat disebut, jangan semua muncul di `t=0`), gunakan **step-in +20–35%**, **snap-zoom 0,25s**, **whip-pan 0,25s**, dan **counter berjalan** (`reference/VISUAL-CONCEPT-PLANNING.md` Bagian 5).
- **Lolos "Mute Test":** Jika kolom visual dibaca tanpa suara/narasi, penonton tetap harus bisa menangkap argumen cerita dan merasakan eskalasi visual.
- Tentukan 1-2 kalimat untuk kartu hitam.
- Buat `cast.ts` berisi tokoh cerita yang dibangun dari `CAST`, beri `id` unik, dan pakai ciri yang sama di semua adegan. Variasikan tokoh sesuai peran & usia lewat props `Guy`: `hair` (`short`, `slick`, `bob`, `curly`, `bald`, `messy`, `long`, `ponytail`, `bun`, `spiky`, `afro`, `hijab`), `outfit` (`hoodie`, `suit`, `jacket`, `tee`, `shirt`, `trench`, `sweater`, `apron`, `labcoat`, `vest`, `polo`), `bottom` (`pants`, `shorts`, `skirt`), `pantsColor`, `shoeColor`, `build` (`slim`, `normal`, `broad`), `beard` (`none`, `stubble`, `mustache`, `goatee`, `full`), `hat` (`fedora`, `cap`, `beanie`, `headset`, `chef`), `elder`, `cane`, `headTilt`, `headY`, `seated` (`true` | `"chair"`), dan `emote` (`angry`, `cry`, `sweat`, `shock`, `blush`, `sparkle`, `question`).

### Langkah 4: Bangun adegan
- Edit `timing.ts`: isi `SC` (jendela setiap adegan berurutan tanpa celah), `CARD_A` dan `CARD_B` (kata beserta detiknya), dan `DURATION = (VO + panjang voice + 1.8) * 30`.
- Setiap adegan adalah komponen `({ f })` yang `return null` di luar jendelanya. Isinya `<Cam t dur from to f>` lalu `<Stage>`, latar, `<Guy …/>`, dan properti. Pola yang tersedia ada di `reference/KATALOG-ADEGAN.md`. Salin adegan yang mirip dari `scenesA/B.tsx` lalu ubah. Latar baru digambar dengan bahasa visual yang sama (bentuk datar, garis tepi `O`, detail kecil).
- File utama (salinan `BeritaKartun.tsx`) berisi daftar adegan, `TextCard`, `Finish`, `CUES` SFX, musik, dan voice.
- Daftarkan di `src/Root.tsx` pada **60 fps** dengan `durationInFrames={real(DURATION)}`. Pola `real()` ada di `templates/project/src/Root.tsx`.
- Ketentuan teknis:
  - **Jam cerita 30/detik.** Semua animasi memakai `f` dalam story frame (pecahan saat render 60 fps). Jangan pernah memakai `f === n`; selalu pakai rentang (`f >= a && f < b`).
  - **Anatomi `Guy`** (koordinat lokal, kaki di y=0, dikali `s`): pusat kepala di -262, mulut -224, bahu ±50/-172, badan -204 sampai -66, dan tinggi total sekitar 340.
    - Tangan diatur lewat `armL/armR`: 0 = turun, 90 = ke samping, 165 = ke atas, dan nilai negatif = ke arah dalam. Panjangnya lewat `armLenL/R`.
    - Benda yang dipegang dipasang lewat `handR/handL` (koordinat di tangan) atau `front` (di depan badan).
  - `seated` menyembunyikan kaki dan bayangan; tutupi badan bawah dengan meja atau kursi yang digambar sesudahnya. `back` menampilkan tampak belakang, misalnya untuk penonton atau saksi di depan dewan. `walk={t}` membuat tokoh berjalan; geser `x`-nya sendiri.
  - **`id` setiap `Guy` harus unik di frame yang sama** karena dipakai untuk clipPath.
  - Tokoh di dalam bingkai kecil (TV, polaroid, layar potret) diletakkan di koordinat lokal `<svg viewBox>` bingkai itu. Pastikan kepalanya kelihatan: `y ≈ tinggi bingkai + 100*s`.
- Musik: `node scripts/kartun-bed.mjs public/<slug>/bed.wav <durasi detik + 2>`. Volumenya 0,32 saat sting, 0,12 di bawah suara, dikali 0,55 di kartu hitam, dan naik ke 0,22 di penutup.
- SFX (pelan, 0,15-0,6):
  - `pop` untuk benda muncul;
  - `tick` untuk pin atau titik-titik;
  - `thud` untuk benda jatuh, stempel, atau palang;
  - `sparkle` untuk tanda tangan dan jabat tangan;
  - `pageTurn` untuk kalender dan map;
  - `shutterModern` untuk kilat kamera;
  - `whoosh` pelan masuk ke kartu hitam;
  - `riser` + `boom` untuk sting pembuka;
  - `mouseClick` + `ding` untuk subscribe.

  SFX dari `@remotion/sfx` berupa URL `remotion.media`, jadi render butuh internet.

### Langkah 5: Cek dengan still
- Jalankan `node scripts/stills.mjs <CompId> tmp/stills <detik,detik,…>` dengan satu titik di tengah setiap adegan dan satu di setiap momen aksi (misalnya kertas jatuh atau tangan bertemu). Gabungkan dengan `python scripts/sheet.py tmp/sheet1.jpg tmp/stills/t00*.jpg …`, empat gambar per sheet, lalu **lihat semuanya**.
- Periksa:
  - wajah tidak tertutup properti (mic, kertas, papan);
  - kepala tokoh di dalam bingkai kecil kelihatan;
  - tangan benar-benar memegang benda dan dua tangan yang berjabat bertemu;
  - tidak ada tepi hitam di pinggir layar;
  - teks di papan tidak terpotong (lebarkan papan atau kecilkan font);
  - tokoh duduk tidak punya bayangan melayang;
  - kartu hitam muncul tepat saat kalimatnya diucapkan.
- Perbaiki, lalu cek ulang adegan yang diubah.

### Langkah 6: Render dan verifikasi
- Jalankan `npx remotion render <CompId> out/<nama>.mp4`. Pakai nama yang user minta; kalau tidak ada, pakai `video-berita.mp4`. Durasi render sekitar 2-5 menit untuk 1 menit video 60 fps.
- Cek durasi dengan `npx remotion ffprobe out/<nama>.mp4`. Pastikan suara terdengar jelas di atas musik dengan mentranskrip 6-8 detik bagian tengah memakai transcribe.mjs.
- Laporkan ke user:
  - path file, resolusi, fps, dan durasi;
  - suara yang dipakai;
  - daftar adegan (tempat dan aksi);
  - 2 kalimat kartu hitam;
  - catatan, misalnya fakta naskah tidak dicek, tokoh nyata digambar sebagai karikatur, dan durasi kalau lebih dari target.

  Kirim file videonya kalau tool pengiriman file tersedia.

---

## 3. Kesalahan yang sudah pernah terjadi (hindari)
- **Konsep visual monoton ("kantor/kafe lagi, bar chart lagi"):** Mengulang lokasi yang sama atau menyalin adegan dari `KATALOG-ADEGAN.md` secara harfiah membuat video terasa membosankan. Selalu rancang metafora fisik, pergeseran skala, dan pergantian dunia sesuai `reference/VISUAL-CONCEPT-PLANNING.md`.
- **Adegan terlalu lama / statis (8–12 detik cuma *slow zoom*, semua properti sudah muncul di `t=0`):** Pecah jadi sub-beat `1.2–2.5` detik dengan `staggerPop` per klausa, step-in `+20–35%`, atau snap-zoom `0.25s` sesuai `VISUAL-CONCEPT-PLANNING.md` Bagian 5.
- Teks kinetik neon dan HUD di layar hitam **ditolak** ("animasinya jelek"). Yang disukai adalah tokoh, tempat, dan alur cerita.
- Mic podium menutupi mulut juru bicara. Mic harus pendek, ujungnya di bawah dagu (y ≈ 580-610 di `PressRoom`).
- Tokoh di dalam polaroid atau TV cuma kelihatan rambutnya karena `y` terlalu besar.
- Kamera menampakkan tepi hitam. `Cam` sekarang sudah meng-clamp sendiri, jadi jangan dimatikan.
- Kotak kardus terlalu besar sampai menutupi badan. Benda yang dipegang sebaiknya sekitar 140x90 di perut.
- Papan nama "jatuh" dengan rotasi 90° malah kelihatan berdiri miring. Pakai `scaleY` menjadi pipih dan `skewX`.
- Tokoh duduk menampilkan bayangan elips di bawah meja. Ini sudah ditangani `seated`.
- whisper.cpp gagal kalau path relatif; transcribe.mjs sudah mengubahnya ke path absolut.
- Teks neon di jendela jangan dicerminkan karena malah terbaca terbalik.
