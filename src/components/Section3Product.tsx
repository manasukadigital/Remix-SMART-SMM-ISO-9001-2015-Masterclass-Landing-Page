import { motion } from "motion/react";
import {
  PresentationIcon,
  Headphones,
  Bot,
  BookOpen,
  Clock,
  Briefcase,
} from "lucide-react";

export function Section3Product() {
  const features = [
    {
      name: "AI Assistant Pembelajaran",
      description:
        "Bantu memahami materi, istilah, dan hubungan antar klausul secara lebih praktis selama proses belajar.",
      icon: Bot,
    },
    {
      name: "Slide & Infografis Interaktif",
      description:
        "Pendekatan visual yang lebih menarik. Anda bisa mencerna tiap klausul tanpa harus dipusingkan oleh teks panjang.",
      icon: PresentationIcon,
    },
    {
      name: "62 Modul & Mindmap Terstruktur",
      description:
        "Akses materi komprehensif yang diurutkan per klausul dan sub-klausul, agar proses belajar Anda lebih terarah.",
      icon: BookOpen,
    },
    {
      name: "Membantu Persiapan Audit",
      description:
        "Materi berfokus pada pemahaman yang lebih siap diimplementasikan untuk kelancaran audit dan pekerjaan harian.",
      icon: Briefcase,
    },
    {
      name: "Podcast Audio Pembelajaran",
      description:
        "Ubah waktu luang atau perjalanan menjadi momen upgrade skill. Sistem ini mendukung mobilitas tinggi Anda.",
      icon: Headphones,
    },
    {
      name: "Lifetime Access",
      description:
        "Lifetime access untuk mengulang materi & menggunakan AI Assistant pembelajaran kapan saja.",
      icon: Clock,
    },
  ];

  return (
    <section className="bg-slate-50 py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3"
          >
            POWERED BY SMART LEARNING SYSTEM™
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl font-display uppercase"
          >
            SMART SMM ISO{" "}
            <span className="text-amber-500 block sm:inline mt-2 sm:mt-0">
              9001:2015 MASTERCLASS
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto"
          >
            Dengan dukungan AI Assistant, audio podcast, dan visual yang menarik, sistem ini menyajikan pengalaman belajar multimedia agar Anda memahami ISO secara lebih ringan dan tidak membosankan.
          </motion.p>
        </div>

        <div className="flex justify-center mb-24">
          <motion.img
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            src="https://i.ibb.co.com/YFZRsXNX/Chat-GPT-Image-May-26-2026-07-38-36-PM.png"
            alt="Mockup SMART SMM ISO Masterclass"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="rounded-3xl shadow-2xl max-w-full h-auto w-full md:w-[900px] border border-slate-200 object-cover"
          />
        </div>

        <div className="mx-auto max-w-5xl">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-12 pb-4 border-b border-slate-200 text-center font-display leading-[1.3]">
            Multimedia Learning Experience Untuk Profesional Modern
          </h3>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className={`bg-white rounded-2xl p-6 sm:p-8 border shadow-sm transition-shadow relative overflow-hidden flex flex-col ${
                  idx === 0
                    ? "border-amber-400 ring-2 ring-amber-400 shadow-amber-200 col-span-1 sm:col-span-2 lg:col-span-1"
                    : "border-slate-200 hover:shadow-md"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl mb-6 shrink-0 ${
                    idx === 0 ? "bg-amber-100" : "bg-blue-100"
                  }`}
                >
                  <feature.icon
                    className={`h-6 w-6 ${
                      idx === 0 ? "text-amber-600" : "text-blue-600"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <dt className="text-xl font-bold leading-7 text-slate-900 mb-3">
                  {feature.name}
                </dt>
                <dd className="text-base leading-relaxed text-slate-600 flex-1">
                  {feature.description}
                </dd>
              </motion.div>
            ))}
          </dl>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center border-t border-slate-200 pt-16"
          >
            <p className="text-xl font-bold text-slate-900 leading-relaxed max-w-3xl mx-auto">
              SMART LEARNING SYSTEM™ membantu Anda{" "}
              <span className="text-blue-600">memahami ISO 9001:2015</span>{" "}
              secara lebih ringan melalui kombinasi multimedia yang terstruktur.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
