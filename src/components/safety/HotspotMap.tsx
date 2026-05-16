import { useEffect, useState } from "react";
import { hotspots } from "@/lib/mock-data";

const levelColor: Record<string, string> = {
  low: "#34d399",
  mid: "#fbbf24",
  high: "#fb7185",
};

export function HotspotMap({ height = 520 }: { height?: number }) {
  const [Map, setMap] = useState<null | typeof import("react-leaflet")>(null);
  const [L, setL] = useState<typeof import("leaflet") | null>(null);

  useEffect(() => {
    (async () => {
      const [rl, leaflet] = await Promise.all([
        import("react-leaflet"),
        import("leaflet"),
      ]);
      setMap(rl);
      setL(leaflet);
    })();
  }, []);

  if (!Map || !L) {
    return (
      <div
        className="w-full rounded-3xl bg-foreground/5 grid place-items-center text-xs text-muted-foreground"
        style={{ height }}
      >
        Loading map…
      </div>
    );
  }

  const { MapContainer, TileLayer, CircleMarker, Tooltip } = Map;

  return (
    <div className="rounded-3xl overflow-hidden ring-1 ring-foreground/10" style={{ height }}>
      <MapContainer
        center={[24.89, 67.02]}
        zoom={11}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        {hotspots.map((h) => (
          <CircleMarker
            key={h.name}
            center={[h.lat, h.lng]}
            radius={h.level === "high" ? 16 : h.level === "mid" ? 12 : 9}
            pathOptions={{
              color: levelColor[h.level],
              fillColor: levelColor[h.level],
              fillOpacity: 0.5,
              weight: 2,
            }}
          >
            <Tooltip>{h.name} — {h.level}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
