import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, ShieldCheck, Lightbulb, Users, ArrowRight, MapPin, Flag, CircleDot } from "lucide-react";
import { AreaAutocomplete } from "@/components/safety/AreaAutocomplete";
import { VoiceActions } from "@/components/safety/VoiceActions";
import { RouteCompass } from "@/components/safety/Illustrations";
import { routeSteps, routeSafetyReasons } from "@/lib/mock-data";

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
    const [from, setFrom] = useState("Gulberg");
    const [to, setTo] = useState("Saddar");
    const reasons = routeSafetyReasons[pick] ?? [];
    const steps = routeSteps[pick] ?? [];
    return (
      <AppShell>
        <Hero
          eyebrow="Safe routes"
          title={<>Two ways home. <span className="text-risk-low">One feels safer.</span></>}
          subtitle="Compare candidate routes by predicted safety score, lighting, patrol density, and footfall — pick what's right for tonight."
        />
        <section className="px-6 lg:px-12 -mt-16 relative z-10 grid lg:grid-cols-5 gap-6">
          <Card className="lg:col-span-3">
            <CardHeader title="Plan a route" subtitle="Start typing — we'll snap to known Karachi areas" right={<span className="text-xs text-muted-foreground">Live model</span>} />
            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              <AreaAutocomplete value={from} onChange={setFrom} label="From" icon={<CircleDot className="size-4" />} />
              <AreaAutocomplete value={to} onChange={setTo} label="To" icon={<Flag className="size-4" />} />
            </div>
            <div className="mb-4">
              <VoiceActions onAction={(k) => k === "route" && setPick("A")} />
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
                      <>
                        <motion.div
                          layoutId="route-bar"
                          className="mt-4 h-1.5 rounded-full overflow-hidden bg-foreground/10"
                        >
                          <div className="h-full rounded-full" style={{ width: `${r.score}%`, background: r.color }} />
                        </motion.div>
                        <AnimatePresence mode="wait">
                          <motion.ol
                            key={r.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-5 relative pl-5 space-y-2.5"
                          >
                            <span className="absolute left-1.5 top-2 bottom-2 w-px bg-foreground/10" />
                            {steps.map((s, i) => (
                              <li key={i} className="relative">
                                <span
                                  className="absolute -left-[18px] top-1.5 size-2.5 rounded-full ring-4 ring-background"
                                  style={{ background: r.color }}
                                />
                                <p className="text-sm font-medium">{s.step}</p>
                                {s.note && (
                                  <p className="text-[11px] text-muted-foreground mt-0.5">{s.note}</p>
                                )}
                              </li>
                            ))}
                          </motion.ol>
                        </AnimatePresence>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader
              title="Why this route"
              subtitle="What the model is weighing"
              right={<RouteCompass className="size-12 -mt-2 -mr-2" />}
            />
            <AnimatePresence mode="wait">
              <motion.ul
                key={pick}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-2.5 mb-5"
              >
                {reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
                    <span className="text-muted-foreground leading-relaxed">{r}</span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            <div className="border-t border-foreground/10 pt-4 mt-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-3">Signals on this path</p>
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
            </div>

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
