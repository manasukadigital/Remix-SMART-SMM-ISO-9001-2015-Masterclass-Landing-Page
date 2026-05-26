import { motion } from "motion/react";
import { BookOpen, Brain, HelpCircle } from "lucide-react";
import { CTAButton } from "./CTAButton";

export function Section1Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 pb-16 pt-24 text-white sm:pt-32 lg:pb-24">
      {/* Background decoration */}
      <div
        className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6"
        aria-hidden="true"
      >
        <div
          className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-blue-700 to-amber-500 opacity-20"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        ></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-semibold text-blue-400 ring-1 ring-inset ring-blue-500/20 shadow-sm mb-6 uppercase tracking-wider">
              SMART SMM ISO 9001:2015 MASTERCLASS
            </span>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white mb-8 sm:text-5xl lg:text-6xl font-display leading-[1.15]">
              Pahami ISO 9001 Tanpa Harus{" "}
              <span className="text-amber-500">
                Pusing Membaca Klausul Rumit
              </span>
            </h1>
            <div className="text-xl leading-relaxed text-slate-300 font-medium max-w-2xl mx-auto mb-12 flex flex-col gap-2">
              <p>Sistem pembelajaran ISO modern berbasis visual, audio, dan AI Assistant.</p>
              <p>Membantu Anda memahami hubungan antar klausul hingga lebih siap menghadapi implementasi & audit.</p>
            </div>
            <div className="flex justify-center mb-4">
              <CTAButton />
            </div>
          </motion.div>
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex justify-center"
          >
            <img
              src="https://i.ibb.co.com/jk9t0RS5/Chat-GPT-Image-May-26-2026-11-15-35-AM.png"
              alt=""
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="rounded-3xl shadow-2xl max-w-full h-auto w-full md:w-[800px] border border-slate-800 object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
