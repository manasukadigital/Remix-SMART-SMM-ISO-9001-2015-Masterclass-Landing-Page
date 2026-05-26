import { motion } from "motion/react";
import { Users, Briefcase, Zap, ShieldCheck } from "lucide-react";

export function SectionModernIdentity() {
  return (
    <section className="bg-slate-900 py-16 sm:py-24 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[600px] bg-gradient-to-br from-blue-600/30 to-amber-500/20 blur-3xl opacity-50 -z-10 rounded-full"></div>
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-white mb-6 sm:text-4xl font-display leading-[1.2]"
          >
            Bangun Value Anda Sebagai{" "}
            <span className="text-amber-400">Modern Quality Professional</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl font-medium text-slate-300 leading-relaxed max-w-2xl mx-auto mb-16"
          >
            Profesional mutu modern tidak lagi hanya sekadar menghafal klausul… tetapi dituntut untuk memahami esensi & hubungan antar klausul agar siap menghadapi dinamika industri.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {[
            {
              title: "Mempercepat Pemahaman",
              text: "Gunakan dukungan AI Assistant untuk memahami klausul secara interaktif layaknya memiliki tutor pribadi 24/7.",
              icon: Zap,
              color: "text-amber-400",
              bgColor: "bg-amber-400/10",
              ringColor: "ring-amber-500/30"
            },
            {
              title: "Lebih Siap Audit",
              text: "Kurangi kebingungan menjelang audit dengan pemahaman komprehensif yang menjangkau hingga akar masalah implementasi.",
              icon: ShieldCheck,
              color: "text-emerald-400",
              bgColor: "bg-emerald-400/10",
              ringColor: "ring-emerald-500/30"
            },
            {
              title: "Profesional & Siap Industri",
              text: "Menjadi profesional yang lebih siap memahami sistem mutu di dunia industri modern.",
              icon: Briefcase,
              color: "text-blue-400",
              bgColor: "bg-blue-400/10",
              ringColor: "ring-blue-500/30"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-slate-700 hover:bg-slate-800 transition-colors"
            >
              <div className={`h-12 w-12 rounded-xl ${item.bgColor} ring-1 ${item.ringColor} flex items-center justify-center mb-6`}>
                <item.icon className={`h-6 w-6 ${item.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed font-medium text-base">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
