const STEPS = [
  {
    number: "01",
    title: "Kirim Referensi atau Ukur Langsung",
    description:
      "Konsultasikan model melalui WhatsApp atau datang langsung ke workshop untuk pengukuran tubuh dan diskusi bahan kain.",
  },
  {
    number: "02",
    title: "Penjahitan & Fitting",
    description:
      "Pola dipotong dan dijahit dengan ketelitian tinggi. Anda dapat melakukan fitting untuk memastikan kenyamanan dan jatuhan busana.",
  },
  {
    number: "03",
    title: "Ambil atau Kirim",
    description:
      "Setelah selesai dan lolos pengecekan akhir, busana siap diambil di tempat atau dikirim ke alamat Anda.",
  },
];

export function ProcessSteps() {
  return (
    <section className="border-t border-[#1C1B19]/10 bg-[#FAF8F4] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5C38]">
            Alur Pemesanan
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
            Tiga Langkah Mudah Menjahit
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="border border-[#1C1B19]/10 bg-[#F1ECE3] p-6 sm:p-8"
            >
              <span className="tabular-nums font-serif text-3xl font-semibold text-[#7A5C38]">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#1C1B19]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
