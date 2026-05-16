import heroImg from "@/assets/hero-dusk.jpg";
import { motion } from "framer-motion";

interface HeroProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
}

export function Hero({ eyebrow, title, subtitle }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt=""
          className="size-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/55 to-background" />
      </div>
      <div className="relative px-6 lg:px-12 pt-12 lg:pt-20 pb-20 lg:pb-32 max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 mb-5"
        >
          <span className="relative size-1.5 rounded-full bg-risk-low text-risk-low animate-ping-soft" />
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.02] text-balance"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-5 max-w-xl text-base lg:text-lg text-white/75 leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
