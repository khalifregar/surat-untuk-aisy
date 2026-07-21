# Surat untuk Aisy

Halaman statis berisi sepucuk surat untuk Rihadatul Aisy Mardiyah.

## Alur halaman

1. **Intro** — sapaan dan tombol untuk membuka pesan.
2. **Pertanyaan** — tombol "Enggak dulu deh" menghindar setiap kali disentuh, sambil menampilkan gelembung godaan. Tombol "Mau, dong!" ikut membesar.
3. **Jawaban** — hujan kelopak, konfeti, hati, lalu isi suratnya.

## Struktur

```
index.html          markup tiap tahap halaman
css/base.css        design token, reset, layout dasar
css/animations.css  seluruh @keyframes
css/components.css  kartu, judul, tombol
css/letter.css      bagian surat dan perayaan
css/decorations.css ornamen mengambang, partikel, tombol musik
js/config.js        seluruh nilai yang bisa disetel (musik, ornamen, perayaan, dodge)
js/random.js        helper angka acak
js/scene-manager.js perpindahan antar tahap
js/music-player.js  kontrol musik latar
js/ambient-decor.js ornamen mengambang di latar
js/celebration.js   kelopak, konfeti, dan hati
js/dodge-button.js  perilaku tombol yang menghindar
js/main.js          perakitan seluruh modul
audio/              musik latar
```

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server statis:

```bash
python -m http.server 8000
```

Lalu buka <http://localhost:8000>.

## Menyetel isi

Sebagian besar perilaku diatur lewat `js/config.js` — termasuk gaya tombol
menghindar (`CONFIG.dodge.style`: `kabur`, `ngilang`, atau `kekecilan`),
volume musik, jumlah kelopak, dan daftar ornamen latar.
