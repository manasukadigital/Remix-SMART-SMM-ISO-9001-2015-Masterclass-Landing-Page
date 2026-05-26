import { motion } from "motion/react";
import { HelpCircle } from "lucide-react";

export function Section8FAQ() {
  const faqs = [
    {
      question: "Apakah cocok untuk pemula?",
      answer:
        "Ya. Materi dibuat step-by-step agar lebih mudah dipahami dan siap dipraktikkan bahkan oleh pemula.",
    },
    {
      question: "Apakah aksesnya lifetime?",
      answer: "Ya. Anda mendapatkan akses seumur hidup tanpa biaya tambahan.",
    },
    {
      question: "Apakah bisa diulang kembali materinya?",
      answer: "Bisa kapan saja sesuai kebutuhan Anda.",
    },
    {
      question: "Apakah ini berupa video live?",
      answer:
        "Tidak. Ini adalah sistem pembelajaran digital yang fleksibel dipelajari & diakses kapan saja tanpa terikat jadwal.",
    },
  ];

  return (
    <section className="bg-slate-50 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl divide-y divide-slate-900/10">
          <div className="text-center pb-12">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-medium text-slate-600 mb-16 max-w-2xl mx-auto bg-blue-50 p-6 rounded-2xl border border-blue-100"
            >
              Sistem ini dirancang agar tetap relevan dan mudah diaplikasikan bahkan oleh orang yang baru mulai menangani ISO.
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl flex items-center justify-center gap-3"
            >
              <HelpCircle className="h-8 w-8 text-blue-600" />
              Pertanyaan yang Sering Diajukan
            </motion.h2>
          </div>
          <dl className="mt-10 space-y-6 divide-y divide-slate-900/10">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="pt-6"
              >
                <dt>
                  <h3 className="text-xl font-semibold leading-7 text-slate-900">
                    {faq.question}
                  </h3>
                </dt>
                <dd className="mt-4 text-base leading-7 text-slate-600 pr-12">
                  {faq.answer}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
