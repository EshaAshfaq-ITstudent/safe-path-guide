import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { communityReports } from "@/lib/mock-data";
import { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import { AreaAutocomplete } from "@/components/safety/AreaAutocomplete";
import { AreaTimeline } from "@/components/safety/AreaTimeline";
import { CommunityHands } from "@/components/safety/Illustrations";

export const Route = createFileRoute("/community")({
  component: () => (
    <AppShell>
      <Hero
        eyebrow="Community signal"
        title={<>Your report keeps <span className="text-risk-low">other women safer</span>.</>}
        subtitle="Every 'I felt unsafe here' tag feeds back into the model. Risk decays for areas that stay quiet, and rises where the city tells us to look."
      />
      <section className="px-6 lg:px-12 -mt-16 relative z-10 grid lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Report an area"
            subtitle="Anonymous · adds to the live model"
            right={<CommunityHands className="size-12 -mt-2 -mr-2" />}
          />
          <ReportForm />
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader title="Recent reports" subtitle="Risk decays automatically over 7 days" />
          <ul className="divide-y divide-foreground/10">
            {communityReports.map((r) => (
              <motion.li
                key={r.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-4 py-4"
              >
                <span
                  className="mt-1 size-2.5 rounded-full shrink-0"
                  style={{ background: `var(--risk-${r.level})` }}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-sm">{r.area}</p>
                    <span className="text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded"
                      style={{ background: `color-mix(in oklab, var(--risk-${r.level}) 16%, transparent)`, color: `var(--risk-${r.level})` }}>
                      {r.level === "low" ? "Felt safe" : r.level === "mid" ? "Concern" : "Unsafe"}
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto">{r.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{r.note}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </Card>
        <Card className="lg:col-span-5">
          <AreaTimeline />
        </Card>
      </section>
    </AppShell>
  ),
});

function ReportForm() {
  const [sent, setSent] = useState(false);
  const [area, setArea] = useState("");
  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="mx-auto size-14 rounded-full bg-risk-low/15 text-risk-low grid place-items-center mb-4">
          <Megaphone className="size-6" />
        </div>
        <h4 className="font-display font-semibold text-lg">Thank you.</h4>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
          Your signal will update the risk score for this area within the next refresh.
        </p>
        <button onClick={() => setSent(false)} className="mt-5 text-sm font-semibold text-primary">
          Submit another →
        </button>
      </motion.div>
    );
  }
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="space-y-3"
    >
      <AreaAutocomplete value={area} onChange={setArea} label="Location" />
      <label className="block">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">How did it feel?</span>
        <div className="mt-1.5 grid grid-cols-3 gap-2">
          {(["low","mid","high"] as const).map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="feel" value={t} defaultChecked={t === "mid"} className="peer sr-only" />
              <div
                className="h-11 rounded-xl border border-foreground/10 grid place-items-center text-xs font-semibold capitalize peer-checked:ring-2 transition-all"
                style={{ color: `var(--risk-${t})` }}
              >
                {t === "low" ? "Safe" : t === "mid" ? "Concern" : "Unsafe"}
              </div>
            </label>
          ))}
        </div>
      </label>
      <label className="block">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">What happened?</span>
        <textarea rows={3} className={`${inputCls} pt-3`} placeholder="Optional — share what you noticed" />
      </label>
      <button className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/20 hover:scale-[1.01] transition-transform">
        Send report
      </button>
    </form>
  );
}

const inputCls =
  "w-full h-11 px-3 rounded-xl bg-foreground/5 border border-foreground/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40";
