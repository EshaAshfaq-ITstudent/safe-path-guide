import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { SosPanel } from "./SosPanel";
import {
  LayoutDashboard,
  LineChart,
  MapPinned,
  SlidersHorizontal,
  Sparkles,
  Route as RouteIcon,
  Megaphone,
  Shield,
  Bell,
} from "lucide-react";

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/trends", label: "Trends", icon: LineChart },
  { to: "/map", label: "Map", icon: MapPinned },
  { to: "/factors", label: "Factors", icon: SlidersHorizontal },
  { to: "/predict", label: "Predict", icon: Sparkles },
  { to: "/routes", label: "Safe Routes", icon: RouteIcon },
  { to: "/community", label: "Community", icon: Megaphone },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const loc = useLocation();
  const [sos, setSos] = useState(false);
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Ambient aurora background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 size-[520px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 size-[480px] rounded-full bg-risk-low/15 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 size-[420px] rounded-full bg-risk-mid/10 blur-[120px]" />
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 flex-col p-6 z-40 glass-card border-r">
        <Link to="/" className="flex items-center gap-3 mb-10">
          <div className="relative size-10 rounded-2xl bg-primary grid place-items-center shadow-lg shadow-primary/30">
            <Shield className="size-5 text-primary-foreground" />
            <span className="absolute -top-0.5 -right-0.5 size-3 rounded-full bg-risk-low text-risk-low animate-ping-soft relative" />
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Karachi</p>
            <p className="font-display font-bold text-lg leading-tight">Safety Lens</p>
          </div>
        </Link>

        <nav className="flex flex-col gap-1">
          {nav.map(({ to, label, icon: Icon }) => {
            const active = loc.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent/40"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-accent ring-1 ring-primary/20"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className="relative size-4" />
                <span className="relative font-medium">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto glass-card rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="relative size-2 rounded-full bg-risk-low text-risk-low animate-ping-soft" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Live signal</span>
          </div>
          <p className="text-xs leading-relaxed text-pretty">
            Model active — 100k records feeding risk scores. Updated 12s ago.
          </p>
        </div>
      </aside>

      {/* Top bar (mobile) */}
      <header className="lg:hidden sticky top-0 z-40 glass-card border-b px-5 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-9 rounded-xl bg-primary grid place-items-center">
            <Shield className="size-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-[9px] font-medium uppercase tracking-widest text-muted-foreground leading-none">Karachi</p>
            <p className="font-display font-bold text-base leading-tight">Safety Lens</p>
          </div>
        </Link>
        <button className="size-10 rounded-full glass-card grid place-items-center" aria-label="Alerts">
          <Bell className="size-4" />
        </button>
      </header>

      <main className="lg:pl-64 pb-28 lg:pb-12">{children}</main>

      {/* Floating desktop SOS button */}
      <button
        onClick={() => setSos(true)}
        className="hidden lg:flex fixed bottom-6 right-6 z-50 items-center gap-2 px-5 h-14 rounded-full bg-destructive text-destructive-foreground shadow-2xl shadow-destructive/40 hover:scale-[1.03] transition-transform font-display font-bold tracking-tight"
        aria-label="Open emergency panel"
      >
        <span className="relative size-2.5 rounded-full bg-white text-white animate-ping-soft" />
        SOS
      </button>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-4 left-4 right-4 z-50 glass-dark rounded-3xl px-3 py-2 flex items-center justify-between text-white">
        {nav.slice(0, 4).map(({ to, label, icon: Icon }) => {
          const active = loc.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`relative flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-colors ${
                active ? "text-white" : "text-white/45"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="mob-pill"
                  className="absolute inset-0 bg-white/10 rounded-2xl ring-1 ring-white/15"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="relative size-4" />
              <span className="relative text-[10px] font-semibold tracking-tight">{label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => setSos(true)}
          className="relative -translate-y-3 size-14 grid place-items-center rounded-full bg-destructive text-destructive-foreground shadow-2xl shadow-destructive/40 ring-4 ring-background"
          aria-label="Emergency"
        >
          <span className="absolute inset-0 rounded-full bg-destructive/60 animate-ping" />
          <span className="relative font-display font-black text-xs tracking-tight">SOS</span>
        </button>
      </nav>

      <SosPanel open={sos} onClose={() => setSos(false)} />
    </div>
  );
}
