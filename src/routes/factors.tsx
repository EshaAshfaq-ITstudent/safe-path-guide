import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { lightingImpact, policeImpact, weatherRisk, areaVolume } from "@/lib/mock-data";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const tip = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 } as const;

export const Route = createFileRoute("/factors")({
  component: () => (
    <AppShell>
      <Hero
        eyebrow="Drivers"
        title={<>What actually <span className="text-primary">moves the needle</span>.</>}
        subtitle="Lighting, police presence, weather, and area type — the features that shape every risk score."
      />
      <section className="px-6 lg:px-12 -mt-16 relative z-10 grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Lighting Condition Impact" subtitle="Stacked risk distribution by lighting" />
          <Stacked data={lightingImpact} xKey="condition" />
        </Card>
        <Card>
          <CardHeader title="Police Presence Impact" subtitle="Patrol density vs reported risk" />
          <Stacked data={policeImpact} xKey="presence" />
        </Card>
        <Card>
          <CardHeader title="Weather vs Avg Risk Score" subtitle="Mean risk per weather condition" />
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={weatherRisk}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="weather" stroke="var(--ink-soft)" fontSize={11} />
                <YAxis stroke="var(--ink-soft)" fontSize={11} domain={[0, 0.6]} />
                <Tooltip contentStyle={tip} />
                <Bar dataKey="avg" fill="var(--risk-mid)" radius={[8,8,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHeader title="Area Type Volume" subtitle="Total records per area type" />
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={areaVolume}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="area" stroke="var(--ink-soft)" fontSize={11} />
                <YAxis stroke="var(--ink-soft)" fontSize={11} />
                <Tooltip contentStyle={tip} />
                <Bar dataKey="records" fill="var(--primary)" radius={[8,8,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </section>
    </AppShell>
  ),
});

function Stacked({ data, xKey }: { data: any[]; xKey: string }) {
  return (
    <div className="h-72">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey={xKey} stroke="var(--ink-soft)" fontSize={11} />
          <YAxis stroke="var(--ink-soft)" fontSize={11} />
          <Tooltip contentStyle={tip} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="low"  stackId="a" fill="var(--risk-low)"  />
          <Bar dataKey="mid"  stackId="a" fill="var(--risk-mid)"  />
          <Bar dataKey="high" stackId="a" fill="var(--risk-high)" radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
