export interface ServiceItem {
  id: string;
  name: string;
  category: "Kebaya" | "Seragam" | "Jas & Kemeja" | "Permak";
  description: string;
  whatsappMessage: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS = {
  name: "Djamil Busana Tailor",
  domain: "https://djamiltailor.biz.id",
  phoneDisplay: "0838-9652-7878",
  phoneE164: "+6283896527878",
  waBaseUrl: "https://wa.me/6283896527878",
  address:
    "Jl. Reni Jaya Barat 1A, Pd. Petir, Kec. Bojongsari, Kota Depok, Jawa Barat 16517",
  coordinates: {
    lat: -6.363524,
    lng: 106.7278034,
  },
  openingHours: "08:00-21:00",
  openingHoursDisplay: "08.00–21.00 WIB",
  placeId: "ChIJ65EMn2DvaS4ReVv1C-3WyIY",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Djamil+Busana+Tailor&query_place_id=ChIJ65EMn2DvaS4ReVv1C-3WyIY",
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJ65EMn2DvaS4ReVv1C-3WyIY",
  rating: "5,0",
  serviceAreas: ["Pondok Petir", "Bojongsari", "Sawangan", "Pamulang"],
} as const;

export function getWhatsAppUrl(message?: string): string {
  if (!message) return BUSINESS.waBaseUrl;
  return `${BUSINESS.waBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "jahit-kebaya",
    name: "Jahit Kebaya",
    category: "Kebaya",
    description:
      "Pembuatan kebaya modern maupun klasik dengan potongan presisi, nyaman dipakai, dan rapi untuk acara resmi atau wisuda.",
    whatsappMessage:
      "Halo Djamil Busana Tailor, saya ingin konsultasi jahit kebaya.",
  },
  {
    id: "baju-mengajar-seragam",
    name: "Baju Mengajar & Seragam",
    category: "Seragam",
    description:
      "Jahit seragam guru, kantor, sekolah, maupun panitia acara dengan ukuran pas dan konsisten untuk perorangan hingga kelompok.",
    whatsappMessage:
      "Halo Djamil Busana Tailor, saya ingin tanya mengenai jahit baju mengajar / seragam.",
  },
  {
    id: "jas-kemeja",
    name: "Jas & Kemeja",
    category: "Jas & Kemeja",
    description:
      "Pembuatan jas formal, blazer, dan kemeja harian atau kerja dengan struktur bahu yang tegak dan jahitan halus.",
    whatsappMessage:
      "Halo Djamil Busana Tailor, saya ingin konsultasi jahit jas / kemeja.",
  },
  {
    id: "permak-perbaikan",
    name: "Permak & Perbaikan",
    category: "Permak",
    description:
      "Penyesuaian ukuran, potong panjang celana atau lengan, ganti resleting, dan perbaikan pakaian agar kembali nyaman dikenakan.",
    whatsappMessage:
      "Halo Djamil Busana Tailor, saya ingin tanya layanan permak & perbaikan pakaian.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Apakah bisa membawa bahan kain sendiri?",
    answer:
      "Bisa. Anda dapat membawa kain sendiri beserta referensi model yang diinginkan. Kami juga dapat membantu menghitung kebutuhan meteran kain sebelum Anda membeli.",
  },
  {
    question: "Berapa lama estimasi pengerjaan jahitan?",
    answer:
      "Estimasi pengerjaan bergantung pada jenis pakaian dan antrean, umumnya sekitar 3–7 hari kerja untuk permak atau kemeja, dan 1–2 minggu untuk kebaya atau jas.",
  },
  {
    question: "Metode pembayaran apa saja yang tersedia?",
    answer:
      "Pembayaran dapat dilakukan secara tunai di tempat, QRIS, maupun melalui transfer bank. Untuk pesanan tertentu, uang muka (DP) dapat didiskusikan saat pengukuran.",
  },
  {
    question: "Apakah melayani pesanan seragam kelompok atau instansi?",
    answer:
      "Ya, kami melayani pembuatan seragam untuk guru, kantor, panitia acara, dan kelompok kecil dengan pengukuran langsung atau berdasarkan daftar ukuran.",
  },
];
