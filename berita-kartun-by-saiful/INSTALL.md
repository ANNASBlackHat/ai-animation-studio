# Cara pasang skill "Berita Kartun by Saiful" (/berita-kartun-by-saiful)

Skill ini untuk **Claude Code**. Kamu cukup kasih naskah, lalu Claude membuat video berita atau explainer kartun 2D (16:9, 60 fps, sekitar 1 menit). Isinya tokoh-tokoh kartun, cerita yang pindah dari satu tempat ke tempat lain, voice over, musik, dan efek suara. Video dibuka dengan BREAKING NEWS dan ditutup dengan ajakan subscribe.

## 1. Pasang
1. Extract `berita-kartun-by-saiful-skill.zip`.
2. Salin folder `berita-kartun-by-saiful` ke folder skills Claude Code:
   - Windows: `C:\Users\<nama-kamu>\.claude\skills\berita-kartun-by-saiful\`
   - macOS/Linux: `~/.claude/skills/berita-kartun-by-saiful/`

   Hasil akhirnya harus ada file `...\.claude\skills\berita-kartun-by-saiful\SKILL.md`.
3. Tutup Claude Code, lalu buka sesi baru.

## 2. Kebutuhan di komputer
- **Node.js 18 ke atas** (https://nodejs.org).
- Internet saat pertama kali jalan. Skill akan mengunduh Remotion, Chrome headless (sekitar 120 MB), dan model whisper untuk timing kata (sekitar 470 MB, hanya kalau voice over tidak dibuat lewat API ElevenLabs).
- **Voice over**, pilih salah satu:
  - **ElevenLabs connector/MCP** di Claude, kalau ada. Claude akan memilih suara dan membuat VO otomatis (memakai kredit ElevenLabs kamu).
  - **API key ElevenLabs**: set environment variable `ELEVENLABS_API_KEY`, lalu sebutkan voice ID dari Voice Library.
  - **Rekaman suara sendiri** (mp3/wav). Sebutkan path file-nya.
- Opsional: Python dan Pillow (`pip install pillow`) supaya Claude bisa membuat contact sheet saat mengecek hasil.

## 3. Pakai
Buka folder kosong untuk proyek video, lalu ketik:
```
/berita-kartun-by-saiful naskah.txt suara cowok bahasa Indonesia gaya pembawa berita, output video-berita.mp4
```
atau tempel naskahnya langsung setelah `/berita-kartun-by-saiful`.

Claude akan:
1. membuat proyek Remotion;
2. membuat voice over;
3. mengambil timing setiap kata;
4. menyusun storyboard (tempat, tokoh, dan aksi per kalimat);
5. menggambar adegan;
6. mengecek hasil lewat gambar still;
7. merender MP4.

## Catatan
- Gaya visualnya kartun datar tanpa foto asli dan tanpa logo. Tokoh publik digambar sebagai karikatur kartun sederhana.
- Tulisan di layar hanya 1-2 kali, berupa kartu hitam dengan huruf tulisan tangan.
- Render 1 menit video 60 fps sekitar 3-6 menit, tergantung komputer.
- Musik latar dibuat otomatis dari kode, jadi bebas hak cipta.
