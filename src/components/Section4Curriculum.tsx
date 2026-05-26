import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function Section4Curriculum() {
  const curriculum = [
    "Fondasi Mutu & Mindset",
    "Konteks & Strategi Organisasi",
    "Praktik Leadership & Komitmen",
    "Manajemen Risiko & Planning",
    "Implementasi Operasional",
    "Audit Internal & Improvement",
  ];

  return (
    <section
      className="bg-white py-14 sm:py-20 lg:py-24 border-t border-slate-200"
      id="curriculum"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl font-display uppercase"
          >
            Smart Learning <span className="text-blue-600">Library™</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg tracking-wide text-slate-600 font-medium"
          >
            Akses cepat ke materi yang Anda butuhkan tanpa harus belajar semuanya dari awal. Termasuk 62 modul pembelajaran terstruktur berdasarkan klausul & sub-klausul ISO 9001:2015.
          </motion.p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {curriculum.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index * 0.1, 0.3) }}
                className="bg-slate-50 rounded-2xl p-6 flex items-center gap-4 border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all duration-300"
              >
                <div className="bg-blue-100 p-3 rounded-full flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-snug">
                  {item}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
