export function formatNewsDate(value?: string | null): string {
  const v = (value ?? "").trim();
  if (!v) return "";

  try {
    const dt = new Date(v);
    if (Number.isNaN(dt.getTime())) return v;

    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(dt);
  } catch {
    return v;
  }
}

export function newsArticlePath(id: number | string, slug?: string | null): string {
  const numId = String(id);
  const s = (slug ?? "").trim();
  if (s) return `/news/${numId}-${encodeURIComponent(s)}`;
  return `/news/${encodeURIComponent(numId)}`;
}

export function formatNewsCategory(value?: string | null): string {
  const v = (value ?? "").trim();
  if (!v) return "";

  const key = v.toLowerCase();
  const map: Record<string, string> = {
    automotive: "Automotive",
    ev: "EV",
    boat: "Boats",
    rv: "RVs",
    equipment: "Heavy Equipment",
    agriculture: "Agriculture",
    maritime: "Maritime",
    construction: "Construction",
    official: "Official",
  };

  if (map[key]) return map[key];
  if (key.length <= 4) return v.toUpperCase();
  return v.charAt(0).toUpperCase() + v.slice(1);
}
