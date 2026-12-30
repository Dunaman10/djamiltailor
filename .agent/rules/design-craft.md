# Design Craft Rules — Djamil Busana Tailor

Aturan desain wajib untuk proyek Next.js App Router + TypeScript + Tailwind CSS **Djamil Busana Tailor** (`djamiltailor.biz.id`).

## 1. Estetika & Palet Warna (Editorial Tailor Heritage)

Gunakan nuansa hangat, klasik, dan presisi khas penjahit berpengalaman:

- **Background Utama:** `#FAF8F4`
- **Surface / Kartu:** `#F1ECE3`
- **Dark Section:** `#1C1B19`
- **Teks Utama:** `#1C1B19`
- **Teks Sekunder / Muted:** `#5C5852`
- **Aksen:** `#7A5C38`
- **Border:** Gunakan *hairline border* `1px` yang halus (mis. `border-[#1C1B19]/10` atau `border-[#7A5C38]/20`) untuk memisahkan elemen tanpa kontras berlebihan.

## 2. Tipografi (`next/font/google`)

- **Display / Heading:** `Fraunces`
- **Body / UI:** `Plus Jakarta Sans`
- **Angka & Data:** Wajib gunakan `tabular-nums` untuk semua angka, harga, jam operasional, dan rating (mis. `5,0`, `08.00–21.00 WIB`, `0838-9652-7878`).

## 3. Larangan Keras (Anti-"AI Slop")

- **DILARANG** memakai warna neon atau saturasi tinggi yang mencolok.
- **DILARANG** memakai *glassmorphism* (`backdrop-blur`, transparansi kaca).
- **DILARANG** memakai *gradient* ramai atau latar belakang gradasi dekoratif.
- **DILARANG** memakai *drop shadow* berat; andalkan *hairline border* `1px` dan kontras permukaan (`#FAF8F4` vs `#F1ECE3`).
- **DILARANG** memakai *copy placeholder* seperti `Lorem Ipsum` — seluruh teks harus berbahasa Indonesia yang natural, ringkas, dan relevan dengan Djamil Busana Tailor.

## 4. Aksesibilitas, Gerak & Responsivitas

- **Motion:** Hormati `prefers-reduced-motion` pada seluruh transisi dan animasi CSS/JS.
- **Layout:** Pastikan bebas *horizontal overflow* pada viewport mobile (`390x844`) maupun desktop (`1440x900`).
- **Sticky Mobile CTA Bar:** Pastikan bar CTA WhatsApp di mobile tidak menutupi konten *footer* (beri *padding-bottom* yang cukup pada *footer* atau sembunyikan saat *footer* terlihat).
- **Gambar:** Gunakan rasio foto yang konsisten (mis. `4/5` atau `16/10` di hero, rasio tetap di galeri portofolio) dengan format terkompresi (`WebP`/`AVIF`).
