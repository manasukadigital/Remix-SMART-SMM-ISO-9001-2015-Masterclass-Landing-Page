import { motion } from "motion/react";
import { CTAButton } from "./CTAButton";

export function Section12FinalOffer() {
  return (
    <section className="bg-slate-50 py-14 sm:py-20 lg:py-24" id="cta">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg font-medium text-slate-600 mb-10 max-w-2xl mx-auto"
          >
            Pada akhirnya, memahami ISO bukan hanya soal sertifikasi — tetapi tentang meningkatkan value profesional Anda di dunia industri.
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl font-display"
          >
            Semakin Cepat Memahami ISO...
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl font-bold text-blue-700 mb-12"
          >
            Semakin Cepat Anda Memiliki Skill Yang Dibutuhkan Dunia Industri
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full max-w-md mx-auto text-center"
          >
            <p className="text-slate-700 font-medium mb-6">
              Mulai pahami ISO dengan cara yang lebih praktis, ringan, dan mudah dipahami hari ini bersama:
            </p>
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-left mb-8">
               <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">
                 SMART SMM ISO 9001:2015 MASTERCLASS
               </h3>
               <ul className="space-y-3">
                 {[
                   "62 Modul Step-by-Step",
                   "AI Assistant Pembelajaran",
                   "Podcast Audio",
                   "Slide & Mindmap Interaktif",
                   "Lifetime Access"
                 ].map((item, idx) => (
                   <li key={idx} className="flex items-start gap-3">
                     <span className="text-green-500 shrink-0">✅</span>
                     <span className="text-sm font-medium text-slate-700">{item}</span>
                   </li>
                 ))}
               </ul>
            </div>
            <CTAButton
              className="w-full text-base sm:text-xl py-4 sm:py-5 shadow-2xl shadow-red-500/30 whitespace-normal text-center h-auto leading-snug"
              text="SAYA MAU AKSES SMART SMM MASTERCLASS"
            />
            <p className="mt-6 text-sm text-slate-400 font-medium tracking-wide px-2 sm:px-0">
              Upgrade Skill ISO Anda Hari Ini & Bangun Value Profesional Yang Lebih Tinggi di Dunia Industri
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
