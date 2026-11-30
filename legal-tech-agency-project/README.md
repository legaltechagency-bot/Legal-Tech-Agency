# Legal Tech Agency: Website Statis

Laman profil dan layanan dengan konsultasi melalui WhatsApp PIC +62 851-8176-0072. Tidak ada akun, dashboard admin, Insight, formulir, database, Supabase, atau penyimpanan data browser. Konten utama, produk, dan FAQ sudah tersedia di HTML tanpa JavaScript.

## Build dan Preview

Dari folder ini:

```powershell
node scripts/build.js
node --test tests/web.test.js
node scripts/preview.js
```

Tidak diperlukan pemasangan dependency. Node.js 22 atau lebih baru hanya diperlukan untuk build, tes, dan preview lokal; hasil build berjalan sebagai HTML/CSS/JavaScript statis. Hanya folder `public` yang dipublikasikan.

## Netlify

Hubungkan proyek Netlify yang sudah ada ke branch `main` repositori GitHub. Gunakan root repositori (`./`) sebagai Base directory dan kosongkan Package directory agar Netlify memakai `../netlify.toml`.

Build command: `node legal-tech-agency-project/scripts/build.js`.
Publish directory: `legal-tech-agency-project/public`.

Build menyalin `_headers` ke `public` sehingga header keamanan dan cache ikut dalam deploy Git maupun ZIP. Preview lokal juga membaca file tersebut. Website tetap statis dan tidak membutuhkan backend.

## Domain dan SEO

Build menentukan origin dari `SITE_URL` atau `site.config.json`. URL preview sementara tidak dipakai sebagai canonical. Untuk domain khusus, gunakan URL HTTPS lengkap di `SITE_URL` lalu redeploy.

URL produksi ditetapkan ke `https://legaltechagency.my.id/`. Hosting tetap pada proyek Netlify `legaltechagency`. Build menghasilkan canonical URL, Open Graph, sitemap, dan robots.txt untuk domain resmi ini. Beranda memakai microdata WebSite/LocalBusiness serta JSON-LD Organization yang dibuat dengan JSON.stringify pada tahap build. LocalBusiness dan Organization memakai ID entitas yang sama. JSON-LD berupa data non-eksekusi di HTML awal; CSP tetap tanpa unsafe-inline/unsafe-eval.

Judul beranda kini `Legal Tech Agency Tangerang | Legalitas & Digitalisasi`. Pembuka menekankan basis Tangerang dan pendampingan yayasan/UMKM; rincian layanan AI dan layanan lain tetap ada. Kontak menampilkan merek, situs resmi, alamat, PIC, dan profil Instagram/Facebook/TikTok. Pada 2026-11-30, pemilik mengonfirmasi handle `@legaltechagency` untuk semua platform; tiga URL profil tersebut disimpan pada `sameAs` di `site.config.json` dan juga tampil di halaman. Pembacaan profil secara publik oleh alat dibatasi platform, sehingga konfirmasi ini berasal dari pemilik, bukan klaim audit isi profil secara independen. URL LinkedIn dan Google Business Profile belum ditambahkan karena belum ada URL lengkap yang terkonfirmasi. Tautan Google Maps yang ada tetap merupakan tautan lokasi dan tidak diasumsikan sebagai profil sameAs.

Sitemap build lokal berisi beranda, `/layanan/website-yayasan`, `/portofolio/wbs-digital-operations`, dan `/layanan/pendirian-yayasan`. Halaman layanan dan studi kasus memiliki canonical sendiri tanpa ekstensi `.html`; build menyiapkan HTML statis di subfolder `public`, lalu `_redirects` dan preview lokal memakai rewrite 200 untuk URL tersebut. Halaman kebijakan (termasuk Disclaimer) tetap memakai `noindex, follow` dan tersedia melalui footer.

Halaman website yayasan disiapkan pada 2026-11-29 dan dipublikasikan pada 2026-11-30. Harga paket dan jadwal pasti tidak dicantumkan karena belum tersedia. Ketentuan pemegang akun domain/hosting, akses yang diserahkan, dan tanggung jawab perpanjangan perlu dikonfirmasi tertulis; ketentuan publik LTA saat ini merujuk proposal atau perjanjian terpisah. Opsi formulir, pengelolaan konten, serta maintenance tidak dinyatakan otomatis termasuk.

Halaman pendampingan pendirian yayasan dipublikasikan pada 2026-11-30. Sumber resmi ditinjau pada 2026-11-29 dan ditautkan di halaman. Checklist persiapan konsultasi bukan daftar persyaratan hukum final; LTA dibedakan dari kewenangan notaris dan instansi. Harga, tarif PNBP, jaminan pengesahan, atau jumlah hari penyelesaian tidak dipublikasikan. Catatan sumber dan batas verifikasi awal ada di `LEGAL-REVIEW-PENDIRIAN-20261129.md`.

Studi kasus WBS disiapkan pada 2026-11-29 dan dipublikasikan pada 2026-11-30. Sumbernya hanya ringkasan WBS pada beranda. Visual memakai `assets/legal-tech-operations-illustration.png` yang sudah ditampilkan di beranda, dengan keterangan mockup, bukan tangkapan layar sistem aktif. Status proyek adalah uji coba; status penggunaan tujuh komponen belum dirinci, bukan diasumsikan selesai atau belum dibuat. Hasil tetap kualitatif sesuai ringkasan. Data tambahan yang perlu dikonfirmasi sebelum memperluas klaim: status tiap komponen, bukti penerimaan/serah terima, tanggal rilis dan URL website WBS, serta catatan pengukuran dampak dengan periode dan pembanding. Tidak ada identitas lengkap, data donatur, atau dokumentasi internal yang ditambahkan. Tautan layanan Website Yayasan tidak dimaksudkan sebagai bukti fitur yang sudah dibangun di WBS.

Pembaruan multipage dan SEO dipublikasikan dari commit `1dc5e2c` melalui GitHub/Netlify. Hasil verifikasi publik 30 November 2026 tersedia di [catatan deployment](DEPLOYMENT-20261130.md). Baseline GEO tetap menyimpan keadaan sebelum publikasi dan tidak ditimpa oleh hasil deploy.

Properti Domain `legaltechagency.my.id` sudah diverifikasi melalui TXT DNS di Google Search Console untuk `legaltechagency@gmail.com` pada 2026-11-26. Pertahankan record TXT verifikasi. Sitemap telah dikirim; uji langsung Google berhasil mengambilnya, tetapi laporan sitemap masih menampilkan kegagalan pengambilan. Verifikasi kepemilikan bukan bukti homepage sudah diindeks. Panduan dan status terperinci tersedia di `SEO-GUIDE.md`.

`_redirects` ikut dalam output build agar alamat Netlify lama dan `www.legaltechagency.my.id` dialihkan ke domain resmi. Petunjuk record DNS Domainesia ada di README root repositori.

## Baseline GEO

Baseline pra-publikasi 30 November 2026, sepuluh pertanyaan calon klien, hasil Google AI Mode yang benar-benar diamati, status ChatGPT Search, dan audit analytics tersedia di [laporan GEO](reports/geo/2026-11-30/BASELINE.md). Bukti JSON dan gambar disimpan bersama laporan, di luar output publik. Analytics belum terkonfigurasi; kunjungan ChatGPT dan klik WhatsApp belum terukur, bukan nol.

## Mengubah Konten

Edit `index.html` untuk isi website, `styles.css` untuk tampilan, dan `contact.js` untuk pesan WhatsApp. Layanan, FAQ, alamat, serta nomor PIC ada di HTML. Setelah perubahan, jalankan build atau push ke branch yang terhubung dengan Netlify untuk redeploy.

Desain menggunakan aset lokal. Google Maps dan WhatsApp memerlukan internet. Publikasi hanya menggunakan output build; backup demo, ZIP, log, dokumentasi, dan alat pengujian bukan konten publik.

Deploy manual: unggah `legal-tech-agency-static-public.zip` di tab Deploys proyek Netlify yang sudah ada. Jangan unggah ZIP proyek atau backup demo sebagai konten publik.
