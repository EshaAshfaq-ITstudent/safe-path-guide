import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { monthlyTrend, hourlyPattern, timeOfDay } from "@/lib/mock-data";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

export const Route = createFileRoute("/trends")({
  component: () => (
    <AppShell>
      <Hero
        eyebrow="Trends"
        title={<>When the city <span className="text-risk-mid">shifts</span> from calm to risky.</>}
        subtitle="Monthly rhythms, hourly heatmaps, and time-of-day shifts — the temporal fingerprint of safety."
      />
      <section className="px-6 lg:px-12 -mt-16 relative z-10 space-y-6">
        <Card>
          <CardHeader title="Monthly Risk Trend" subtitle="24-month signal across risk levels" />
          <div className="h-80">
            <ResponsiveContainer>
              <AreaChart data={monthlyTrend}>
                <defs>
                  {(["low","mid","high"] as const).map((k) => (
                    <linearGradient key={k} id={`g-${k}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={`var(--risk-${k})`} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={`var(--risk-${k})`} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--ink-soft)" fontSize={10} />
                <YAxis stroke="var(--ink-soft)" fontSize={11} />
                <Tooltip contentStyle={tip} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="low"  stroke="var(--risk-low)"  fill="url(#g-low)"  strokeWidth={2} />
                <Area type="monotone" dataKey="mid"  stroke="var(--risk-mid)"  fill="url(#g-mid)"  strokeWidth={2} />
                <Area type="monotone" dataKey="high" stroke="var(--risk-high)" fill="url(#g-high)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader title="Hourly Risk Pattern" subtitle="Stacked counts per hour, 0–23" />
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={hourlyPattern}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="hour" stroke="var(--ink-soft)" fontSize={11} />
                  <YAxis stroke="var(--ink-soft)" fontSize={11} />
                  <Tooltip contentStyle={tip} />
                  <Bar dataKey="low"  stackId="a" fill="var(--risk-low)"  />
                  <Bar dataKey="mid"  stackId="a" fill="var(--risk-mid)"  />
                  <Bar dataKey="high" stackId="a" fill="var(--risk-high)" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <CardHeader title="Time of Day Split" subtitle="Risk concentration shifts after dark" />
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={timeOfDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="period" stroke="var(--ink-soft)" fontSize={11} />
                  <YAxis stroke="var(--ink-soft)" fontSize={11} />
                  <Tooltip contentStyle={tip} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="low"  stackId="a" fill="var(--risk-low)"  />
                  <Bar dataKey="mid"  stackId="a" fill="var(--risk-mid)"  />
                  <Bar dataKey="high" stackId="a" fill="var(--risk-high)" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-risk-high/10 via-glass to-glass">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-risk-high">Time-based alert</p>
          <h3 className="font-display font-bold text-2xl lg:text-3xl mt-2 leading-tight">
            High-risk areas are <span className="text-risk-high">3.1×</span> riskier after 9 PM.
          </h3>
          <p className="text-sm text-muted-foreground mt-3 max-w-2xl leading-relaxed">
            Across the dataset, night-window incidents account for the steepest spike in stalking and harassment categories.
            Plan transport ahead during this window.
          </p>
        </Card>
      </section>
    </AppShell>
  ),
});

const tip = {
  background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12,
} as const;
