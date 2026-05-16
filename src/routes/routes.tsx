import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ShieldCheck, Lightbulb, Users, ArrowRight } from "lucide-react";

const ROUTES = [
  {
    id: "A",
    name: "Via Khayaban-e-Ittehad",
    score: 92,
    minutes: 14,
    tags: ["Well lit", "Frequent patrols", "Busy footfall"],
    badge: "Safest",
    tone: "low" as const,
    color: "var(--risk-low)",
  },
  {
    id: "B",
    name: "Via Commercial Avenue",
    score: 68,
    minutes: 11,
    tags: ["Mixed lighting", "Moderate traffic"],
    badge: "Balanced",
    tone: "mid" as const,
    color: "var(--risk-mid)",
  },
  {
    id: "C",
    name: "Via Service Lane",
    score: 41,
    minutes: 9,
    tags: ["Poorly lit", "Low patrol", "Quiet"],
    badge: "Risky",
    tone: "high" as const,
    color: "var(--risk-high)",
  },
];

export const Route = createFileRoute("/routes")({
  component: () => {
    const [pick, setPick] = useState("A");
    return (
      <AppShell>
        <Hero
          eyebrow="Safe routes"
          title={<>Two ways home. <span className="text-risk-low">One feels safer.</span></>}
          subtitle="Compare candidate routes by predicted safety score, lighting, patrol density, and footfall — pick what's right for tonight."
        />
        <section className="px-6 lg:px-12 -mt-16 relative z-10 grid lg:grid-cols-5 gap-6">
          <Card className="lg:col-span-3">
            <CardHeader title="From" subtitle="Drag, type, or pick on the map" right={<span className="text-xs text-muted-foreground">Live model</span>} />
            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              <input className={inputCls} defaultValue="DHA Phase 6, Karachi" />
              <input className={inputCls} defaultValue="Saddar, Karachi" />
            </div>
            <div className="space-y-3">
              {ROUTES.map((r) => {
                const selected = pick === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => setPick(r.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all ${
                      selected
                        ? "bg-primary/10 border-primary/40 shadow-lg shadow-primary/10"
                        : "bg-foreground/5 border-foreground/10 hover:bg-foreground/10"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="size-12 rounded-2xl grid place-items-center font-display font-extrabold text-lg"
                        style={{ background: `color-mix(in oklab, ${r.color} 18%, transparent)`, color: r.color }}
                      >
                        {r.id}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold truncate">{r.name}</p>
                          <span
                            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                            style={{ background: `color-mix(in oklab, ${r.color} 15%, transparent)`, color: r.color }}
                          >
                            {r.badge}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {r.minutes} min · {r.tags.join(" · ")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-2xl" style={{ color: r.color }}>
                          {r.score}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider">safety</p>
                      </div>
                    </div>
                    {selected && (
                      <motion.div
                        layoutId="route-bar"
                        className="mt-4 h-1.5 rounded-full overflow-hidden bg-foreground/10"
                      >
                        <div className="h-full rounded-full" style={{ width: `${r.score}%`, background: r.color }} />
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader title="Why this is safer" subtitle="What the model is weighing" />
            <ul className="space-y-4">
              <Insight icon={<Lightbulb className="size-4" />} title="Lighting"
                desc="Continuous street lighting along 92% of the route." />
              <Insight icon={<ShieldCheck className="size-4" />} title="Patrol presence"
                desc="Two active patrol units within 600m." />
              <Insight icon={<Users className="size-4" />} title="Footfall"
                desc="Moderate pedestrian density throughout — never empty." />
              <Insight icon={<Clock className="size-4" />} title="Time decay"
                desc="No incidents reported in the last 96 hours." />
            </ul>

            <button className="mt-6 w-full h-12 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.01] transition-transform">
              Start navigation <ArrowRight className="size-4" />
            </button>
          </Card>
        </section>
      </AppShell>
    );
  },
});

function Insight({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="size-9 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">{icon}</span>
      <div>
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </li>
  );
}

const inputCls =
  "w-full h-12 px-4 rounded-xl bg-foreground/5 border border-foreground/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40";
