# Production Plan: *Starbucks Itu Sebenarnya Bank* (UNIQ CRM & Loyalty)

**Project Folder:** `projects/4.uniq-crm`  
**Target Duration:** ~60 seconds (`1,800` story frames @ 30fps story clock; rendered at `1920x1080`, `60fps`)  
**Style:** 2D Flat Cartoon (`#2b2622` bold 3.5–4.5px outlines, 4-layer depth stack, bright `120–145` lum rooms, Paper Billions pacing & camera grammar)  
**Render Config:** `Config.setChromiumOpenGlRenderer("swiftshader")` + system Chrome + `scripts/bin/ffmpeg` macOS 13 wrapper.

---

## 1. Cast & 1-to-1 Role-to-Voice Mapping

| Role ID | Character | Visual Design (`<Guy>` DNA) | Vocal Character & Processing |
|---|---|---|---|
| `narrator` | **Narator** | Off-screen voice (also drives `TextCard` kinetic type) | Tenang, agak usil, ritme dokumenter ~155–165 WPM. Clean center vocal, zero gimmick EQ. |
| `customer` | **Pelanggan** | Hooded/casual sweater (`#3b82f6` biru), rambut acak pendek, ekspresif, sering pegang HP / gelas kopi | Penasaran, cepat bereaksi. Register lebih cerah/tinggi; sedikit room presence. |
| `boss` | **Bos** | Kemeja berkerah + apron hijau tua (`#15803d` di kafe besar) → apron krem-biru (`#0284c7` di kafe UNIQ), kacamata tipis, senyum santai | Santai, sedikit sombong, hangat & meyakinkan. Register lebih rendah/berat. |

*1-to-1 Rule:* Setiap peran memiliki suara yang benar-benar berbeda (`narrator`, `customer`, `boss`). Tidak ada dua karakter yang berbagi suara yang sama.

---

## 2. Full Tagged Script (`[NARR]` / `[DIAL-2P]` / `[SELF-TALK]`)

- **Total Words:** ~145 words (~55–58s spoken + 0.15–0.30s natural pauses = ~60s total).
- **Mode Split:** ~62% Narration (`[NARR]`) / ~38% Character (`[DIAL-2P]` + `[SELF-TALK]`).
- **Max Narration Stretch:** ~10.5s (dipecah oleh `[SELF-TALK]` di segmen Twist agar tidak pernah >12s).
- **Line Length:** Semua baris `<= 8–10` kata; angka ditulis sebagai kata pada skrip TTS agar pelafalan akurat.
- **Central Metaphor:** *"Bank kecil di aplikasi"* / *"Kopinya cuma umpan"* → dipanggil ulang di Finale (*"Kafe kecil juga bisa punya 'bank' sendiri."*).
- **Verbatim Hook → Finale Callback:** `"Duit aku kok masih di kamu?"` / `"Tenang. Kamu cuma minjemin."`

```text
=== 0:00 - 0:06 | HOOK ===
[NARR]      N1:  Starbucks pegang duit kamu.
[NARR]      N2:  Triliunan rupiah. Tanpa bayar bunga.
[NARR]      N3:  Kok bisa?

=== 0:06 - 0:14 | GAG (Callback Anchor) ===
[DIAL-2P]   D1:  (Pelanggan) Duit aku kok masih di kamu?
[DIAL-2P]   D2:  (Bos) Tenang. Kamu cuma minjemin.
[DIAL-2P]   D3:  (Pelanggan) Minjemin?!

=== 0:14 - 0:26 | BUKTI ===
[NARR]      N4:  Tiap top-up, kamu ngasih pinjaman gratis.
[DIAL-2P]   D4:  (Pelanggan) Segede apa sih?
[NARR]      N5:  Sekitar satu koma enam miliar dolar.
[DIAL-2P]   D5:  (Pelanggan) Hah? Satu koma enam miliar?!
[NARR]      N6:  Dua puluh enam triliun rupiah. Nol persen bunga.

=== 0:26 - 0:38 | KENAPA INI PINTAR (Central Metaphor) ===
[NARR]      N7:  Dan sebagian saldo nggak pernah kepakai.
[NARR]      N8:  Hangus, lalu dicatat jadi untung.
[NARR]      N9:  Jadi kopinya cuma umpan.
[NARR]      N10: Yang asli dijual itu... bank kecil di aplikasi.

=== 0:38 - 0:46 | TWIST ===
[SELF-TALK] S1:  (Pelanggan) Top-up seratus ribu... eh, balik lagi deh.
[NARR]      N11: Kamu pasti balik lagi buat ngabisin.
[NARR]      N12: Itu bukan kebetulan. Itu desain.

=== 0:46 - 1:00 | REVEAL + CALLBACK + CTA ===
[NARR]      N13: Tapi kamu nggak perlu jadi Starbucks.
[NARR]      N14: Kafe kecil juga bisa punya "bank" sendiri.
[NARR]      N15: Saldo, poin, voucher. Semua dalam satu sistem.
[NARR]      N16: UNIQ CRM and Loyalty.
[DIAL-2P]   D6:  (Pelanggan) Duit aku kok masih di kamu?
[DIAL-2P]   D7:  (Bos) Tenang. Kamu cuma minjemin.
[DIAL-2P]   D8:  (Bos) Tapi tiap top-up, kamu dapat bonus.
[NARR]      N17: Gratis bulan pertama. Satu platform, kontrol tak terbatas.
```

---

## 3. Clause-by-Clause Visual Beat Sheet (36 Beats · ~1.6s Avg · Zero Holds > 2.2s)

> **Aturan Visual:**
> - Setiap adegan punya **set nyata 4-layer** (Far BG desaturated `opacity 0.45–0.70`, Midground wall/props `2–3px`, Foreground hero `3.5–4.5px` `#18181b` + ground contact shadow, Directional light). **Tanpa CSS `filter: blur()`** di dalam `<Cam>`.
> - **Mutating Props:** Gelas kopi raksasa / saldo counter (`Rp 0` → `Rp 100.000` → `$1,6 M` → `Rp 26 T`), papan menu kafe, dan struk kasir terus berubah sepanjang video.
> - **Cinematic Staging (>= 2 wajib):** Memakai **OTS Counter Shot**, **2D Rack-Focus** (simulasi opacity + veil `#f3f1eb`), dan **Torn-Paper Split-Screen**.

| Beat | Time | Dur | Cue / Spoken Clause | Shot Archetype & Set | Visual Action & Mutating Props | Camera Move & Transition | SFX (0..+2f) |
|---:|---|---:|---|---|---|---|---|
| 1 | `0:00.0–0:01.6` | 1.6s | `N1`: *"Starbucks pegang duit kamu."* | **Home-Base Wide** (Kafe Hijau terang, jendela kota di Far BG) | Pelanggan tap HP di meja kasir; gelas kopi hijau raksasa di meja mulai menyedot koin emas dari HP. | 2.5D Parallax Pan kanan (`camX +220px`), `z: 1.0 → 1.12`. Hard cut. | `pop` + `tick` beruntun |
| 2 | `0:01.6–0:03.2` | 1.6s | `N2a`: *"Triliunan rupiah."* | **Hero Prop Closeup** (Meja Kafe) | Macro ke label gelas kopi: `TickerCounter` melesat `Rp 0 → Rp 26.000.000.000.000` sementara gelas terisi koin sampai penuh. | Snap-zoom `1.0 → 1.35x` di akhir beat. Hard cut. | `tick` cepat + `sparkle` |
| 3 | `0:03.2–0:04.5` | 1.3s | `N2b`: *"Tanpa bayar bunga."* | **Physical Data Stamp** (Meja Kafe) | Stempel merah raksasa menghantam gelas/kertas saldo: **`0% BUNGA`**. Gelas bergetar ringan. | Micro-shake `8px` saat stempel jatuh. Hard cut. | `thud` berat |
| 4 | `0:04.5–0:06.0` | 1.5s | `N3`: *"Kok bisa?"* | **Black Kinetic-Type Breather Card** (`#000`) | Teks tulisan tangan putih krem muncul per kata: `"Kok"` → `"bisa?"` | Static clean (`drift=0`). **0.25s Whip-Pan** keluar ke kanan. | `whoosh` |
| 5 | `0:06.0–0:08.0` | 2.0s | `D1`: *"Duit aku kok masih di kamu?"* | **OTS Counter Shot** (Kafe Hijau) | `<OtsShoulder>` Pelanggan di kiri depan menatap Bos di balik meja kasir; pelayan/Bos menyandar santai sambil pegang gelas. | `z: 1.05 → 1.18` (medium OTS). Hard cut. | `pop` (HP muncul) |
| 6 | `0:08.0–0:10.2` | 2.2s | `D2`: *"Tenang. Kamu cuma minjemin."* | **Step-In Medium-Tight** (Kafe Hijau) | Cut ke Bos (step-in `+28%` scale `1.32x`), tersenyum santai/sombong, menggeser kartu member hijau di meja. | `z: 1.32 → 1.38`. Mode musik pindah ke `bed_calm`! Hard cut. | `slide` / `tick` |
| 7 | `0:10.2–0:11.6` | 1.4s | `D3`: *"Minjemin?!"* | **B&W Manga Impact Frame** (0.35s) → **Tight Reaction** | Speedlines hitam-putih 8 frame saat Pelanggan melotot kaget, lalu balik ke warna penuh dengan tanda `?!` besar. | Snap-in `1.25 → 1.55x` ke wajah Pelanggan. Hard cut. | `boom` / `impact` |
| 8 | `0:11.6–0:13.2` | 1.6s | `N4a`: *"Tiap top-up,"* | **Top-Down Flat-Lay Desk** (Meja Kayu Kafe) | Kamera dari atas: tangan/kartu meletakkan uang `Rp 100rb` ke atas layar HP yang menampilkan tombol `TOP UP`. | Static flat-lay (`drift=0`), sedikit push `1.0 → 1.08x`. | `pop` + `mouseClick` |
| 9 | `0:13.2–0:14.8` | 1.6s | `N4b`: *"kamu ngasih pinjaman gratis."* | **Top-Down Flat-Lay Desk** (Lanjutan) | Kertas kontrak kecil muncul di samping HP, stempel **`PINJAMAN GRATIS`** jatuh di atasnya. | Push `1.08 → 1.18x`. Hard cut. | `thud` |
| 10 | `0:14.8–0:16.4` | 1.6s | `D4`: *"Segede apa sih?"* | **Kafe Hijau** (Pelanggan di meja) | Pelanggan mencondongkan badan sambil menatap papan menu di dinding yang masih kosong/tanda tanya `?`. | `z: 1.0 → 1.15` miring ke kiri. Hard cut. | `pop` |
| 11 | `0:16.4–0:18.2` | 1.8s | `N5`: *"Sekitar satu koma enam miliar dolar."* | **Metaphor Stage: Brankas Kafe** (Ruang brankas berubin terang) | Pintu brankas baja terbuka; tumpukan karung uang berlogo `$` membumbung tinggi, `TickerCounter` naik `$0 → $1.6B`. | Pull-back `1.25 → 1.0x` mengungkap tingginya tumpukan. | `riser` pelan + `tick` |
| 12 | `0:18.2–0:19.8` | 1.6s | `D5`: *"Hah? Satu koma enam miliar?!"* | **Torn-Paper Split-Screen** | Kiri: Pelanggan kaget pegang kepala. Kanan: Tumpukan `$1.6B` di brankas. Garis robekan kertas zig-zag di tengah. | Sedikit shake di sisi kiri. Hard cut. | `boom` / `pop` |
| 13 | `0:19.8–0:21.6` | 1.8s | `N6a`: *"Dua puluh enam triliun rupiah."* | **Split-Flap Data Board** (Dinding Kafe / Studio Terang) | Papan split-flap bandara berbunyi klik-klik cepat mengunci teks **`RP 26 TRILIUN`**. | `z: 1.0 → 1.15x`. Hard cut. | `tick` beruntun |
| 14 | `0:21.6–0:23.0` | 1.4s | `N6b`: *"Nol persen bunga."* | **Split-Flap Data Board** (Tight) | Baris bawah papan flip ke **`0% BUNGA`** berwarna merah menyala + garis bawah marker. | Snap-in `1.15 → 1.38x`. **0.25s Whip-Pan**. | `thud` + `whoosh` |
| 15 | `0:23.0–0:24.8` | 1.8s | `N7`: *"Dan sebagian saldo nggak pernah kepakai."* | **Metaphor Stage: Rak Kartu Terlupakan** (Ruang arsip terang) | Kartu-kartu member kopi berdebu dengan sisa saldo `Rp 25.000`, `Rp 12.000`, `Rp 40.000` tergeletak di laci/dompet. | Pan kiri `camX -180px` dengan 2.5D Parallax. Hard cut. | `pageTurn` |
| 16 | `0:24.8–0:26.6` | 1.8s | `N8`: *"Hangus, lalu dicatat jadi untung."* | **Top-Down Flat-Lay** (Meja Akuntan) | Saldo di kartu terbakar/berubah jadi abu lalu stempel hijau **`UNTUNG`** mendarat di buku kas `LABA BERSIH`. | `z: 1.0 → 1.18x`. Hard cut. | `sparkle` + `thud` |
| 17 | `0:26.6–0:28.4` | 1.8s | `N9`: *"Jadi kopinya cuma umpan."* | **Metaphor Stage: Kolam/Kafe** (Latar kafe terang) | Kail pancing turun dari atas menggantungkan **gelas kopi hangat berasap** sebagai umpan; Pelanggan mendekat tergiur. | `z: 1.0 → 1.15x` mengikuti kail turun. Hard cut. | `pop` + `whoosh` pelan |
| 18 | `0:28.4–0:30.6` | 2.2s | `N10`: *"Yang asli dijual itu... bank kecil di aplikasi."* | **Hero Transform Shot** (Meja Kafe) | Gelas kopi terbuka/berubah menjadi **smartphone** dengan pintu brankas mini & ikon koin di layar: **`BANK MINI`**. | `z: 1.15 → 1.38x` saat pintu brankas HP terbuka. Hard cut. | `sparkle` + `pop` |
| 19 | `0:30.6–0:32.8` | 2.2s | `S1`: *"Top-up seratus ribu... eh, balik lagi deh."* | **Street → Kafe Exterior** (Jalanan kota cerah) | Pelanggan berjalan sambil melihat HP (`SALDO: Rp 80rb`), lalu berbalik arah kembali masuk ke pintu kafe. | 2.5D Parallax pan mengikuti Pelanggan putar balik. Hard cut. | `tick` + `pop` |
| 20 | `0:32.8–0:34.6` | 1.8s | `N11`: *"Kamu pasti balik lagi buat ngabisin."* | **Kafe Hijau** (Mesin Kasir) | Pelanggan sudah berdiri lagi di depan kasir menyerahkan HP; mesin kasir mencetak struk panjang. | `z: 1.0 → 1.22x`. Hard cut. | `pageTurn` + `tick` |
| 21 | `0:34.6–0:36.6` | 2.0s | `N12`: *"Itu bukan kebetulan. Itu desain."* | **Black Kinetic-Type Breather Card** (`#000`) | Teks muncul per kata: `"Itu bukan kebetulan."` → `"Itu desain."` | Static clean (`drift=0`). **0.25s Whip-Pan** ke kafe baru. | `whoosh` + `thud` |
| 22 | `0:36.6–0:38.4` | 1.8s | `N13`: *"Tapi kamu nggak perlu jadi Starbucks."* | **Torn-Paper Split-Screen** | Kiri: Gedung kaca raksasa `CORP`. Kanan: Kafe lokal hangat **`KOPI KITA`** dengan tanaman hias & lampu gantung. | Sisi kiri mengecil/veil, sisi kanan menguat. Hard cut. | `pop` |
| 23 | `0:38.4–0:40.4` | 2.0s | `N14`: *"Kafe kecil juga bisa punya 'bank' sendiri."* | **Home-Base Kafe Lokal (`KOPI KITA`)** | Interior kafe lokal hangat; di layar kasir muncul ikon brankas mini ramah **`BANK SENDIRI`**. | 2.5D Parallax pan masuk ke meja kasir (`camX +180px`). Hard cut. | `sparkle` |
| 24 | `0:40.4–0:42.2` | 1.8s | `N15`: *"Saldo, poin, voucher. Semua dalam satu sistem."* | **Kasir / Tablet POS Closeup** | Di layar kasir/HP muncul 3 kartu pop-on staggered tiap `0.25s`: **`SALDO`** → **`POIN`** → **`VOUCHER`** menyatu ke tengah. | `z: 1.0 → 1.20x`. Hard cut. | `pop` x3 (staggered) |
| 25 | `0:42.2–0:44.0` | 1.8s | `N16`: *"UNIQ CRM and Loyalty."* | **Layar Kasir / Struk Reveal** | Layar kasir & struk memunculkan wordmark/badge **`UNIQ CRM & LOYALTY`** dengan aksen biru-cerah bersih. | Push-in halus `1.15 → 1.32x`. Hard cut. | `sparkle` + `ding` |
| 26 | `0:44.0–0:46.0` | 2.0s | `D6`: *"Duit aku kok masih di kamu?"* | **2D Rack-Focus Counter Shot** (`KOPI KITA`) | Pelanggan (foreground tajam) bertanya sambil pegang HP; Bos di belakang layar kasir UNIQ (agak soft veil `#f3f1eb`). | `z: 1.0 → 1.10x`. Mode musik pindah ke `bed_calm`. | `pop` |
| 27 | `0:46.0–0:48.2` | 2.2s | `D7`: *"Tenang. Kamu cuma minjemin."* | **2D Rack-Focus Shift** (`KOPI KITA`) | Fokus berpindah ke **Bos** (tajam penuh, tersenyum ramah), sementara Pelanggan di depan memudar halus (soft veil). | Step-in `1.10 → 1.30x` ke Bos. Hard cut. | `tick` |
| 28 | `0:48.2–0:50.4` | 2.2s | `D8`: *"Tapi tiap top-up, kamu dapat bonus."* | **Tight Bos + Tablet UNIQ** | Bos menunjuk layar tablet UNIQ: ikon **`+ BONUS POIN`** & **`VOUCHER GRATIS`** memantul ceria ke HP Pelanggan. | `z: 1.30 → 1.40x`. **Dry Silence Drop** (`0.4s` sebelum beat 29!). | `sparkle` + `pop` |
| 29 | `0:50.4–0:52.4` | 2.0s | `N17a`: *"Gratis bulan pertama."* | **Hero Promo Card** (Di atas meja kafe `KOPI KITA`) | Stempel/badge **`GRATIS BULAN PERTAMA`** mendarat di kartu/layar UNIQ setelah hentakan hening singkat. | Snap-in `1.0 → 1.18x`. Hard cut. | `boom` / `ding` bersih |
| 30 | `0:52.4–0:55.5` | 3.1s (split 2 crops) | `N17b`: *"Satu platform, kontrol tak terbatas."* | **Beat 30a (`1.5s`): Wide Kafe Ramai** → **Beat 30b (`1.6s`): End-Card UNIQ** | **30a:** Kafe `KOPI KITA` ramai pelanggan senang pegang HP & kopi. **30b:** Kamera pull-back/lock ke logo **`UNIQ CRM & LOYALTY`** + tagline **`Satu Platform. Kontrol Tak Terbatas.`** | **30a:** Pull-back `1.25 → 1.0x`. **30b:** Clean lock `1.0 → 1.05x`. | `sparkle` + bed swell akhir |

*(Catatan: Beat 30 dibagi menjadi 30a `1.5s` dan 30b `1.6s`, sehingga total ada **31 visual beats**, median durasi **~1.7s**, `>40%` berdurasi `<= 1.6s`, dan **zero holds > 2.2s**!)*

---

## 4. Technical & Audio Pipeline Checklist (Phase 2)

1. **TTS & Alignment:**
   - Generate 3 suara terpisah (`narrator`, `customer`, `boss`) via ElevenLabs / Gemini TTS, masing-masing diberi **150 ms trailing silence padding** agar konsonan akhir tidak terpotong.
   - Gabungkan menjadi `public/uniq-crm/voice.mp3` dan jalankan `transcribe.mjs` / Whisper untuk menghasilkan `words.json` (dipakai untuk `TextCard` dan `talk` lip-sync).
2. **Music Bed & SFX:**
   - Generate `bed_main.wav` (`highpass=f=60,lowpass=f=2400`) dan `bed_calm.wav` (`lowpass=f=550` untuk segmen dialog `D1–D3` dan `D6–D8`).
   - Volume bed `0.09–0.11` saat ada VO, `0.20` saat jeda, dan **hard mute semua stem `0.25s` sebelum Dry Silence Drop** sebelum `N17a`.
   - SFX di `0..+2` frame dari setiap cut (`>= 70%` cut coverage).
3. **Mastering & Render:**
   - `remotion.config.ts` dengan `Config.setChromiumOpenGlRenderer("swiftshader")` dan system Chrome + `scripts/bin/ffmpeg` wrapper macOS 13.
   - Render `out/final.mp4` (`--concurrency=1`), cek contact sheet (`stills.mjs` + `sheet.py`), scan 60fps frame-diff untuk 0 compositor glitches, lalu master audio ke `-14 LUFS` (`TP <= -2.0 dBFS`) dengan `ffmpeg` `loudnorm`.
