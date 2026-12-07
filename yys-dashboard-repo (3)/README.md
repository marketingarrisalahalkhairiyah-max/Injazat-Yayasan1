# Dashboard Program Yayasan Arrisalah

Website statis dua bahasa (Indonesia / Arab): ringkasan program, peta penyebaran, titik lapangan.

## Isi repositori
```
index.html        <- WEBSITE (satu file, siap tayang; ini yang dibuka pengunjung)
.nojekyll         <- agar GitHub Pages menayangkan apa adanya
netlify.toml      <- konfigurasi Netlify (opsional)
build.py          <- menggabungkan src/ menjadi index.html
firestore.rules   <- (tahap berikutnya) aturan keamanan database
README.md
src/              <- BAHAN EDIT (tidak ditayangkan langsung)
  index.html
  css/style.css   <- tampilan dan warna
  js/app.js       <- logika, teks dua bahasa, angka awal
  data/points.json<- titik sumur, masjid, da'i
  assets/logo.png
```

## Menayangkan di GitHub Pages
1. Unggah SEMUA isi folder ini ke akar repositori (index.html harus terlihat di halaman utama repositori).
2. Settings > Pages > Source: **Deploy from a branch** > Branch **main** > folder **/ (root)** > Save.
3. Tunggu 1-3 menit. Alamat: `https://NAMAUSER.github.io/NAMAREPO/`
(Repositori private memerlukan paket berbayar untuk Pages; alternatifnya Netlify.)

## Peta
Peta memakai Leaflet + OpenStreetMap (butuh internet). Jika pustaka gagal dimuat, otomatis dipakai peta SVG sederhana.

## Mengedit
Ubah file di `src/`, lalu jalankan `python3 build.py` untuk memperbarui `index.html`, kemudian commit.
Atau edit langsung `index.html` untuk perubahan kecil.

## Wajib sebelum dipublikasikan
1. Data titik memuat nama da'i dan imam: pakai repositori private atau hapus data pribadi.
2. Login admin (`ADMIN_EMAIL`, `ADMIN_PASS` di js/app.js) hanya contoh: ganti dengan Firebase Authentication.
3. Data hasil edit admin tersimpan di browser (localStorage): pindahkan ke Firestore agar dilihat semua pengunjung.
