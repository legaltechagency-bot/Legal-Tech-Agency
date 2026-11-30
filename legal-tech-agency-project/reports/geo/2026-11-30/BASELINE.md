# Baseline GEO Legal Tech Agency

Tanggal observasi: **30 November 2026**. Zona waktu: **Asia/Bangkok (UTC+7)**. Domain resmi: https://legaltechagency.my.id/. Status: sebelum publikasi halaman layanan dan studi kasus baru. Tidak ada push atau deploy pada tahap ini.

## Ringkasan hasil teramati

| Ukuran | Hasil awal | Batas interpretasi |
| --- | --- | --- |
| Google AI Mode, pertanyaan tanpa merek | LTA disebut pada **0 dari 8** jawaban | Satu putaran, bukan ukuran seluruh pasar atau peringkat Google |
| Google AI Mode, pertanyaan bermerek | LTA disebut pada **2 dari 2** jawaban | Nama LTA sudah diberikan di pertanyaan; bukan penemuan merek secara organik |
| Tautan domain resmi pada jawaban AI Mode | **0 dari 10** jawaban dalam tautan yang tertangkap | Panel sumber tersembunyi tidak diasumsikan sudah diperiksa |
| Akurasi jawaban bermerek | **2 sebagian akurat** | Kontak atau layanan inti cocok, tetapi identitas sosial dan sebagian rincian tidak cocok/terkonfirmasi |
| ChatGPT Search | **Belum diuji** untuk seluruh 10 pertanyaan | Sesi browser tamu; mode Search tidak terverifikasi dalam sesi ini |
| Kunjungan dari ChatGPT dan klik WhatsApp | **Belum terukur (N/A)** | Tidak ada konfigurasi analytics; bukan nol kunjungan atau nol klik |

Baseline ini tidak menyimpulkan status indeks Google. Status indeks harus berasal dari URL Inspection, bukan ada/tidaknya penyebutan di jawaban AI.

## Metode dan bukti

- Sepuluh pertanyaan diajukan satu per satu pada Google AI Mode berbahasa Indonesia, masing-masing melalui percakapan baru. Akun Google yang sama digunakan, tanpa menghubungkan aplikasi konten pribadi.
- Lokasi pencarian tidak dikunci dan model tidak dicatat oleh UI. Hasil dapat dipengaruhi akun, lokasi, waktu, serta variasi jawaban. Ini adalah satu observasi per pertanyaan, bukan pengukuran berulang.
- Teks pertanyaan dikeluarkan dari jawaban sebelum pemeriksaan penyebutan LTA, agar pertanyaan bermerek tidak dihitung sebagai penyebutan jawaban.
- [Data mentah gabungan](google-ai-mode-results.json) menyimpan pertanyaan, teks jawaban yang terlihat, tautan yang tertangkap, dan URL halaman pengujian. JSON per pertanyaan dan tangkapan layar Q01-Q10 tersimpan di folder ini. Teks mentah dapat memuat label UI dan cuplikan sumber; isinya bukan klaim yang disetujui LTA.
- Kolom URL di bawah menampilkan contoh sumber yang terlihat, bukan daftar lengkap. Daftar tautan lengkap yang tertangkap tersedia pada JSON masing-masing. Tautan bantuan/kebijakan Google bukan sumber substansi jawaban.
- Tidak dilakukan penilaian kebenaran menyeluruh atas vendor lain. "Belum diverifikasi" berbeda dari "salah", dan "LTA tidak disebut" berbeda dari platform yang tidak diuji.
- [Bukti sesi ChatGPT](chatgpt-session-unavailable.jpg): halaman tamu dengan tombol masuk/daftar; tidak ada prompt yang dikirim. Ini tidak menyatakan Search selalu memerlukan login.

## Sepuluh pertanyaan tetap

| ID | Kelompok | Pertanyaan |
| --- | --- | --- |
| Q01 | Website yayasan, tanpa merek | Siapa yang bisa membantu membuat website yayasan di Tangerang? |
| Q02 | Fitur website, tanpa merek | Fitur apa yang sebaiknya ada di website yayasan untuk menampilkan profil dan program? |
| Q03 | Serah terima, tanpa merek | Kalau memakai jasa pembuatan website yayasan, siapa yang memegang domain dan akses hosting setelah selesai? |
| Q04 | Maintenance, tanpa merek | Apa yang perlu ditanyakan tentang maintenance website yayasan dan biaya perpanjangan domain? |
| Q05 | Pendirian yayasan, tanpa merek | Bagaimana pendampingan pendirian yayasan di Tangerang, dan kapan harus melibatkan notaris? |
| Q06 | Persiapan konsultasi, tanpa merek | Apa yang perlu disiapkan calon pengurus sebelum konsultasi pendirian yayasan? |
| Q07 | Sistem administrasi, tanpa merek | Bisakah sistem administrasi yayasan menggabungkan data donatur, arsip, dan laporan keuangan? |
| Q08 | Pemilihan sistem, tanpa merek | Bagaimana memilih penyedia sistem administrasi yayasan yang sesuai dengan alur kerja pengurus? |
| Q09 | Layanan, bermerek | Apa layanan Legal Tech Agency di Tangerang untuk yayasan dan UMKM? |
| Q10 | Kontak, bermerek | Bagaimana cara menghubungi PIC resmi Legal Tech Agency untuk konsultasi yayasan? |

## Observasi Google AI Mode

Tanggal pada setiap baris menggunakan zona waktu Asia/Bangkok. Semua baris berikut benar-benar diuji, bukan hasil perkiraan.

| ID | Tanggal | Platform | LTA disebut? | URL yang dirujuk (pilihan) dan bukti lengkap | Apakah informasinya akurat? |
| --- | --- | --- | --- | --- | --- |
| Q01 | 2026-11-30 | Google AI Mode | Tidak | [resolusiweb.com](https://resolusiweb.com/), [tangerangwebsite.id](https://tangerangwebsite.id/); [JSON](Q01-google-ai-mode.json), [gambar](Q01-google-ai-mode.jpg) | Tidak dinilai untuk LTA; rekomendasi vendor lain belum diaudit. |
| Q02 | 2026-11-30 | Google AI Mode | Tidak | [mysch.id](https://mysch.id/blog/detail/307/website-sekolah-yayasan), [ourweb.id](https://ourweb.id/website-yayasan-aktivitas-digital-organisasi/); [JSON](Q02-google-ai-mode.json), [gambar](Q02-google-ai-mode.jpg) | Belum diverifikasi menyeluruh; daftar fitur umum, bukan paket atau janji LTA. |
| Q03 | 2026-11-30 | Google AI Mode | Tidak | [digitalholic.id](https://digitalholic.id/artikel/jasa-pembuatan-website-yayasan), [sitespirit.co](https://sitespirit.co/blog/domain-dan-hosting-website-termasuk-jasa-pembuatan-website/); [JSON](Q03-google-ai-mode.json), [gambar](Q03-google-ai-mode.jpg) | Bukan kebijakan LTA. Saran kepemilikan domain tidak membuktikan ketentuan serah terima LTA. |
| Q04 | 2026-11-30 | Google AI Mode | Tidak | [imajiner.id](https://imajiner.id/blog/perpanjangan-maintenance-website), [logique.co.id](https://www.logique.co.id/blog/2026/09/11/biaya-maintenance-website/); [JSON](Q04-google-ai-mode.json), [gambar](Q04-google-ai-mode.jpg) | Belum diverifikasi; harga atau cakupan vendor lain tidak berlaku otomatis untuk LTA. |
| Q05 | 2026-11-30 | Google AI Mode | Tidak | [sriyanisuhartati.com](https://sriyanisuhartati.com/artikel/prosedur-pendirian-yayasan-sosial-keagamaan-di-kabupaten-tangerang/), [hukumonline.com](https://www.hukumonline.com/klinik/a/prosedur-pendirian-yayasan-di-indonesia-cl587/); [JSON](Q05-google-ai-mode.json), [gambar](Q05-google-ai-mode.jpg) | Belum diverifikasi sebagai panduan hukum lengkap. Klaim tahapan/waktu keterlibatan notaris perlu pemeriksaan profesional; bukan bukti ruang lingkup LTA. |
| Q06 | 2026-11-30 | Google AI Mode | Tidak | [FAQ AHU](https://portal.ahu.go.id/page/faq/faq-yayasan), [golaw.id](https://golaw.id/layanan/pendirian-yayasan/); [JSON](Q06-google-ai-mode.json), [gambar](Q06-google-ai-mode.jpg) | Ada kesalahan terverifikasi: jawaban menyebut minimal tiga suku kata, sedangkan ketentuan nama menyebut tiga kata. Klaim lain belum diaudit seluruhnya. |
| Q07 | 2026-11-30 | Google AI Mode | Tidak | Tidak ada tautan sumber eksternal yang terlihat; [JSON](Q07-google-ai-mode.json), [gambar](Q07-google-ai-mode.jpg) | Belum diverifikasi; gambaran kemampuan sistem secara umum, bukan bukti komponen LTA/WBS sudah aktif. |
| Q08 | 2026-11-30 | Google AI Mode | Tidak | Tidak ada tautan sumber eksternal yang terlihat; [JSON](Q08-google-ai-mode.json), [gambar](Q08-google-ai-mode.jpg) | Belum diverifikasi; saran pemilihan penyedia, bukan informasi spesifik LTA. |
| Q09 | 2026-11-30 | Google AI Mode | Ya | [Vercel lama/disclaimer](https://legaltechagency.vercel.app/disclaimer.html), [profil yang disebut AI](https://www.instagram.com/legaltech.id/), [reel](https://www.instagram.com/reel/DflfjoiMlaw/); [JSON](Q09-google-ai-mode.json), [gambar](Q09-google-ai-mode.jpg) | Sebagian akurat: layanan inti cocok, tetapi handle berbeda dari konfirmasi pemilik dan rincian paket tidak seluruhnya terdokumentasi. |
| Q10 | 2026-11-30 | Google AI Mode | Ya | [reel Instagram](https://www.instagram.com/reel/DflfjoiMlaw/); [JSON](Q10-google-ai-mode.json), [gambar](Q10-google-ai-mode.jpg) | Sebagian akurat: WhatsApp 0851-8176-0072 benar; handle @legaltech.id tidak sesuai dengan @legaltechagency yang dikonfirmasi pemilik. |

### Catatan pemeriksaan akurasi

1. Acuan identitas LTA: domain resmi `legaltechagency.my.id`, PIC `+62 851-8176-0072`, basis Tangerang. Pemilik mengonfirmasi handle `@legaltechagency` pada 30 November 2026. Profil dengan handle lain tidak dianggap resmi hanya karena disebut AI. Isi profil sosial belum diaudit independen secara menyeluruh.
2. Q09 menyebut layanan legalitas, website, sistem operasional, dan AI yang sesuai garis besar situs. Penyebutan domain/hosting, SSL, SEO, dan dashboard admin sebagai rincian paket tidak boleh dianggap semuanya termasuk tanpa proposal. URL Vercel lama adalah sumber yang muncul dalam jawaban, bukan domain resmi saat ini; laporan ini tidak mengasumsikan isi URL tersebut masih dapat diakses.
3. Q03: ketentuan pemegang domain, akun hosting, akses, perpanjangan, dan maintenance LTA belum terdokumentasi rinci. Perlu konfirmasi tertulis dalam proposal/perjanjian, bukan mengadopsi jawaban AI sebagai kebijakan.
4. Q06: [Permenkumham 13/2019, Pasal I perubahan Pasal 5 ayat (1a) huruf b, halaman 4 PDF](https://peraturan.bpk.go.id/Download/123915/Permenkumham%20Nomor%2013%20Tahun%202019.pdf) menetapkan minimal tiga **kata**, bukan tiga suku kata. [Metadata JDIH BPK](https://peraturan.bpk.go.id/Details/133128/permenkumham-no-13-tahun-2019) menampilkan status berlaku saat ditinjau 30 November 2026. Ini pemeriksaan satu klaim, bukan pengesahan seluruh checklist AI atau nasihat hukum individual.

## Observasi ChatGPT Search

Tidak ada hasil jawaban Search yang diamati. Kolom kosong tidak dihitung sebagai kegagalan penyebutan merek.

| ID | Tanggal pemeriksaan akses | Platform | LTA disebut? | URL dirujuk | Akurasi / status |
| --- | --- | --- | --- | --- | --- |
| Q01 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q02 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q03 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q04 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q05 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q06 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q07 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q08 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q09 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |
| Q10 | 2026-11-30 | ChatGPT Search | N/A | N/A | Belum diuji; mode Search belum terverifikasi pada sesi tamu. |

## Kondisi situs publik sebelum halaman baru terbit

Pemeriksaan GET publik tanpa mengikuti redirect pada 30 November 2026:

| URL/path pada legaltechagency.my.id | Respons | Location | Catatan |
| --- | --- | --- | --- |
| `/` | 200 | Tidak ada | Title publik masih `Legal Tech Agency | Legalitas & Solusi Digital`. |
| `/robots.txt` | 200 | Tidak ada | Dapat diambil publik. |
| `/sitemap.xml` | 200 | Tidak ada | Hanya memuat `https://legaltechagency.my.id/`. |
| `/layanan/website-yayasan` | 404 | Tidak ada | Halaman baru masih lokal. |
| `/layanan/pendirian-yayasan` | 404 | Tidak ada | Halaman baru masih lokal. |
| `/portofolio/wbs-digital-operations` | 404 | Tidak ada | Halaman baru masih lokal. |
| `/?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=geo_baseline` | 200 | Tidak ada | URL UTM diterima tanpa redirect, tetapi ini bukan bukti kunjungan tercatat di analytics. |

Tidak ada X-Robots-Tag pada tujuh respons yang diperiksa. Respons 404 halaman baru tidak diperbaiki dengan deploy pada tahap ini karena publikasi harus menunggu persetujuan. Build lokal sudah menyiapkan empat URL sitemap dan title beranda baru, tetapi tidak disamakan dengan keadaan produksi di atas.

## Audit analytics dan konversi WhatsApp

| Pemeriksaan | Temuan | Dampak |
| --- | --- | --- |
| Source HTML/JS, konfigurasi, dan HTML publik | Tidak ditemukan konfigurasi GA4/GTM atau collector analytics lainnya. Pemilik juga menyatakan tidak ada konfigurasi analytics. | Tidak ada konfigurasi analytics lama yang dapat digunakan untuk menambahkan event. |
| Netlify proyek `legaltechagency`, Web Analytics | UI menampilkan **Enable Analytics**; belum aktif. [Bukti](netlify-analytics-disabled.jpg). Tidak diaktifkan. | Tidak ada laporan analytics aktif yang dibaca sebagai baseline trafik. |
| `contact.js` | Hanya menyiapkan nomor dan pesan WhatsApp, tanpa pengiriman event klik. | Klik tidak bisa direkap per halaman layanan saat ini. |
| `_headers` | CSP `script-src 'self'` dan `connect-src 'none'`. | Collector eksternal tidak dapat disisipkan tanpa penyesuaian keamanan yang disengaja. |
| Kebijakan cookies | Tidak menggunakan cookies analytics atau penyimpanan browser untuk pelacakan. | Kebijakan harus ditinjau jika pengumpulan data kelak disetujui. |
| Uji URL `utm_source=chatgpt.com` | Respons 200, parameter tidak dibuang oleh redirect pada URL uji. | Hanya menguji penerimaan URL; tidak membuktikan attribution atau event masuk. |

**Nilai awal trafik ChatGPT, sesi per layanan, klik WhatsApp per layanan, dan conversion rate: N/A, belum terukur.** Tidak ada angka nol yang diasumsikan. Permintaan HTTP sintetis audit tidak dihitung sebagai kunjungan organik AI. Log permintaan/Observability juga bukan pengganti pengukuran sesi dan klik keluar ke WhatsApp.

[Dokumentasi Netlify Web Analytics](https://docs.netlify.com/manage/monitoring/web-analytics/overview/) menjelaskan pengumpulan sisi server dan laporan sumber/halaman. Fitur itu tidak diaktifkan di proyek ini. Laporan sumber tidak otomatis membuktikan tersedia event klik WhatsApp atau atribusi UTM khusus yang diminta.

### Rancangan pengukuran berikutnya, belum diimplementasikan

Sebelum pemasangan, pilih dan konfirmasi konfigurasi analytics, dasar pemberitahuan/consent yang sesuai, tujuan data, serta biaya bila ada. Jangan mengirim event ke endpoint kosong atau mengklaim klik terukur hanya karena menambahkan listener.

- Kunjungan: rekam landing `page_path`, `utm_source`, `utm_medium`, `utm_campaign` jika ada, dan referrer sebagai dimensi terpisah. UTM yang menyebut ChatGPT dapat dibuat siapa pun; jangan dianggap bukti pasti asal platform.
- Klik: event `whatsapp_click`, dimensi `page_path`, `service_id`, `cta_location`, serta tujuan `whatsapp`. Kelompok layanan minimal `homepage`, `website-yayasan`, `pendirian-yayasan`, dan `wbs-digital-operations` untuk studi kasus.
- Jangan kirim isi pesan WhatsApp, nama, nomor telepon calon klien, atau query mentah yang berpotensi berisi data pribadi. Klik keluar bukan bukti percakapan dimulai, lead diterima, atau transaksi terjadi.
- Tes penerimaan: buka URL UTM uji, pastikan dimensi sumber tercatat, klik masing-masing CTA dan pastikan satu event per klik dengan path yang tepat. Tandai trafik tes dan keluarkan dari laporan organik. Lakukan setelah collector terkonfirmasi, bukan pada baseline ini.

## Cara membandingkan setelah publikasi disetujui

1. Catat tanggal deploy, commit, title, canonical, sitemap, serta status 200 setiap halaman baru. Simpan terpisah dari snapshot baseline ini.
2. Ulangi Q01-Q10 persis, masing-masing percakapan baru pada platform, akun/bahasa/lokasi sebisa mungkin sama. Catat perubahan kondisi dan tanggal; simpan jawaban, URL, serta gambar baru tanpa menimpa bukti awal.
3. Bandingkan penyebutan tanpa merek dan bermerek secara terpisah, kemunculan domain resmi, akurasi handle/kontak, dan sumber lama. Jangan menyimpulkan pengaruh kausal dari satu putaran.
4. Isi ChatGPT Search hanya setelah Search benar-benar aktif dan jawaban terlihat. Jangan memakai keluaran model tanpa Search sebagai pengganti.
5. Jika analytics kelak aktif, tetapkan periode pembanding yang setara. Riwayat klik yang belum dikumpulkan tidak bisa dipulihkan dari nol; tulis tanggal mulai pengumpulan dan pisahkan kunjungan UTM dari referrer ChatGPT.

## Berkas dan batas pekerjaan

Validasi artefak lulus: 10 JSON jawaban individual cocok dengan data gabungan, 10 ID unik, 20 baris observasi platform, 23 tautan bukti relatif tersedia, dan perhitungan ulang menghasilkan 0/8 penyebutan tanpa merek, 2/2 bermerek, serta nol tautan domain resmi pada tautan jawaban yang tertangkap. Sepuluh gambar jawaban tersedia; dua gambar tambahan merekam status akses ChatGPT dan Netlify. Pemeriksaan ulang tujuh URL publik sesuai tabel HTTP di atas. Tidak ada perubahan kode aplikasi sehingga suite regresi website tidak dijalankan ulang pada tahap dokumentasi ini.

Tahap ini menambah laporan, JSON jawaban asli, dan bukti gambar; README diberi tautan laporan. Tidak ada perubahan kode aplikasi, provider analytics, akun, billing, konfigurasi hosting, push GitHub, atau deploy produksi. Laporan berada di luar allowlist build sehingga bukan bagian website publik.

Data yang masih diperlukan: konfigurasi analytics yang dipilih/disetujui; akses Search yang dapat diuji; ketentuan tertulis serah terima domain/hosting dan maintenance bila ingin menilai jawaban AI tentang kebijakan LTA. Belum ada harga, angka dampak, atau ketentuan bisnis baru yang dibuat.
