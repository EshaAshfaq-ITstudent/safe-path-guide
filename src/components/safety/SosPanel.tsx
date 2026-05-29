import { AnimatePresence, motion } from "framer-motion";
import { Phone, MapPin, Users, Shield, X, Share2 } from "lucide-react";
import { SosBeacon } from "./Illustrations";

interface Props {
  open: boolean;
  onClose: () => void;
}

const contacts = [
  { name: "Mama", phone: "+92 300 1234567" },
  { name: "Ayesha (sister)", phone: "+92 333 9988776" },
  { name: "Hostel warden", phone: "+92 321 4455667" },
];

export function SosPanel({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-night/60 backdrop-blur-md" onClick={onClose} />
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="relative w-full max-w-md glass-card rounded-3xl p-6 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 size-9 rounded-full bg-foreground/5 hover:bg-foreground/10 grid place-items-center"
            >
              <X className="size-4" />
            </button>

            <div className="flex items-center gap-4">
              <SosBeacon className="size-20 shrink-0" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-destructive">Emergency mode</p>
                <h3 className="font-display font-bold text-2xl leading-tight">You are not alone.</h3>
                <p className="text-xs text-muted-foreground mt-1">Pick an action — your last location is staged.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <SosAction
                href="tel:15"
                icon={<Phone className="size-4" />}
                title="Call 15"
                desc="Police emergency"
                tone="destructive"
              />
              <SosAction
                icon={<Share2 className="size-4" />}
                title="Share location"
                desc="To trusted contacts"
              />
              <SosAction
                icon={<Shield className="size-4" />}
                title="Nearest police"
                desc="Saddar Stn · 1.2 km"
              />
              <SosAction
                icon={<MapPin className="size-4" />}
                title="Drop pin"
                desc="Mark this spot"
              />
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2 flex items-center gap-2">
                <Users className="size-3" /> Trusted contacts
              </p>
              <ul className="space-y-2">
                {contacts.map((c) => (
                  <li key={c.phone} className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-foreground/5">
                    <div>
                      <p className="text-sm font-semibold">{c.name}</p>
                      <p className="text-[11px] text-muted-foreground">{c.phone}</p>
                    </div>
                    <a
                      href={`tel:${c.phone.replace(/\s/g, "")}`}
                      className="size-9 rounded-full bg-risk-low text-white grid place-items-center"
                      aria-label={`Call ${c.name}`}
                    >
                      <Phone className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SosAction({
  href, icon, title, desc, tone,
}: { href?: string; icon: React.ReactNode; title: string; desc: string; tone?: "destructive" }) {
  const Cmp: any = href ? "a" : "button";
  const bg = tone === "destructive"
    ? "bg-destructive text-destructive-foreground"
    : "bg-foreground/5 hover:bg-foreground/10 text-foreground";
  return (
    <Cmp href={href} className={`p-3.5 rounded-2xl text-left transition-all ${bg}`}>
      <span className="size-9 rounded-xl bg-white/15 grid place-items-center mb-2">{icon}</span>
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-[11px] opacity-80 mt-0.5">{desc}</p>
    </Cmp>
  );
}