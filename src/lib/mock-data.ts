export const KPI = {
  records: 102481,
  areas: 50,
  avgRisk: 0.492,
  highRiskPct: 52.8,
};

export const riskDistribution = [
  { name: "Low", value: 24891, color: "var(--risk-low)" },
  { name: "Medium", value: 22810, color: "var(--risk-mid)" },
  { name: "High", value: 54780, color: "var(--risk-high)" },
];

export const crimeFrequency = [
  { type: "None", count: 31200 },
  { type: "Harassment", count: 16800 },
  { type: "Assault", count: 15400 },
  { type: "Stalking", count: 14900 },
  { type: "Molestation", count: 14700 },
  { type: "Theft", count: 9800 },
];

export const areaTypeRisk = [
  { area: "Bus Stop", low: 1200, mid: 3400, high: 4200 },
  { area: "Hospital", low: 1800, mid: 2800, high: 3100 },
  { area: "Market", low: 3200, mid: 8400, high: 12100 },
  { area: "Park", low: 1600, mid: 3000, high: 4800 },
  { area: "Residential", low: 8400, mid: 14200, high: 22100 },
  { area: "Road", low: 1900, mid: 3100, high: 4400 },
  { area: "University", low: 900, mid: 1400, high: 1700 },
];

export const monthlyTrend = Array.from({ length: 24 }).map((_, i) => {
  const month = `${2024 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`;
  return {
    month,
    low: 200 + Math.round(Math.sin(i / 2) * 30),
    mid: 780 + Math.round(Math.sin(i / 3) * 40),
    high: 1080 + Math.round(Math.cos(i / 2.5) * 60),
  };
});

export const hourlyPattern = Array.from({ length: 24 }).map((_, h) => {
  const isNight = h >= 19 || h <= 4;
  const isDay = h >= 9 && h <= 16;
  return {
    hour: h,
    low: isDay ? 900 + Math.round(Math.random() * 200) : 300,
    mid: isDay ? 1900 + Math.round(Math.random() * 200) : 800,
    high: isNight ? 3600 + Math.round(Math.random() * 200) : 1300,
  };
});

export const timeOfDay = [
  { period: "Morning", low: 2800, mid: 12400, high: 19800 },
  { period: "Afternoon", low: 2400, mid: 13200, high: 5200 },
  { period: "Evening", low: 1200, mid: 4200, high: 11200 },
  { period: "Night", low: 600, mid: 1400, high: 31200 },
];

export const lightingImpact = [
  { condition: "Dark", low: 600, mid: 3800, high: 14200 },
  { condition: "Poorly Lit", low: 1200, mid: 6200, high: 19100 },
  { condition: "Well Lit", low: 4200, mid: 18400, high: 23800 },
];

export const policeImpact = [
  { presence: "High", low: 1900, mid: 3200, high: 2100 },
  { presence: "Low", low: 3800, mid: 17200, high: 19800 },
  { presence: "Moderate", low: 2400, mid: 14200, high: 12800 },
  { presence: "None", low: 1100, mid: 4800, high: 12100 },
];

export const weatherRisk = [
  { weather: "Rainy", avg: 0.48 },
  { weather: "Clear", avg: 0.46 },
  { weather: "Foggy", avg: 0.47 },
];

export const areaVolume = [
  { area: "Residential", records: 42100 },
  { area: "Market", records: 22400 },
  { area: "Hospital", records: 7100 },
  { area: "Road", records: 6800 },
  { area: "Bus Stop", records: 6200 },
  { area: "Park", records: 5800 },
  { area: "University", records: 3100 },
];

export const topCorridors = [
  { name: "DHA Phase 6", incidents: 17426, score: 0.496 },
  { name: "City Railway Station", incidents: 17043, score: 0.496 },
  { name: "Baldia Town", incidents: 16809, score: 0.495 },
  { name: "North Nazimabad", incidents: 16819, score: 0.495 },
  { name: "Ittehad Town", incidents: 16684, score: 0.495 },
  { name: "Abbasi Shaheed Hospital", incidents: 16654, score: 0.494 },
  { name: "Hill Park", incidents: 16611, score: 0.494 },
  { name: "SITE Area", incidents: 16734, score: 0.494 },
  { name: "Kemari", incidents: 16779, score: 0.494 },
  { name: "Sohrab Goth Bus Terminal", incidents: 16909, score: 0.494 },
];

// Approx Karachi hotspot coords for the map preview
export const hotspots: { name: string; lat: number; lng: number; level: "low" | "mid" | "high" }[] = [
  { name: "DHA Phase 6", lat: 24.8005, lng: 67.0473, level: "high" },
  { name: "City Railway Station", lat: 24.8527, lng: 67.0177, level: "high" },
  { name: "Baldia Town", lat: 24.9482, lng: 66.9476, level: "high" },
  { name: "North Nazimabad", lat: 24.9344, lng: 67.0359, level: "mid" },
  { name: "Ittehad Town", lat: 24.9118, lng: 66.9810, level: "high" },
  { name: "Abbasi Shaheed Hospital", lat: 24.9320, lng: 67.0489, level: "mid" },
  { name: "Hill Park", lat: 24.8718, lng: 67.0492, level: "mid" },
  { name: "SITE Area", lat: 24.8773, lng: 66.9890, level: "high" },
  { name: "Kemari", lat: 24.8378, lng: 66.9892, level: "mid" },
  { name: "Sohrab Goth", lat: 24.9495, lng: 67.0928, level: "high" },
  { name: "Civil Hospital", lat: 24.8607, lng: 67.0099, level: "mid" },
  { name: "Liaquatabad", lat: 24.9095, lng: 67.0420, level: "high" },
  { name: "Saddar", lat: 24.8587, lng: 67.0276, level: "high" },
  { name: "Gulshan Iqbal", lat: 24.9210, lng: 67.0902, level: "mid" },
  { name: "Korangi", lat: 24.8401, lng: 67.1295, level: "low" },
];

export const communityReports = [
  { id: 1, area: "Saddar Market", time: "12 min ago", note: "Group of men following women shoppers.", level: "high" as const },
  { id: 2, area: "Gulshan Block 6", time: "38 min ago", note: "Street lights out near the park entrance.", level: "mid" as const },
  { id: 3, area: "Clifton Beach View", time: "2 hr ago", note: "Felt safe — heavy patrol presence.", level: "low" as const },
  { id: 4, area: "Liaquatabad Underpass", time: "4 hr ago", note: "Catcalling incident reported.", level: "high" as const },
];

// Searchable Karachi area catalogue for autocomplete
export const karachiAreas: { name: string; lat: number; lng: number }[] = [
  { name: "Gulberg", lat: 24.9213, lng: 67.0625 },
  { name: "Saddar", lat: 24.8587, lng: 67.0276 },
  { name: "DHA Phase 6", lat: 24.8005, lng: 67.0473 },
  { name: "Liaquatabad", lat: 24.9095, lng: 67.0420 },
  { name: "Clifton", lat: 24.8138, lng: 67.0300 },
  { name: "Gulshan-e-Iqbal", lat: 24.9210, lng: 67.0902 },
  { name: "North Nazimabad", lat: 24.9344, lng: 67.0359 },
  { name: "Korangi", lat: 24.8401, lng: 67.1295 },
  { name: "Malir", lat: 24.8950, lng: 67.2070 },
  { name: "Orangi Town", lat: 24.9474, lng: 66.9853 },
  { name: "Baldia Town", lat: 24.9482, lng: 66.9476 },
  { name: "Kemari", lat: 24.8378, lng: 66.9892 },
  { name: "Sohrab Goth", lat: 24.9495, lng: 67.0928 },
  { name: "SITE Area", lat: 24.8773, lng: 66.9890 },
  { name: "Tariq Road", lat: 24.8736, lng: 67.0670 },
  { name: "Nazimabad", lat: 24.9112, lng: 67.0356 },
  { name: "PECHS", lat: 24.8654, lng: 67.0680 },
  { name: "Hill Park", lat: 24.8718, lng: 67.0492 },
  { name: "M.A. Jinnah Road", lat: 24.8650, lng: 67.0237 },
  { name: "Shahrah-e-Faisal", lat: 24.8730, lng: 67.0640 },
];

// Step-by-step directions per candidate route id (A/B/C in /routes)
export const routeSteps: Record<string, { step: string; note?: string }[]> = {
  A: [
    { step: "Start at Gulberg Chowrangi", note: "Lit · busy footfall" },
    { step: "Take Khayaban-e-Ittehad north" },
    { step: "Continue past Liaquatabad Police Station", note: "Patrol within 400m" },
    { step: "Merge onto M.A. Jinnah Road" },
    { step: "Arrive at Saddar" },
  ],
  B: [
    { step: "Start at Gulberg Chowrangi" },
    { step: "Turn onto Commercial Avenue", note: "Mixed lighting" },
    { step: "Cross Tariq Road junction" },
    { step: "Continue via Shahrah-e-Faisal service road" },
    { step: "Arrive at Saddar" },
  ],
  C: [
    { step: "Start at Gulberg Chowrangi" },
    { step: "Cut through Service Lane", note: "Poorly lit · quiet stretch" },
    { step: "Pass under Liaquatabad Underpass", note: "Recent unsafe reports" },
    { step: "Connect to M.A. Jinnah Road" },
    { step: "Arrive at Saddar" },
  ],
};

// Safety reasoning bullets per route
export const routeSafetyReasons: Record<string, string[]> = {
  A: [
    "92% of the route is under continuous street lighting",
    "Two active patrol units within 600m of the path",
    "Passes three public landmarks — never empty",
    "No incident reports in the last 96 hours",
  ],
  B: [
    "Partial lighting between commercial blocks",
    "Moderate footfall throughout the evening",
    "One reported incident in the last 7 days",
  ],
  C: [
    "Multiple dark stretches with no nearby patrol",
    "Avoids busy roads — low pedestrian footfall",
    "Three recent community reports along the path",
  ],
};

// Live community markers (shown as red pulses on the map)
export const reportMarkers: { id: number; name: string; lat: number; lng: number; note: string; minutesAgo: number }[] = [
  { id: 101, name: "Saddar Market", lat: 24.8587, lng: 67.0276, note: "Group following women shoppers", minutesAgo: 12 },
  { id: 102, name: "Liaquatabad Underpass", lat: 24.9095, lng: 67.0420, note: "Catcalling incident", minutesAgo: 240 },
  { id: 103, name: "Gulshan Block 6", lat: 24.9210, lng: 67.0902, note: "Street lights out", minutesAgo: 38 },
];

// Area-of-day timeline used by AreaTimeline component
export const areaTimelines: Record<string, { period: string; level: "low" | "mid" | "high"; note: string }[]> = {
  default: [
    { period: "6 – 11 AM", level: "low", note: "Calmest window — high footfall, shops opening" },
    { period: "11 AM – 4 PM", level: "low", note: "Steady traffic, markets active" },
    { period: "4 – 8 PM", level: "mid", note: "Rush hour — risk creeps up near transit hubs" },
    { period: "8 PM – 12 AM", level: "high", note: "Risk spikes 3× after 9 PM under poor lighting" },
    { period: "12 – 6 AM", level: "high", note: "Highest reported incidents; avoid solo travel" },
  ],
};
