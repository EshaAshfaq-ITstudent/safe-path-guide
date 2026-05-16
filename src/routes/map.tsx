import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/safety/AppShell";
import { Hero } from "@/components/safety/Hero";
import { Card, CardHeader } from "@/components/safety/Card";
import { HotspotMap } from "@/components/safety/HotspotMap";
import { topCorridors } from "@/lib/mock-data";

export const Route = createFileRoute("/map")({
  component: () => (
    <AppShell>
      <Hero
        eyebrow="Hotspot map"
        title={<>Where risk <span className="text-risk-high">clusters</span> on the ground.</>}
        subtitle="DBSCAN-style clusters of reported incidents — sized and colored by intensity, refreshed as new reports come in."
      />
      <section className="px-6 lg:px-12 -mt-16 relative z-10 grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-3 lg:p-3">
          <HotspotMap />
        </Card>
        <Card>
          <CardHeader title="Top Risk Corridors" subtitle="Ranked by average risk score" />
          <ol className="space-y-3">
            {topCorridors.map((c, i) => (
              <li key={c.name} className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-muted-foreground tabular-nums w-5 text-right">{i + 1}.</span>
                  <div className="min-w-0">
                    <p className="font-medium truncate">{c.name}</p>
                    <p className="text-[11px] text-muted-foreground">{c.incidents.toLocaleString()} reported incidents</p>
                  </div>
                </div>
                <span className="font-mono text-risk-high text-xs shrink-0">{c.score.toFixed(3)}</span>
              </li>
            ))}
          </ol>
        </Card>
      </section>
    </AppShell>
  ),
});
