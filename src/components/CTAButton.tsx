import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface CTAButtonProps {
  text?: string;
  className?: string;
  href?: string;
}

export function CTAButton({
  text = "SAYA MAU MULAI MEMAHAMI ISO DENGAN LEBIH MUDAH",
  className = "",
  href = "https://smartbook.myscalev.com/masterclasssmart-smm-iso-9001-2025",
}: CTAButtonProps) {
  const commonClasses = `group relative inline-flex items-center justify-center gap-2 sm:gap-3 overflow-hidden rounded-full bg-gradient-to-b from-red-500 to-red-600 px-4 sm:px-8 py-3.5 sm:py-4 text-[13px] sm:text-base font-bold text-white shadow-xl transition-all duration-300 hover:from-red-400 hover:to-red-500 hover:shadow-red-500/40 sm:text-lg ring-1 ring-red-500/50 ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={commonClasses}
      >
        <span className="relative z-10">{text}</span>
        <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={commonClasses}
    >
      <span className="relative z-10">{text}</span>
      <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
      <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.button>
  );
}
