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

## Injazat (1423-1447 H) dan sinkron Google Sheets
Menu **Injazat** berisi kartu ringkasan per program, diagram batang per tahun, diagram lingkaran per kelompok, dan tabel tahun demi tahun.

Agar data di dashboard **otomatis mengikuti spreadsheet** untuk semua pengunjung:
1. Unggah `template-injazat.xlsx` ke Google Drive dan buka dengan Google Sheets (sudah berisi data injazat Anda).
2. File > Bagikan > **Terbitkan ke web** > pilih lembar **Injazat** dan format **CSV** > Publikasikan > salin tautannya.
3. Buka `config.js` di GitHub, isi `sheetUrl: "TAUTAN-TADI"`, commit. Selesai: dashboard membaca spreadsheet saat dibuka dan menyegarkan diri tiap 5 menit.
4. Selanjutnya cukup edit sel di Google Sheets. Baris baru = program baru, kolom tahun baru (mis. 1448) = tahun baru; keduanya otomatis muncul.

Aturan kolom (baris pertama): `kode, nama_id, nama_ar, satuan_id, satuan_ar, grup, ikon, 1423, 1424, ...`
`grup` diisi salah satu dari: pangan, infra, dakwah, quran, orang (atau kosong).

Saat tersambung ke spreadsheet, tabel di dashboard dibuat hanya-baca (sumber kebenarannya spreadsheet). Tanpa tautan, admin bisa mengedit sel langsung (tersimpan di browser admin) atau mengimpor Excel.

## Peta
Peta memakai Leaflet + OpenStreetMap (butuh internet). Jika pustaka gagal dimuat, otomatis dipakai peta SVG sederhana.

## Cara admin (versi contoh)
Klik tombol Admin di kanan atas, masuk dengan `admin@arrisalah.org` / `admin123` (ganti di js/app.js). Di tiap program muncul kotak putus-putus emas berisi tombol: Indikator Baru, Daerah (+), Template Excel, dan Impor Excel.

## Mengedit
Ubah file di `src/`, lalu jalankan `python3 build.py` untuk memperbarui `index.html`, kemudian commit.
Atau edit langsung `index.html` untuk perubahan kecil.

## Wajib sebelum dipublikasikan
1. Data titik memuat nama da'i dan imam: pakai repositori private atau hapus data pribadi.
2. Login admin (`ADMIN_EMAIL`, `ADMIN_PASS` di js/app.js) hanya contoh: ganti dengan Firebase Authentication.
3. Data hasil edit admin tersimpan di browser (localStorage): pindahkan ke Firestore agar dilihat semua pengunjung.
