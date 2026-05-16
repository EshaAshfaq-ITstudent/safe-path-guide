import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function KpiTile({
  label,
  value,
  hint,
  tone = "default",
  delay = 0,
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "low" | "mid" | "high";
  delay?: number;
}) {
  const toneClass = {
    default: "text-foreground",
    low: "text-risk-low",
    mid: "text-risk-mid",
    high: "text-risk-high",
  }[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card rounded-3xl p-5 lg:p-6"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className={cn("mt-3 font-display font-bold text-3xl lg:text-4xl tracking-tight", toneClass)}>
        {value}
      </p>
      {hint && <p className="text-xs text-muted-foreground mt-2">{hint}</p>}
    </motion.div>
  );
}
