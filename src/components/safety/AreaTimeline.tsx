import { motion } from "framer-motion";
import { areaTimelines } from "@/lib/mock-data";
import { Clock } from "lucide-react";

export function AreaTimeline({ area = "default" }: { area?: string }) {
  const data = areaTimelines[area] ?? areaTimelines.default;
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="size-8 rounded-xl bg-primary/15 text-primary grid place-items-center">
          <Clock className="size-4" />
        </span>
        <div>
          <p className="font-display font-semibold leading-tight">When is it safer?</p>
          <p className="text-xs text-muted-foreground">Risk profile across the day</p>
        </div>
      </div>
      <ol className="relative pl-5 space-y-3">
        <span className="absolute left-1.5 top-1 bottom-1 w-px bg-foreground/10" />
        {data.map((row, i) => (
          <motion.li
            key={row.period}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="relative"
          >
            <span
              className="absolute -left-[18px] top-1.5 size-3 rounded-full ring-4 ring-background"
              style={{ background: `var(--risk-${row.level})` }}
            />
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold">{row.period}</p>
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                style={{
                  background: `color-mix(in oklab, var(--risk-${row.level}) 14%, transparent)`,
                  color: `var(--risk-${row.level})`,
                }}
              >
                {row.level === "low" ? "Safer" : row.level === "mid" ? "Caution" : "Risky"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">{row.note}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}