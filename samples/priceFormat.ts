export type PriceFormatInput = {
  price?: string | number | null;
  price_text?: string | null;
  currency?: string | null;
  fallbackText?: string;
};

function parseNumericLike(value: string): number | null {
  const raw = String(value || "").trim();
  if (!raw) return null;
  const stripped = raw.replace(/[\s,]/g, "").replace(/^\$/, "").replace(/\$$/, "");
  if (!/^-?\d+(?:\.\d+)?$/.test(stripped)) return null;
  const n = Number(stripped);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatListingPrice(input: PriceFormatInput): string {
  const fallback = String(input.fallbackText || "Contact for price");

  const pt = String(input.price_text || "").trim();
  if (pt) {
    const n = parseNumericLike(pt);
    if (n != null && n > 0) {
      return formatNumericPrice(n, input.currency);
    }
    return pt;
  }

  const n = typeof input.price === "number" ? input.price : Number(input.price);
  if (Number.isFinite(n) && n > 0) {
    return formatNumericPrice(n, input.currency);
  }

  return fallback;
}

export function formatNumericPrice(value: number, currency?: string | null): string {
  const n = Number(value);
  if (!(Number.isFinite(n) && n > 0)) return "";

  const cur = String(currency || "USD").trim().toUpperCase() || "USD";
  const maxFractionDigits = Number.isInteger(n) ? 0 : 2;

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: cur,
      maximumFractionDigits: maxFractionDigits,
    }).format(n);
  } catch {
    const rounded = maxFractionDigits === 0 ? Math.round(n) : n;
    if (cur === "USD") return `$${rounded.toLocaleString("en-US")}`;
    return `${rounded.toLocaleString("en-US")} ${cur}`;
  }
}
