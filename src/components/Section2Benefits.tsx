import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { CTAButton } from "./CTAButton";

export function Section2Benefits() {
  const benefits = [
    "Memahami konsep sertifikasi mutu jauh lebih cepat tanpa kebingungan",
    "Paham cara implementasi tanpa harus menghafal dokumen standar yang tebal",
    "Materi disusun step-by-step agar mudah diaplikasikan pada pekerjaan sehari-hari",
    "Lebih percaya diri saat tahap implementasi atau menghadapi audit nyata",
    "Menjadi nilai tambah profesional tinggi di dunia industri modern",
  ];

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Bayangkan Kalau Anda Bisa...
          </motion.h2>
        </div>

        <div className="mx-auto max-w-2xl mt-16 sm:mt-20 lg:max-w-4xl lg:mt-24">
          <div className="grid grid-cols-1 gap-y-8 gap-x-12 sm:grid-cols-2 lg:gap-y-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex gap-4 pr-4"
              >
                <div className="flex shrink-0">
                  <CheckCircle2 className="h-7 w-7 text-green-500" />
                </div>
                <div>
                  <p className="text-lg leading-7 text-slate-700 font-medium">
                    {benefit}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center mt-16"
          >
            <CTAButton />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
