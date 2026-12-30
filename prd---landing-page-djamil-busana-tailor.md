# PRD — Landing Page Djamil Busana Tailor

## 1. Ringkasan Produk

* **Nama Brand:** Djamil Busana Tailor
* **Domain Target:** `https://djamiltailor.biz.id` (hosting di Vercel, terhubung ke Profil Bisnis Google dengan parameter UTM `?utm_source=google&utm_medium=gbp`)
* **Tujuan Utama:** Membangun kepercayaan instan dari rekam jejak puluhan tahun dan mengarahkan pengunjung ke **WhatsApp `0838-9652-7878`** (serta Google Maps) tanpa fitur kompleks.
* **Audiens Target:**
  * Pelanggan perorangan di sekitar Pondok Petir, Bojongsari, Sawangan, dan Pamulang (kebaya, baju mengajar, jas/kemeja, permak).
  * Calon klien B2B / kelompok kecil (guru, kantor, panitia acara, sekolah) yang membutuhkan bukti kredibilitas sebelum menghubungi.

## 2. Non-Goals (Scope yang Sengaja Dibatasi)

* Tidak ada login/akun pelanggan, *checkout* e-commerce, keranjang belanja, atau *payment gateway*.
* Tidak ada *dashboard* admin atau *order tracking* berbasis database di MVP.
* Tidak ada multi-bahasa atau *blog CMS* penuh.

## 3. Kebutuhan Fungsional (MVP)

1. **Header Sticky Minimalis:** Brand mark `Djamil Busana Tailor`, navigasi *anchor* (`#layanan`, `#portofolio`, `#lokasi`), dan tombol `Chat WhatsApp`.
2. **Hero Asimetris:** *Eyebrow* lokasi & pengalaman, *headline* berbasis presisi, 2 CTA (`Konsultasi WhatsApp`, `Lihat Hasil Jahitan`), *micro-trust* (rating `5,0`, jam buka `08.00–21.00 WIB`), dan *frame* foto utama `4/5` atau `16/10`.
3. **Trust Strip:** Ringkasan ulasan nyata (pengalaman *owner*, kebaya, baju mengajar), area layanan, dan jam operasional.
4. **Layanan Inti (4 Kartu):**
   * Jahit Kebaya
   * Baju Mengajar & Seragam
   * Jas & Kemeja
   * Permak & Perbaikan
   * Setiap kartu memiliki tombol `Tanya via WhatsApp` dengan *prefilled message* (`https://wa.me/6283896527878?text=...`) berisi nama layanan dan catatan singkat opsional.
5. **Galeri Portofolio Terkurasi:** Grid foto dengan *filter* kategori (`Semua`, `Kebaya`, `Seragam`, `Jas & Kemeja`, `Permak`), rasio foto tetap, dan *caption* singkat.
6. **Alur Kerja 3 Langkah:** Kirim Referensi / Ukur → Penjahitan & Fitting → Ambil / Kirim.
7. **FAQ Accordion:** Membawa bahan sendiri, estimasi hari, pembayaran (tunai/transfer/QRIS bila aktif), dan pesanan seragam.
8. **Lokasi & Footer:** Alamat `Jalan Reni Jaya Barat 1A, Pd. Petir, Kec. Bojongsari, Kota Depok, Jawa Barat 16517`, *embed* Maps, tombol `Rute Google Maps` (`ChIJ65EMn2DvaS4ReVv1C-3WyIY`), tautan ulasan, dan **Sticky Mobile CTA Bar** (tidak menutupi *footer* di lebar `390px`).

## 4. Kebutuhan Desain & Anti-"AI Slop"

* **Warna:** Background `#FAF8F4`, surface `#F1ECE3`, dark section `#1C1B19`, teks `#1C1B19` & `#5C5852`, aksen `#7A5C38`.
* **Tipografi:** `Fraunces` (heading) + `Plus Jakarta Sans` (body) lewat `next/font/google`; gunakan `tabular-nums` untuk harga, jam, dan rating.
* **Aturan Visual:** Tanpa *neon*, tanpa *glassmorphism*, tanpa *gradient* ramai, tanpa *drop shadow* berat; gunakan *hairline border* `1px` dan hormati `prefers-reduced-motion`.

## 5. Kebutuhan SEO, GEO & Teknis

* **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, `lucide-react`.
* **Metadata & Routing:** `metadata`, `OpenGraph`, `robots.ts`, `sitemap.ts`, *canonical* ke `https://djamiltailor.biz.id`.
* **Structured Data (JSON-LD):** `LocalBusiness` / `Tailor` (koordinat `-6.363524, 106.7278034`, telepon `+6283896527878`, jam buka `08:00-21:00`) + `FAQPage`.
* **Performa:** Gambar di `public/images/` terkompresi (`WebP`/`AVIF`), pertimbangkan `images: { unoptimized: true }` untuk menghemat kuota *free-tier* Vercel, serta siapkan pelacakan klik WhatsApp/Maps.

## 6. Kriteria Penerimaan (Definition of Done)

* Build `npm run lint` dan `npm run build` lolos tanpa error.
* Tampilan `390x844` dan `1440x900` bebas *horizontal overflow* dan *sticky* WA bar tidak menutupi *footer*.
* Semua tautan `wa.me/6283896527878` menghasilkan pesan bahasa Indonesia yang rapi.
* JSON-LD valid dan `sitemap.xml` + `robots.txt` dapat diakses.