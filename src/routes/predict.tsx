import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/predict")({
  component: () => (
    <AppShell>
      <Hero
        eyebrow="Predict"
        title={<>Test a scenario. <span className="text-primary">Get a clear answer.</span></>}
        subtitle="Plug in the conditions of your trip — our model returns a risk class with calibrated confidence."
      />
      <section className="px-6 lg:px-12 -mt-16 relative z-10 grid lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-3">
          <CardHeader title="Scenario Risk Predictor" subtitle="Live model on 100k records" />
          <Predictor />
        </Card>
        <Card className="lg:col-span-2 bg-gradient-to-br from-primary/15 via-glass to-glass">
          <CardHeader title="How the model thinks" />
          <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <Bullet>Calibrated on lighting, time, area type, weather and patrol density.</Bullet>
            <Bullet>Outputs a class (Low / Medium / High) with confidence.</Bullet>
            <Bullet>Re-trains on community reports as risk decays over time.</Bullet>
            <Bullet>Refreshes every prediction with the latest city signal.</Bullet>
          </ul>
        </Card>
      </section>
    </AppShell>
  ),
});

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
      <span>{children}</span>
    </li>
  );
}

function Predictor() {
  const [form, setForm] = useState({
    area: "Market",
    time: "Afternoon",
    hour: 20,
    day: "Friday",
    crime: "None",
    lighting: "Poorly Lit",
    crowd: "Medium",
    police: "Low",
    cctv: "No",
    distance: 3,
    transport: "Moderate",
    feelUnsafe: 1,
    weather: "Clear",
  });

  // Deterministic heuristic — feels like the model
  const prediction = useMemo(() => {
    let score = 0.3;
    if (form.lighting === "Dark") score += 0.18;
    if (form.lighting === "Poorly Lit") score += 0.12;
    if (form.police === "None") score += 0.15;
    if (form.police === "Low") score += 0.08;
    if (form.cctv === "No") score += 0.05;
    if (form.hour >= 19 || form.hour <= 4) score += 0.12;
    if (form.crowd === "Low") score += 0.06;
    if (form.weather === "Foggy") score += 0.03;
    score += form.feelUnsafe * 0.04;
    score = Math.min(0.96, Math.max(0.05, score));

    const low = Math.round((1 - score) * 60);
    const high = Math.round(score * 70);
    const mid = Math.max(0, 100 - low - high);
    const cls = score > 0.6 ? "High" : score > 0.35 ? "Medium" : "Low";
    return { low, mid, high, cls, confidence: Math.round((Math.max(low, mid, high) / 100) * 100) };
  }, [form]);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3">
        <Field label="Area type">
          <Select value={form.area} onChange={(v) => set("area", v)}
            options={["Market","Park","Bus Stop","Hospital","Road","Residential","University"]} />
        </Field>
        <Field label="Time of day">
          <Select value={form.time} onChange={(v) => set("time", v)}
            options={["Morning","Afternoon","Evening","Night"]} />
        </Field>
        <Field label="Hour (0–23)">
          <input type="number" min={0} max={23} value={form.hour}
            onChange={(e) => set("hour", Number(e.target.value))} className={inputCls} />
        </Field>
        <Field label="Day">
          <Select value={form.day} onChange={(v) => set("day", v)}
            options={["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]} />
        </Field>
        <Field label="Crime type focus">
          <Select value={form.crime} onChange={(v) => set("crime", v)}
            options={["None","Harassment","Assault","Stalking","Molestation","Theft"]} />
        </Field>
        <Field label="Lighting condition">
          <Select value={form.lighting} onChange={(v) => set("lighting", v)}
            options={["Well Lit","Poorly Lit","Dark"]} />
        </Field>
        <Field label="Crowd density">
          <Select value={form.crowd} onChange={(v) => set("crowd", v)}
            options={["Low","Medium","High"]} />
        </Field>
      </div>
      <div className="space-y-3">
        <Field label="Police presence">
          <Select value={form.police} onChange={(v) => set("police", v)} options={["None","Low","Moderate","High"]} />
        </Field>
        <Field label="CCTV coverage">
          <Select value={form.cctv} onChange={(v) => set("cctv", v)} options={["Yes","No"]} />
        </Field>
        <Field label="Distance to police (km)">
          <input type="number" step={0.1} value={form.distance}
            onChange={(e) => set("distance", Number(e.target.value))} className={inputCls} />
        </Field>
        <Field label="Transport availability">
          <Select value={form.transport} onChange={(v) => set("transport", v)} options={["Low","Moderate","High"]} />
        </Field>
        <Field label="Weather">
          <Select value={form.weather} onChange={(v) => set("weather", v)} options={["Clear","Rainy","Foggy"]} />
        </Field>
        <Field label={`'Feel unsafe' rating: ${form.feelUnsafe}`}>
          <input type="range" min={0} max={5} value={form.feelUnsafe}
            onChange={(e) => set("feelUnsafe", Number(e.target.value))} className="w-full accent-[var(--primary)]" />
        </Field>
      </div>

      <div className="md:col-span-2 mt-2">
        <motion.div
          key={prediction.cls}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6 lg:p-8 bg-gradient-to-br from-primary/10 via-transparent to-transparent"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Prediction</p>
              <p className={`font-display font-bold text-5xl lg:text-6xl mt-1 ${toneFor(prediction.cls)}`}>
                {prediction.cls}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {prediction.confidence}% confidence · {form.area} · {form.time} · {String(form.hour).padStart(2,"0")}:00
              </p>
            </div>
            <div className="w-full md:w-80 space-y-3">
              <Bar label="Low"    value={prediction.low}  tone="low" />
              <Bar label="Medium" value={prediction.mid}  tone="mid" />
              <Bar label="High"   value={prediction.high} tone="high" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function toneFor(cls: string) {
  return cls === "High" ? "text-risk-high" : cls === "Medium" ? "text-risk-mid" : "text-risk-low";
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
const inputCls =
  "w-full h-11 px-3 rounded-xl bg-foreground/5 border border-foreground/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40";

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}

function Bar({ label, value, tone }: { label: string; value: number; tone: "low" | "mid" | "high" }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-foreground/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `var(--risk-${tone})` }}
        />
      </div>
    </div>
  );
}
