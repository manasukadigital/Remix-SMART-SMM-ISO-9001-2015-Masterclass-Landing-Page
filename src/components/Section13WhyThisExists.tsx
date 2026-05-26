import { motion } from "motion/react";

export function Section13WhyThisExists() {
  return (
    <section className="bg-slate-50 py-14 sm:py-20 lg:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 bg-white shadow-xl shadow-slate-200/50 rounded-3xl text-left ring-1 ring-slate-100"
          >
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 shrink-0 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                <span className="text-xl text-blue-600">💡</span>
              </div>
              <div>
                <p className="font-bold text-slate-900 mb-2 text-xl">
                  Kenapa Program Ini Dibuat?
                </p>
                <p className="text-slate-600 leading-relaxed font-medium">
                  SMART LEARNING SYSTEM™ dibuat karena banyak profesional mutu merasa kewalahan menghadapi klausul, dokumen, dan tekanan audit — sementara metode belajar tradisional dirasa membosankan.
                </p>
                <p className="text-slate-600 leading-relaxed font-medium mt-4">
                  Mulai tingkatkan kualitas pemahaman Anda sekarang dengan ekosistem belajar yang melegakan.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
