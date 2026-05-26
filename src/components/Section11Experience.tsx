import { motion } from "motion/react";
import { Headphones, Clock, Navigation, CheckCircle } from "lucide-react";

export function Section11Experience() {
  const experiences = [
    { icon: Clock, text: "sambil bekerja" },
    { icon: Navigation, text: "sambil perjalanan" },
    { icon: Navigation, text: "saat waktu luang" },
    { icon: Headphones, text: "tanpa harus terus menatap layar" },
  ];

  return (
    <section className="bg-slate-900 py-14 sm:py-20 lg:py-24 relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl font-display">
            Memahami ISO Kini Bisa{" "}
            <span className="text-amber-400">Lebih Fleksibel</span>
          </h2>
          <p className="mt-6 text-xl text-slate-300">Anda bisa menambah referensi:</p>
        </motion.div>

        <div className="mt-12 flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="px-6 py-4 rounded-full bg-slate-800 border border-slate-700 flex items-center gap-3 shadow-lg"
            >
              <exp.icon className="h-5 w-5 text-amber-500" />
              <span className="text-slate-200 font-medium text-lg">
                {exp.text}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="my-16 flex justify-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            src="https://i.ibb.co.com/N2kfQYd4/Chat-GPT-Image-May-26-2026-11-18-57-AM.png"
            alt="Pahami ISO lebih fleksibel"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="rounded-3xl shadow-2xl max-w-full h-auto w-full md:w-[700px] border border-slate-700 object-cover"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 max-w-2xl mx-auto bg-slate-800/80 rounded-3xl p-8 border border-white/10 backdrop-blur-sm text-left"
        >
          <p className="text-lg font-medium text-slate-300 mb-6 text-center">
            Karena sistem ini didukung oleh fitur modern:
          </p>
          <ul className="space-y-4 max-w-sm mx-auto">
            {[
              "Podcast Audio Pembelajaran",
              "Slide & Mindmap Visual",
              "AI Assistant Pembelajaran",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 shrink-0" />
                <span className="text-white font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center font-medium text-amber-300">
            Sehingga proses belajar dan memahami standar menjadi lebih cepat dan melegakan.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
