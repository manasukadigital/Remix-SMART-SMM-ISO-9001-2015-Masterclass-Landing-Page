import { motion } from "motion/react";
import { CTAButton } from "./CTAButton";

export function Section7CTA() {
  return (
    <section className="bg-blue-700 py-12 sm:py-16 md:py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div
        className="absolute top-1/2 left-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 blur-3xl"
        aria-hidden="true"
      >
        <div className="aspect-video w-[60rem] rounded-full bg-blue-500 opacity-20"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl font-display"
          >
            Jangan Sampai Kurangnya Pemahaman ISO Membatasi Value Profesional
            Anda
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-blue-100 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Upgrade kapabilitas Anda hari ini dan pahami sistem mutu dengan
            lebih percaya diri tanpa harus pusing membaca klausul sendirian.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-10"
          >
            <CTAButton
              text="SAYA MAU AKSES SMART SMM ISO SEKARANG"
              className="shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
