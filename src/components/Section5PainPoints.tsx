import { motion } from "motion/react";
import { XCircle, ArrowRight } from "lucide-react";

export function Section5PainPoints() {
  const pains = [
    "Bingung saat menyusun dokumen",
    "Takut salah memahami klausul",
    "Panik menjelang audit",
    "Menghafal tanpa memahami implementasi",
  ];

  const solutions = [
    "Jauh Lebih Cepat Dipahami",
    "Sangat Praktis & Ringan",
    "Bisa Diakses Kapan Saja",
    "Tersusun Logis Untuk Pemula",
  ];

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6 text-center font-display leading-[1.3]">
            Banyak Orang Sudah Belajar ISO... <br className="hidden sm:block" />
            <span className="text-blue-600">
              Tetapi Tetap Bingung Saat Harus Memahami Implementasinya
            </span>
          </h2>
          <p className="mt-4 text-lg font-medium text-slate-600 mb-10 text-center max-w-2xl mx-auto">
            Masalahnya bukan karena Anda tidak mampu belajar ISO. Tetapi karena banyak metode yang terlalu teoritis, sehingga pada akhirnya Anda:
          </p>
        </div>

        <div className="mx-auto mt-2 max-w-3xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pains.map((pain, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-5 rounded-2xl"
              >
                <XCircle className="h-6 w-6 text-red-500 shrink-0" />
                <span className="text-lg text-slate-700 font-medium">
                  {pain}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 rounded-2xl bg-slate-50 p-6 sm:p-8 ring-1 ring-slate-200 shadow-sm border-l-4 border-l-red-500"
          >
            <p className="text-lg font-semibold mb-2 text-slate-700">
              Akibatnya, banyak orang tetap merasa bingung dan kurang percaya diri saat bersinggungan dengan implementasi di lapangan.
            </p>
            <p className="text-xl mt-4 font-bold text-slate-900">
              Padahal saat ini:{" "}
              <span className="text-blue-600 underline decoration-wavy decoration-blue-500/30 underline-offset-4">
                Semakin banyak perusahaan membutuhkan SDM yang siap implementasi ISO 9001.
              </span>{" "}
              Menguasai praktiknya merupakan nilai tambah besar untuk karir Anda.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex flex-col items-center justify-center p-8 bg-blue-50 rounded-3xl border border-blue-100 text-center"
          >
            <p className="text-xl sm:text-2xl font-semibold text-blue-900 mb-6 max-w-2xl mx-auto leading-relaxed">
             Sistem pembelajaran ini dirancang agar proses memahami ISO terasa lebih ringan, lebih jelas, dan langsung mengena sasaran belajar:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {solutions.map((sol, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm ring-1 ring-inset ring-blue-200"
                >
                  <span className="text-green-500">✅</span> {sol}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
