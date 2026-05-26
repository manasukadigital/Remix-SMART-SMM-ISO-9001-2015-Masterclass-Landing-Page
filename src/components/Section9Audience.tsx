import { motion } from "motion/react";
import { Target, CheckCircle2 } from "lucide-react";

export function Section9Audience() {
  const points = [
    "Ingin memahami standar mutu jauh lebih cepat",
    "Ingin meningkatkan karir profesional di perusahaan",
    "Mencari panduan praktis yang tidak bikin pusing",
    "Siap menjadi SDM andalan yang melek sertifikasi industri",
  ];

  const roles = [
    "QA/QC",
    "HSE/QHSE",
    "Internal Auditor",
    "Supervisor",
    "Fresh Graduate",
    "Mahasiswa",
    "Profesional Industri",
  ];

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg font-medium text-slate-600 mb-12 max-w-2xl mx-auto"
          >
            Karena materi dibuat lebih praktis dan terstruktur, dukungan sistem ini cocok untuk berbagai level praktisi — mulai dari pemula hingga profesional industri.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mb-6"
          >
            <Target className="h-8 w-8 text-blue-600" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-display"
          >
            Siapa Yang Cocok Menggunakan Sistem Ini?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm"
          >
            <h3 className="text-xl font-semibold mb-8 flex items-center gap-2 text-slate-900 border-b border-slate-200 pb-4">
              Sistem ini cocok untuk Anda yang:
            </h3>
            <ul className="space-y-5">
              {points.map((point, index) => (
                <li key={index} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                  <span className="text-slate-700 leading-relaxed font-medium">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-blue-600 blur-3xl opacity-30"></div>

            <div className="relative z-10">
              <h3 className="text-xl font-semibold mb-8 text-white border-b border-slate-700 pb-4">
                Cocok Untuk:
              </h3>
              <div className="flex flex-wrap gap-3">
                {roles.map((role, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200 ring-1 ring-inset ring-slate-700 shadow-sm"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
