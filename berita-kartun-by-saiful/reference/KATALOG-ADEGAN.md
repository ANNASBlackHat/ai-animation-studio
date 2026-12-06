# Katalog adegan (pola siap salin)

Semua adegan contoh ada di `templates/kartun/scenesA.tsx` dan `scenesB.tsx`, dari video contoh tentang CEO perusahaan teknologi yang mundur. Setiap adegan memakai pola yang sama: `({ f })`, `return null` di luar `SC.<nama>`, `<Cam>`, `<Stage>`, latar, lalu tokoh dan properti. Salin adegan yang paling mirip, ganti tokoh (`cast.ts`), teks di gambar, dan cue waktunya.

| Komponen | Tempat | Aksi / cerita | Cocok untuk narasi seperti |
|---|---|---|---|
| `TvIntro` | Ruang tamu malam (`LivingRoom`) | Kamera mulai rapat di TV, layar menyala putih, banner **BREAKING NEWS** muncul memantul, lalu kamera mundur dan penonton di sofa kaget (mata lebar, mulut "o") | Pembuka semua video berita |
| `Diner` | Diner malam 1993, neon "DINER", kalender tahun | Tiga pendiri duduk, dua bergantian bicara, satu menggambar sketsa chip di serbet | "ikut mendirikan", asal-usul, masa lalu |
| `Keynote` | Panggung gelap, layar raksasa, lampu sorot, kepala penonton | Tokoh bicara dengan tangan terbuka, bar tahun 1993 sampai 2026 terisi | "memimpin X tahun", puncak karier, peluncuran produk |
| `Exit` | Kantor pusat (`HQ`) siang | Pintu kaca terbuka, tokoh berjalan keluar membawa kardus berisi tanaman | "keluar", "dipecat", "resign" |
| `Press` | Ruang pers (`PressRoom` + `Reporters`) | Juru bicara di podium, kalender berganti tanggal, layar potret menyala, kamera wartawan berkedip | "mengumumkan", "tanggal X", konferensi pers |
| `Board` | Ruang rapat dengan jendela kota | Dewan duduk berjajar, kursi CEO kosong disorot, papan nama "CEO" jatuh, semua menoleh cemas | "mundur dari jabatan", "dewan direksi" |
| `Wave` | `HQ`, lebih dekat | Tokoh pamit melambai sambil tersenyum, juru bicara ikut melambai | "resminya", versi resmi atau damai |
| `Papers` | Jalan kota (`Street`) + kios koran, merpati | Kerumunan satu per satu mengangkat koran "DIDEPAK?/!", lalu koran besar muncul di depan | "media menyebut", opini publik, judul berita |
| `Cork` | Ruang detektif malam, papan gabus | Polaroid tersemat, benang merah tertarik, hati muncul, map "LAPORAN" terbuka, wartawan memegang kaca pembesar | "pemicunya", "laporan", investigasi, hubungan |
| `Alley` | Gang malam, lampu jalan, kabut | Sosok misterius berjalan ke bawah lampu dan menoleh, wartawan mengintip lalu kamera berkedip (flash) | "diduga", rahasia, mata-mata |
| `NoComment` | Ruang pers lagi | Wartawan mengangkat tangan, juru bicara angkat bahu, balon "..." | "belum ada alasan resmi", "tidak berkomentar" |
| `Buzz` | Jalan kota | Orang-orang melihat HP, balon "!", "?!" bermunculan, kamera sedikit bergetar | "makin rame", viral, heboh |
| `Petition` | `HQ` + demo | Kerumunan membawa papan, tokoh menandatangani petisi di meja (tanda tangan tergambar) | "petisi", dukungan publik |
| `Warehouse` | Gudang, rak, konveyor, truk | Peti chip berjalan di konveyor, pekerja mengangkat peti, mitra memegang clipboard | "pasokan", rantai pasok, logistik |
| `Handshake` | Kantor dengan jendela | Dua tokoh berjabat tangan dengan kilau, lalu kamera turun ke meja dan kertas kosong terbang | "jabat tangan", "tanpa kontrak", kesepakatan |
| `Capitol` | Gedung berkubah siang | Gambar pembuka singkat (sekitar 1 detik) dengan push-in | pemerintah, parlemen |
| `Senate` | Ruang sidang, dewan di podium, bendera | Senator duduk, saksi tampak belakang mengangkat tangan untuk bersumpah | "bersaksi", sidang, DPR |
| `Port` | Pelabuhan, kapal kontainer, crane | Truk peti chip datang, palang turun, petugas berlencana memberi tanda stop, rambu "CHINA" muncul | ekspor/impor, larangan, keamanan nasional |
| `CalendarScene` | Ruang sidang, kalender besar | Halaman membalik cepat lalu berhenti di "?", staf menggaruk kepala | "belum ditentukan", menunggu |
| `Outro` | Ruang tamu yang sama dengan pembuka | Penonton mengetik komentar di HP (balon "..."), mengarahkan remote, SUBSCRIBE di TV berubah jadi SUBSCRIBED, lonceng berbunyi, kamera push ke TV | Penutup semua video |

## Latar siap pakai di `sets.tsx`
- `LivingRoom({ f, screen, tvGlow, children })`: `children` digambar di antara sandaran dan dudukan sofa, jadi tokoh duduk di sofa. `screen` diisi konten TV 528x312.
- `NewsScreen({ f, banner })`: studio berita dengan anchor. `banner` 0-1.5 untuk skala banner BREAKING NEWS.
- `HQ({ f, door, sign, children, front })`: `door` 0-1 membuka pintu kaca, `sign` nama perusahaan sebagai teks biasa.
- `PressRoom({ f, day, month, portrait, portraitCast, children, reporters })`: `children` digambar di belakang podium.
- `Reporters({ f, hands, flashes })`: deret kepala wartawan tampak belakang di bawah layar.
- `Street({ f, children })`: fasad toko, awning, dan trotoar.
- `Pigeon({ x, y, f, flip })`: merpati yang mematuk.

## Properti di `kit.tsx`
`Skyline` (kota siang/malam dengan jendela menyala), `Cloud`, `Tree`, `Plant`, `Placard` (papan demo atau koran, `paper`, `stick`), `ChipIcon`, `Crate` (peti kayu bergambar chip), `TextCard`, `Cam`, `Finish`.

## Ide latar baru (gambar dengan bahasa visual yang sama)
Rumah sakit, ruang kelas, pasar, stadion, ruang server, pabrik, bandara, kantor polisi atau pengadilan, studio podcast, rumah warga, sawah, kafe. Pakai bentuk datar, garis tepi `O` 4-6 px, satu sumber cahaya hangat, dan detail kecil yang hidup (jam, tanaman, burung, lampu berkedip).
