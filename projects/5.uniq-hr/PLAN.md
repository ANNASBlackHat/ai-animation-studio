# Production Plan: *Google Pernah Mau Hapus Manajer* (UNIQ HR System & 360° Review)

**Project Folder:** `projects/5.uniq-hr`  
**Target Duration:** ~65 seconds (`1,950` story frames @ 30fps story clock; rendered at `1920x1080`, `60fps`)  
**Style:** 2D Flat Cartoon (`#2b2622` bold 3.5–4.5px outlines, 4-layer depth stack, bright `120–145` lum rooms, Paper Billions pacing & camera grammar)  
**Render Config:** `Config.setChromiumOpenGlRenderer("swiftshader")` + `video-render` (`instabox`) + `-14 LUFS` (`TP <= -2.0 dBFS`).

---

## 1. Verified Fact Anchor (Google Project Oxygen)

- **Study:** Google People Operations launched **Project Oxygen** to test whether managers actually mattered in an engineering-first company.
- **Finding:** Data from performance reviews, feedback surveys, and nominations proved **managers DO matter**—and out of **8 key behaviors**, **technical skill ranked dead last (#8 of 8)**, while **#1 was "Be a good coach"** (listening, coaching, empowering without micromanaging).
- **Bridge to UNIQ:** Upward & 360° feedback is what turns average bosses into great coaches—and small businesses can run the exact same **360° Review** inside **UNIQ HR System** (**Gratis 3 bulan sistem HR**).

---

## 2. Cast & 1-to-1 Role-to-Voice Mapping (`eleven_v4`)

| Role ID | Character | Visual Design (`<Guy>` DNA) | ElevenLabs `eleven_v4` Voice |
|---|---|---|---|
| `narrator` | **Narator** | Off-screen voice (drives `TextCard` kinetic type) | **George** (`JBFqnCBsd6RMkjVDRZzb`) — tenang, agak usil, ritme dokumenter |
| `staff` | **Staf** | Sweater/hoodie biru (`#2563eb`), rambut pendek acak, ekspresif, pegang laptop/formulir | **Sarah** (`EXAVITQu4vr4xnSDxMaL`) — penasaran, jujur, ekspresif |
| `boss` | **Bos** | Kemeja putih + dasi/vest (`#0f172a` di kantor besar → `#0284c7` di kantor kecil), kacamata, gaya senior | **Daniel** (`onwK4e9ZLuTAKqWW03F9`) — santai, sedikit sombong di awal, lalu terbuka |

---

## 3. Full Tagged Script (`[NARR]` / `[DIAL-2P]` / `[SELF-TALK]`)

- **Mode Split:** ~62% Narration (`[NARR]`) / ~38% Character (`[DIAL-2P]` + `[SELF-TALK]`).
- **Max Narration Stretch:** ~10–11s (dipecah `[DIAL-2P]` & `[SELF-TALK]` agar tidak pernah >12s).
- **Verbatim Hook → Finale Callback:** `"Bos nggak jago teknis. Ngapain ada?"` / `"Tenang. Aku kan yang paling senior."`
- **Central Metaphor + Callback:** *"Cermin 360 derajat / rapor dari tim sendiri"* → *"Kantor kecil juga bisa punya 'cermin' yang sama."*

```text
=== 0:00 - 0:06 | HOOK ===
[NARR]      N1:  Google pernah mau buktiin manajer itu nggak penting.
[NARR]      N2:  Tapi datanya malah bilang sebaliknya.
[NARR]      N3:  Kok bisa?

=== 0:06 - 0:14 | GAG (Callback Anchor) ===
[DIAL-2P]   D1:  (Staf) Bos nggak jago teknis. Ngapain ada?
[DIAL-2P]   D2:  (Bos) Tenang. Aku kan yang paling senior.
[DIAL-2P]   D3:  (Staf) Paling senior?!

=== 0:14 - 0:27 | BUKTI (Project Oxygen) ===
[NARR]      N4:  Tim riset Google bedah ribuan data performa.
[DIAL-2P]   D4:  (Staf) Terus, skill teknis ranking berapa?
[NARR]      N5:  Dari delapan perilaku manajer terbaik...
[NARR]      N6:  Skill teknis justru ranking delapan. Paling buncit.
[DIAL-2P]   D5:  (Bos) Hah? Ranking delapan?!

=== 0:27 - 0:39 | KENAPA INI PINTAR (Central Metaphor) ===
[NARR]      N7:  Nomor satu itu jadi coach yang baik.
[NARR]      N8:  Mau dengar, ngarahin, bukan cuma nyuruh.
[NARR]      N9:  Dan cara ngukurnya? Bukan bos nilai diri sendiri.
[NARR]      N10: Tapi cermin tiga ratus enam puluh derajat dari timnya.

=== 0:39 - 0:47 | TWIST ===
[SELF-TALK] S1:  (Bos) Eh... nilai dari anak buahku kok segini?
[NARR]      N11: Begitu lihat feedback jujur, manajer berubah.
[NARR]      N12: Bukan bosnya yang salah. Sistem feedback-nya.

=== 0:47 - 1:05 | REVEAL + CALLBACK + CTA ===
[NARR]      N13: Tapi kamu nggak perlu jadi Google.
[NARR]      N14: Kantor kecil juga bisa punya cermin yang sama.
[NARR]      N15: Tiga ratus enam puluh review, KPI, absensi. Satu sistem.
[NARR]      N16: UNIQ HR System.
[DIAL-2P]   D6:  (Staf) Bos nggak jago teknis. Ngapain ada?
[DIAL-2P]   D7:  (Bos) Tenang. Aku kan yang paling senior.
[DIAL-2P]   D8:  (Bos) Tapi sekarang aku dengerin feedback tim.
[NARR]      N17: Gratis tiga bulan sistem HR. Satu platform, kontrol tak terbatas.
```

---

## 4. Clause-by-Clause Visual Beat Sheet (34 Beats · ~1.7s Avg · Zero Holds > 2.2s)

| Beat | Cue / Spoken Clause | Shot Archetype & Set | Visual Action & Mutating Props | Camera & Transition | SFX (0..+2f) |
|---:|---|---|---|---|---|
| 1 | `N1`: *"Google pernah mau buktiin manajer itu nggak penting."* | **Home-Base Wide** (`TechOfficeSet` terang, jendela kota) | Tim data pegang kaca pembesar menyorot kursi Bos bertanda `MANAJER?` yang memudar. | 2.5D Parallax Pan kanan (`camX +200px`). Hard cut. | `pop` + `tick` |
| 2 | `N2a`: *"Tapi datanya malah"* | **Flat-Lay Desk** (Meja Riset Data) | Laptop menampilkan grafik survei naik tajam `TickerCounter` `0 → 10.000`. | Push `1.0 → 1.10x`, `drift=0`. | `tick` cepat |
| 3 | `N2b`: *"bilang sebaliknya."* | **Physical Data Stamp** (Meja Riset) | Stempel hijau besar menghantam laporan: **`WAJIB ADA!`**. | Micro-shake `8px`. Hard cut. | `thud` |
| 4 | `N3`: *"Kok bisa?"* | **Black Kinetic-Type Card** (`#000`) | `"Kok"` → `"bisa?"` muncul per kata (`words.json`). | `drift=0`. **0.25s Whip-Pan** ke kantor. | `whoosh` |
| 5 | `D1`: *"Bos nggak jago teknis. Ngapain ada?"* | **OTS Desk Shot** (`TechOfficeSet`) | `<OtsShoulder>` Staf di kiri depan menatap Bos yang santai di balik meja kaca. | `z: 1.05 → 1.18`. Hard cut. | `pop` |
| 6 | `D2`: *"Tenang. Aku kan yang paling senior."* | **Step-In Bos** (`TechOfficeSet`) | Cut step-in (`1.30x`) ke Bos, tersenyum sombong sambil menepuk papan nama `SENIOR`. | `z: 1.30 → 1.36`. Mode musik → `bed_calm`. | `tick` |
| 7 | `D3a`: *"Paling senior?!"* (0.3s) | **B&W Manga Impact Frame** | Speedlines B&W + kotak merah **`SENIOR?!`**. | Static impact. Hard cut. | `boom` |
| 8 | `D3b`: *(reaksi Staf)* | **Tight Reaction** (`TechOfficeSet`) | Staf melotot sambil menunjuk layar error di laptop. | Snap-in `1.25 → 1.45x`, shake `5px`. | `thud` |
| 9 | `N4`: *"Tim riset Google bedah ribuan data performa."* | **Data Lab Stage** (`DataLabSet` berubin terang) | Kertas survei & folder nilai berbaris rapi, mesin sortir menghitung `1.000 → 10.000`. | 2.5D Parallax pan kiri. Hard cut. | `pageTurn` + `tick` |
| 10 | `D4`: *"Terus, skill teknis ranking berapa?"* | **TechOfficeSet** (Staf mencondongkan badan) | Staf menatap papan peringkat kosong `1..8` penuh tanda `?`. | `z: 1.0 → 1.16`. Hard cut. | `pop` |
| 11 | `N5`: *"Dari delapan perilaku manajer terbaik..."* | **Split-Flap / Ranking Board** (`DataLabSet`) | Papan peringkat `1` sampai `8` menyala berurutan (`staggerPop`). | `z: 1.0 → 1.12`, `drift=0`. | `pop` x4 |
| 12 | `N6a`: *"Skill teknis justru ranking delapan."* | **Ranking Board Closeup** | Baris `#8: SKILL TEKNIS` berkedip merah terang di paling bawah! | Snap-in `1.12 → 1.34x`. | `thud` |
| 13 | `N6b`: *"Paling buncit."* | **Ranking Board Macro** | Panah merah menunjuk `#8` dengan stempel **`BUNCIT`**. | `z: 1.34 → 1.42x`. Hard cut. | `boom` |
| 14 | `D5`: *"Hah? Ranking delapan?!"* | **Torn-Paper Split-Screen** | Kiri: Bos kaget pegang kepala. Kanan: Papan `#8 SKILL TEKNIS`. | Shake di sisi kiri. **0.25s Whip-Pan**. | `pop` + `whoosh` |
| 15 | `N7`: *"Nomor satu itu jadi coach yang baik."* | **Ranking Board Top** (`DataLabSet`) | Baris **`#1: GOOD COACH`** bersinar emas dengan ikon peluit/bintang. | `z: 1.0 → 1.18`. Hard cut. | `sparkle` |
| 16 | `N8`: *"Mau dengar, ngarahin, bukan cuma nyuruh."* | **TechOfficeSet** | Bos duduk sejajar mendengarkan Staf, bukan menunjuk dari jauh. | 2.5D Parallax pan. Hard cut. | `pop` |
| 17 | `N9`: *"Dan cara ngukurnya? Bukan bos nilai diri sendiri."* | **Top-Down Flat-Lay Desk** | Formulir `NILAI DIRI SENDIRI: 100` dicoret marker merah **`X`**. | `z: 1.0 → 1.10`, `drift=0`. | `thud` |
| 18 | `N10a`: *"Tapi cermin tiga ratus enam puluh derajat"* | **Metaphor Stage: Cermin 360°** | Bos berdiri di tengah dikelilingi cincin `360°` dengan 4 panah feedback masuk. | Pull-back `1.22 → 1.0`. Hard cut. | `sparkle` |
| 19 | `N10b`: *"dari timnya."* | **Metaphor Stage: Cermin 360°** | 3 rekan tim di sekeliling mengangkat kartu skor `FEEDBACK`. | `z: 1.0 → 1.14`. Hard cut. | `pop` x3 |
| 20 | `S1a`: *"Eh... nilai dari anak buahku"* | **TechOfficeSet** (Bos pegang tablet feedback) | Bos menatap tablet dengan wajah kaget melihat skor `62/100`. | `z: 1.15 → 1.28`. Hard cut. | `tick` |
| 21 | `S1b`: *"kok segini?"* | **Tablet Closeup** (`FlatLayDesk`) | Layar tablet menampilkan grafik merah `KOMUNIKASI: RENDAH`. | `z: 1.0 → 1.12`, `drift=0`. | `thud` |
| 22 | `N11`: *"Begitu lihat feedback jujur, manajer berubah."* | **TechOfficeSet** (Bos & Staf diskusi) | Skor di papan naik `62 → 91` hijau; Bos mencatat di papan tulis. | `z: 1.0 → 1.16`. Hard cut. | `sparkle` |
| 23 | `N12`: *"Bukan bosnya yang salah. Sistem feedback-nya."* | **Black Kinetic-Type Card** (`#000`) | Line 1: `"Bukan bosnya yang salah."` → Line 2: `"Sistem feedback-nya."` | `drift=0`. **0.25s Whip-Pan** ke split kantor. | `whoosh` |
| 24 | `N13`: *"Tapi kamu nggak perlu jadi Google."* | **Torn-Paper Split-Screen** | Kiri: Gedung `TECH CORP` (veil lembut). Kanan: Kantor kecil hangat **`KANTOR KITA`**. | `z: 1.0 → 1.10`. Hard cut. | `pop` |
| 25 | `N14`: *"Kafe/kantor kecil juga bisa punya cermin yang sama."* | **LocalOfficeSet** (`KANTOR KITA`) | Interior kantor kecil hangat; di layar tablet muncul cincin **`360° CERMIN`**. | 2.5D Parallax pan masuk. Hard cut. | `sparkle` |
| 26 | `N15a`: *"Tiga ratus enam puluh review, KPI, absensi."* | **UNIQ Tablet Closeup** (`LocalOfficeSet`) | 3 kartu pop-on staggered: **`360° REVIEW`** → **`KPI`** → **`ABSENSI`**. | `z: 1.05 → 1.18`, `drift=0`. | `pop` x3 |
| 27 | `N15b`: *"Satu sistem."* | **UNIQ Tablet Closeup** | Ketiga kartu menyatu ke ikon pusat **`SATU SISTEM`**. | `z: 1.18 → 1.26`, `drift=0`. | `pageTurn` |
| 28 | `N16`: *"UNIQ HR System."* | **UNIQ Reveal** | Layar tablet memunculkan logo **`UNIQ HR SYSTEM`**. | `z: 1.26 → 1.36`, `drift=0`. Hard cut. | `ding` + `sparkle` |
| 29 | `D6`: *"Bos nggak jago teknis. Ngapain ada?"* | **2D Rack-Focus** (`KANTOR KITA`) | Staf (foreground tajam) bertanya; Bos di belakang tablet UNIQ (veil lembut). | `z: 1.0 → 1.10`. Mode musik → `bed_calm`. | `pop` |
| 30 | `D7`: *"Tenang. Aku kan yang paling senior."* | **2D Rack-Focus Shift** | Fokus berpindah ke Bos (tajam penuh, tersenyum ramah), Staf memudar lembut. | Step-in `1.10 → 1.28`. Hard cut. | `tick` |
| 31 | `D8`: *"Tapi sekarang aku dengerin feedback tim."* | **Tight Bos + Tablet UNIQ** | Bos tap tablet UNIQ → muncul ikon **`+ FEEDBACK DITERIMA`** & bintang hijau. **Dry Silence Drop** di akhir beat! | `z: 1.28 → 1.38`. Hard cut. | `mouseClick` + `pop` |
| 32 | `SilenceDrop` (0.45s) | **Clean Hold** (`KANTOR KITA`) | Hening total (`< -45 dBFS`) sebelum kartu promo. | Static clean. | *(hening)* |
| 33 | `N17a`: *"Gratis tiga bulan sistem HR."* | **Hero Promo Card** (`FlatLayDesk`) | Stempel biru **`GRATIS 3 BULAN SISTEM HR`** mendarat di samping tablet UNIQ. | Snap-in `1.0 → 1.18`, `drift=0`. | `boom` + `ding` |
| 34 | `N17b`: *"Satu platform, kontrol tak terbatas."* | **34a: Kantor Ramai** → **34b: End-Card UNIQ** | **34a:** Tim `KANTOR KITA` kerja bareng penuh semangat. **34b:** End-card **`UNIQ HR SYSTEM`** + tagline **`Satu Platform. Kontrol Tak Terbatas.`** | Pull-back `1.20 → 1.0` → lock `1.05x`. | `sparkle` |
