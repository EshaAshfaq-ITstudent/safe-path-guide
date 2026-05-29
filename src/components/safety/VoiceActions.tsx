import { motion } from "framer-motion";
import { Mic, Navigation, Megaphone, ScanSearch } from "lucide-react";

interface Props {
  onAction: (key: "route" | "report" | "check") => void;
}

const actions = [
  { key: "route" as const, icon: Navigation, label: "Take me to safest route" },
  { key: "report" as const, icon: Megaphone, label: "Report unsafe area" },
  { key: "check" as const, icon: ScanSearch, label: "Check this area" },
];

export function VoiceActions({ onAction }: Props) {
  return (
    <div className="glass-card rounded-3xl p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="size-8 rounded-xl bg-primary/15 text-primary grid place-items-center">
          <Mic className="size-4" />
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Voice-friendly</p>
          <p className="text-xs text-muted-foreground">Tap or say a command — hands stay free.</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map((a, i) => (
          <motion.button
            key={a.key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onAction(a.key)}
            className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-foreground/5 hover:bg-primary/10 hover:text-primary text-sm font-medium transition-colors"
          >
            <a.icon className="size-3.5" />
            {a.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}