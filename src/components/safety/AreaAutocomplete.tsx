import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import { karachiAreas } from "@/lib/mock-data";

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  label?: string;
}

export function AreaAutocomplete({ value, onChange, placeholder, icon, label }: Props) {
  const [open, setOpen] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return karachiAreas.slice(0, 6);
    return karachiAreas
      .filter((a) => a.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [value]);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      {label && (
        <label className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          {icon ?? <Search className="size-4" />}
        </span>
        <input
          value={value}
          onChange={(e) => { onChange(e.target.value); setOpen(true); setFocusIdx(0); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setFocusIdx((i) => Math.min(i + 1, matches.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setFocusIdx((i) => Math.max(i - 1, 0)); }
            else if (e.key === "Enter" && matches[focusIdx]) {
              e.preventDefault();
              onChange(matches[focusIdx].name);
              setOpen(false);
            } else if (e.key === "Escape") setOpen(false);
          }}
          placeholder={placeholder ?? "Search area in Karachi…"}
          className="w-full h-12 pl-9 pr-3 rounded-2xl bg-foreground/5 border border-foreground/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </div>
      <AnimatePresence>
        {open && matches.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="absolute z-30 mt-2 w-full glass-card rounded-2xl overflow-hidden p-1"
          >
            {matches.map((m, i) => (
              <li key={m.name}>
                <button
                  type="button"
                  onMouseEnter={() => setFocusIdx(i)}
                  onClick={() => { onChange(m.name); setOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-colors ${
                    focusIdx === i ? "bg-primary/10 text-foreground" : "hover:bg-foreground/5"
                  }`}
                >
                  <MapPin className="size-3.5 text-primary" />
                  <span className="font-medium">{m.name}</span>
                  <span className="ml-auto text-[10px] tabular-nums text-muted-foreground">
                    {m.lat.toFixed(3)}, {m.lng.toFixed(3)}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}