import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { KpiTile } from "@/components/safety/KpiTile";
import { VoiceActions } from "@/components/safety/VoiceActions";
import { AreaTimeline } from "@/components/safety/AreaTimeline";
import { ShieldGuard } from "@/components/safety/Illustrations";
import {
  KPI,
  riskDistribution,
  crimeFrequency,
  areaTypeRisk,
  topCorridors,
} from "@/lib/mock-data";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { ArrowUpRight, Navigation, Megaphone, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: () => (
    <AppShell>
      <Overview />
    </AppShell>
  ),
});

function Overview() {
  const navigate = useNavigate();
  return (
    <>
      <Hero
        eyebrow="Live · Karachi · 10:24 PM"
        title={
          <>
            Risk intelligence that walks <span className="text-risk-low">beside you</span>, not behind you.
          </>
        }
        subtitle="A live safety lens powered by 100k incident records — turning city patterns into hotspots, trends, and personal predictions."
      />

      <section className="px-6 lg:px-12 -mt-16 lg:-mt-20 relative z-10 space-y-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiTile label="Records" value="100,000" hint="Trained dataset" delay={0} />
          <KpiTile label="Areas tracked" value={`${KPI.areas}`} hint="Across Karachi" delay={0.05} />
          <KpiTile label="Avg risk score" value="0.49" hint="Citywide mean" tone="mid" delay={0.1} />
          <KpiTile label="High-risk share" value="52.8%" hint="Of all records" tone="high" delay={0.15} />
        </div>

        {/* Voice-friendly quick actions */}
        <VoiceActions
          onAction={(k) =>
            navigate({ to: k === "route" ? "/routes" : k === "report" ? "/community" : "/map" })
          }
        />

        {/* Action band */}
        <div className="glass-card rounded-3xl p-6 lg:p-7 flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-6">
          <ShieldGuard className="hidden lg:block size-20 shrink-0" />
          <div className="flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Take action</p>
            <h3 className="font-display font-semibold text-xl mt-1">Going somewhere right now?</h3>
            <p className="text-sm text-muted-foreground mt-1">Compare safer routes and check tonight's hotspots before heading out.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/routes"
              className="group h-12 px-5 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
            >
              <Navigation className="size-4" /> Plan a safe route
            </Link>
            <Link
              to="/community"
              className="h-12 px-5 rounded-2xl bg-foreground/5 hover:bg-foreground/10 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Megaphone className="size-4" /> Report unsafe area
            </Link>
          </div>
        </div>

        {/* Area safety timeline */}
        <Card>
          <CardHeader title="Area safety timeline" subtitle="How the same place changes through the day" />
          <AreaTimeline />
        </Card>

        {/* Charts row 1 */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader title="Risk Distribution" subtitle="How safe is the city, in aggregate" />
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    dataKey="value"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {riskDistribution.map((d, i) => (
                      <Cell key={i} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => v.toLocaleString()}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <CardHeader title="Crime Type Frequency" subtitle="What kinds of incidents appear most" />
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={crimeFrequency} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                  <XAxis type="number" stroke="var(--ink-soft)" fontSize={11} />
                  <YAxis dataKey="type" type="category" stroke="var(--ink-soft)" fontSize={11} width={90} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="count" fill="var(--primary)" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Charts row 2 */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader title="Risk by Area Type" subtitle="Stacked by risk level" />
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={areaTypeRisk}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="area" stroke="var(--ink-soft)" fontSize={11} />
                  <YAxis stroke="var(--ink-soft)" fontSize={11} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="low" stackId="a" fill="var(--risk-low)" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="mid" stackId="a" fill="var(--risk-mid)" />
                  <Bar dataKey="high" stackId="a" fill="var(--risk-high)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-primary/15 via-glass to-glass">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Highest risk signal</p>
            <h3 className="font-display font-bold text-3xl mt-3 leading-tight text-risk-high">DHA Phase 6</h3>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              52.8% of records here are flagged high-risk. Most incidents cluster after 9 PM under poor lighting.
            </p>
            <Link
              to="/map"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              See on the map <ArrowUpRight className="size-4" />
            </Link>

            <div className="mt-6 pt-6 border-t border-foreground/10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-3">Top risk corridors</p>
              <ul className="space-y-2.5">
                {topCorridors.slice(0, 5).map((c, i) => (
                  <li key={c.name} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="text-muted-foreground tabular-nums w-4">{i + 1}.</span>
                      <span className="font-medium">{c.name}</span>
                    </span>
                    <span className="font-mono text-risk-high text-xs">{c.score.toFixed(3)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>

        {/* Feature teasers */}
        <div className="grid md:grid-cols-3 gap-4">
          <TeaserCard
            to="/predict"
            icon={<Sparkles className="size-4" />}
            tag="Predict"
            title="Scenario risk predictor"
            desc="Plug in time, area type, lighting, weather — get a calibrated risk score with confidence."
          />
          <TeaserCard
            to="/factors"
            icon={<ArrowUpRight className="size-4" />}
            tag="Factors"
            title="What drives the risk"
            desc="See how lighting, police presence, and weather change the safety picture."
          />
          <TeaserCard
            to="/trends"
            icon={<ArrowUpRight className="size-4" />}
            tag="Trends"
            title="Time of day patterns"
            desc="Hourly and monthly rhythms — when the city is calm, and when it's not."
          />
        </div>
      </section>
    </>
  );
}

function TeaserCard({
  to, icon, tag, title, desc,
}: { to: string; icon: React.ReactNode; tag: string; title: string; desc: string }) {
  return (
    <Link
      to={to}
      className="group glass-card rounded-3xl p-6 block hover:-translate-y-0.5 transition-transform"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="size-7 rounded-lg bg-primary/15 text-primary grid place-items-center">{icon}</span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{tag}</span>
      </div>
      <h4 className="font-display font-semibold text-lg leading-tight">{title}</h4>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{desc}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        Open <ArrowUpRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
      </span>
    </Link>
  );
}

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  fontSize: 12,
  color: "var(--foreground)",
} as const;
