# Deployment 30 November 2026

Zona waktu: Asia/Bangkok (UTC+7). Pembaruan disetujui pemilik untuk deploy dan push ke GitHub. Commit aplikasi: `1dc5e2c` pada branch `main`, repositori https://github.com/legaltechagency-bot/Legal-Tech-Agency. Hosting menggunakan Netlify; domain resmi tetap https://legaltechagency.my.id/.

## Sebelum Publikasi

- Suite `node --test legal-tech-agency-project/tests/web.test.js`: 18 lulus, 0 gagal.
- Build produksi berhasil dengan `node legal-tech-agency-project/scripts/build.js`.
- GitHub menerima push `0c47705..1dc5e2c` ke `main`.
- Rincian berkas aplikasi dan dokumentasi ada pada diff commit tersebut. Tidak ada dependency, database, akun pengguna, atau analytics baru.

## Verifikasi Publik Setelah Push

| Path | HTTP | Canonical | Meta robots |
| --- | --- | --- | --- |
| `/` | 200 | `https://legaltechagency.my.id/` | `index, follow, max-image-preview:large` |
| `/layanan/website-yayasan` | 200 | URL domain resmi dengan path yang sama | `index, follow, max-image-preview:large` |
| `/layanan/pendirian-yayasan` | 200 | URL domain resmi dengan path yang sama | `index, follow, max-image-preview:large` |
| `/portofolio/wbs-digital-operations` | 200 | URL domain resmi dengan path yang sama | `index, follow, max-image-preview:large` |
| `/robots.txt` | 200 | Tidak berlaku | Tidak berlaku |
| `/sitemap.xml` | 200 | Tidak berlaku | Memuat empat URL di atas |

Empat halaman HTML tidak mengirim redirect atau X-Robots-Tag yang bertentangan. Title beranda publik sudah `Legal Tech Agency Tangerang | Legalitas & Digitalisasi`.

Konten empat halaman HTML, `styles.css`, `contact.js`, dan `app.js` cocok dengan build lokal setelah normalisasi BOM dan akhir baris Windows/Linux. Aset logo cocok melalui SHA-256. Pemeriksaan awal checksum teks mentah berbeda karena format teks; perbandingan ordinal setelah normalisasi lulus. Tidak ada perbedaan konten aplikasi yang ditemukan pada berkas yang dibandingkan.

Tautan WhatsApp pada HTML publik mengarah ke `https://wa.me/6285181760072`: 23 pada beranda, 4 pada Website Yayasan, 4 pada Pendirian Yayasan, dan 2 pada studi kasus WBS. Pesan khusus layanan dan pengodean URL diuji suite otomatis. JSON-LD Organization publik dapat diparse dan nama/URL cocok dengan identitas resmi. Tidak ada pesan WhatsApp yang dikirim dan jumlah tautan bukan jumlah klik atau lead.

## Redirect dan Batas Publikasi

- `https://legaltechagency.netlify.app/layanan/website-yayasan` mengirim 301 ke `https://legaltechagency.my.id/layanan/website-yayasan`.
- `https://www.legaltechagency.my.id/layanan/website-yayasan` mengirim 301 ke URL resmi yang sama.
- `/admin.html` mengirim 404.
- `/reports/geo/2026-11-30/BASELINE.md` mengirim 404 di website publik. Laporan tetap tersedia di sumber GitHub, bukan allowlist output build.
- Baseline GEO 30 November 2026 merupakan snapshot sebelum publikasi, tidak diubah menjadi hasil pengujian pascapublikasi.
- Analytics belum terpasang/diaktifkan. Trafik ChatGPT dan klik WhatsApp masih belum terukur.
- Tidak dilakukan pengujian Google AI ulang, pemeriksaan indeks Google, atau permintaan pengindeksan pada tahap deploy ini. HTTP 200, canonical, dan sitemap bukan bukti halaman telah diindeks.

Dokumentasi status disinkronkan melalui commit terpisah dengan `[skip netlify]` karena tidak mengubah output website.
