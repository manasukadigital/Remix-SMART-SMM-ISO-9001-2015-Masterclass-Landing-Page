import { motion } from "motion/react";
import { Gift } from "lucide-react";
import { CTAButton } from "./CTAButton";

export function Section6Offer() {
  return (
    <section className="bg-slate-900 py-14 sm:py-20 lg:py-24 relative overflow-hidden" id="offer">
      {/* Background decoration */}
      <div
        className="absolute top-1/2 right-1/2 -z-10 translate-x-1/2 -translate-y-1/2 blur-3xl"
        aria-hidden="true"
      >
        <div className="aspect-square w-[50rem] rounded-full bg-gradient-to-tr from-blue-600 to-amber-500 opacity-20"></div>
      </div>

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-800/80 p-8 sm:p-12 ring-1 ring-white/10 backdrop-blur-xl border border-slate-700">
          <div className="text-center mb-10">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 mb-6">
              <Gift className="h-6 w-6 text-slate-900" />
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl leading-relaxed"
            >
              Yang Akan Anda Dapatkan di <br className="hidden sm:block" />
              <span className="text-amber-500 font-extrabold text-3xl sm:text-4xl mt-2 block">SMART SMM ISO 9001:2015 <br className="hidden sm:block"/> MASTERCLASS</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <ul className="space-y-4 mb-6">
                {[
                  "62 Modul & Sub-Klausul Detail",
                  "AI Assistant Pembelajaran",
                  "Slide & Mindmap Interaktif",
                  "Podcast Audio Pembelajaran",
                  "SMART LEARNING SYSTEM™",
                  "Lifetime Access",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 border-b border-slate-700/50 pb-3 last:border-0"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20 shrink-0">
                      <span className="text-sm">✅</span>
                    </div>
                    <span className="text-base text-slate-200 font-medium">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
              
              <p className="text-sm font-medium text-slate-400 text-left leading-relaxed">
                Semua dirancang untuk membantu Anda memahami standar mutu lebih cepat tanpa harus tenggelam dalam klausul yang membingungkan.
              </p>
            </div>
          
            <div className="rounded-2xl border flex flex-col justify-center border-amber-500/30 bg-slate-900 px-6 py-10 text-center shadow-xl md:px-8">
              <p className="text-base font-medium text-slate-400 mb-1">
                Total Value
              </p>
              <p className="text-xl font-bold text-slate-500 mb-6 line-through decoration-red-500/50 decoration-2">
                Rp697.000
              </p>
              <p className="text-base font-bold text-amber-500 mb-4 uppercase tracking-widest">
                Hari Ini Hanya
              </p>
              <div className="flex justify-center items-baseline gap-x-2">
                <div className="animate-pulse w-full max-w-sm">
                  <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 bg-amber-500 py-3 px-4 sm:px-6 rounded-2xl transform shadow-[0_0_40px_rgba(245,158,11,0.5)] -rotate-2 inline-block">
                    Rp297.000
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <CTAButton
                  className="w-full"
                />
                <p className="mt-4 text-xs text-slate-500 font-medium text-center">
                  *Akses promo spesial dapat ditutup sewaktu-waktu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
