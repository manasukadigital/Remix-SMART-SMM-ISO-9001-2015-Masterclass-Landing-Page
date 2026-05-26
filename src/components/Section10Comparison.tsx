import { motion } from "motion/react";
import { X, Check } from "lucide-react";

export function Section10Comparison() {
  const oldWays = [
    "Terlalu fokus teori",
    "Bahasanya kaku",
    "Sulit dipahami pemula",
    "Membuat orang menghafal tanpa memahami logikanya",
  ];

  const newWays = [
    "Lebih visual dan engaging (anti-bosan)",
    "Fokus pada akar logika tiap klausul",
    "Pendekatan modern yang praktis",
    "Membantu memahami implementasi lebih praktis",
  ];

  return (
    <section className="bg-slate-50 py-14 sm:py-20 lg:py-24 border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-display leading-tight"
          >
            Kenapa Banyak Orang Cepat Menyerah Saat Memahami ISO?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm flex flex-col justify-center"
          >
            <ul className="space-y-6">
              {oldWays.map((way, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 shrink-0 border border-red-100">
                    <X className="h-5 w-5 text-red-500" />
                  </div>
                  <span className="text-slate-600 font-medium text-lg">
                    {way}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-b from-blue-700 to-blue-900 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col"
          >
            <div className="absolute top-0 right-0 -mt-8 -mr-8 h-40 w-40 rounded-full bg-amber-500/20 blur-3xl"></div>

            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-center text-white font-display">
              SMART LEARNING SYSTEM™
            </h3>
            <p className="text-blue-200 text-center text-sm font-medium mb-8">
              Pendekatan pembelajaran multimedia agar Anda lebih cepat memahami
              dan mempraktikkan konsep intinya:
            </p>
            <ul className="space-y-5 flex-1">
              {newWays.map((way, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 shrink-0 backdrop-blur-sm border border-white/30">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-white font-medium text-lg">{way}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
