# FixForge — Website Service Gadget (Demo)

Demo website service untuk **laptop, PC, HP Android, iPhone, MacBook,
tablet/iPad, printer, dan konsol game**. Bahasa UI: Bahasa Indonesia.

> **Ini demo, bukan toko nyata.** Semua harga adalah rentang contoh (IDR),
> tidak ada nomor WhatsApp/alamat/testimoni asli, dan booking hanya tersimpan
> di `localStorage` browser pengunjung. Tidak ada data yang terkirim ke server.

## Fitur

- **Katalog layanan** — cari + filter perangkat/kategori, estimasi harga
  contoh, durasi, catatan penting per layanan.
- **Cek kerusakan (damage checker)** — pilih perangkat + gejala, dapat
  kemungkinan penyebab, urgensi, estimasi contoh, cek aman mandiri, tanda
  bahaya, dan tombol booking yang terisi otomatis.
- **32 panduan service DIY** — mencakup kedelapan kategori perangkat
  (termasuk tablet/iPad dan konsol game): alat, part, peringatan
  keselamatan, langkah checklist (progres tersimpan lokal), pengujian
  setelah perbaikan, dan kondisi berhenti/serahkan ke teknisi.
- **Booking lokal** — validasi form, kode tiket otomatis, timeline status,
  dan tombol **salin pesan booking untuk WhatsApp** (tanpa nomor palsu).
- **Lacak tiket** — menemukan tiket yang dibuat di browser ini, plus tiket
  contoh bawaan `FF-DEMO-001`.
- Proses service, FAQ, dan halaman keselamatan (baterai mengembung, kena air,
  backup data, bahaya PSU/kapasitor, garansi & part pairing).

## Struktur

```
index.html                  halaman utama (satu halaman, anchor sections)
404.html                    halaman tidak ditemukan (self-contained)
icon.svg                    ikon brand
manifest.webmanifest        PWA manifest dasar
robots.txt / sitemap.xml    SEO dasar (canonical GitHub Pages)
.nojekyll                   matikan pemrosesan Jekyll di GitHub Pages
assets/css/styles.css       semua styling (tanpa framework/CDN/font eksternal)
assets/js/data.js           SEMUA konten: perangkat, layanan, diagnosis, panduan
assets/js/app.js            logika UI: render, filter, checker, booking, tracking
tests/check.mjs             test integritas data & struktur (Node, tanpa dependensi)
```

Semua path aset relatif, jadi aman di subpath GitHub Pages
(`https://phantomzero-x.github.io/fixforge-service/`).

## Menjalankan lokal

Butuh server statis sederhana (membuka `file://` juga bisa, tapi server
lebih mirip produksi):

```bash
cd fixforge-service
python3 -m http.server 8000
# buka http://localhost:8000
```

## Test

```bash
node tests/check.mjs
```

Memeriksa: file wajib, jumlah & integritas data (layanan/panduan/diagnosis),
ID & anchor penting, path relatif, tidak ada link `wa.me`/nomor telepon
palsu, label demo, dan konten keselamatan.

## Menjadikan bisnis nyata (kustomisasi)

1. **Nama & kontak** — edit `CONFIG` di paling atas `assets/js/data.js`
   (`brand`, `tagline`, dan `whatsappNumber` — isi digit saja dengan kode
   negara). Lalu ubah tombol "Salin pesan booking" di `assets/js/app.js`
   menjadi link `https://wa.me/<nomor>?text=<pesan ter-encode>` bila ingin
   langsung membuka WhatsApp. Hapus label DEMO di `index.html`
   (demo-bar, hero panel, footer, FAQ pertama).
2. **Harga** — ubah `priceMin`/`priceMax`/`duration`/`notes` pada `SERVICES`
   dan `DIAGNOSES` di `assets/js/data.js` dengan harga tokomu yang sebenarnya.
3. **Layanan/panduan** — tambah/edit entri di `SERVICES`, `DIAGNOSES`,
   `GUIDES`, `FAQS` pada file yang sama; UI merender otomatis. Pastikan
   `device` dan `serviceId` merujuk ke ID yang ada (test akan menangkap
   kalau salah).
4. **Domain** — ganti canonical di `index.html`, `robots.txt`, dan
   `sitemap.xml` bila pindah dari GitHub Pages.
5. **Booking sungguhan** — versi demo sengaja tanpa backend. Untuk menerima
   booking betulan, sambungkan form ke backend/form service pilihanmu dan
   jangan simpan data pelanggan hanya di browser.

## Catatan keselamatan konten

Panduan di situs ini menekankan: cabut listrik sebelum bongkar, baterai
mengembung = berhenti charge dan jangan ditekan/ditusuk, kena air = matikan
dan jangan charge (beras bukan solusi), backup sebelum install ulang/recovery,
peringatan garansi & part-pairing iPhone/MacBook, dan bahaya kapasitor
PSU/printer. Tidak ada konten bypass kunci layar/FRP/IMEI/activation lock.
