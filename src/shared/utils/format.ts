export const fmtMoney = (amount: number | string, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(Number(amount));

export const fmtDate = (iso?: string | null) =>
  iso ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(iso)) : "—";

export const fmtDateTime = (iso?: string | null) =>
  iso ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)) : "—";

export const initials = (first?: string, last?: string) =>
  `${(first ?? "?")[0]}${(last ?? "")[0] ?? ""}`.toUpperCase();
