function cleanName(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

// ThriveCart sends customer fields in bracketed query-string keys.
export function getThankYouName(search: Record<string, unknown>): string {
  const customer = record(record(search["thrivecart"])["customer"]);
  const first = cleanName(search["thrivecart[customer][firstname]"]) || cleanName(customer["firstname"]);
  const last = cleanName(search["thrivecart[customer][lastname]"]) || cleanName(customer["lastname"]);
  return [first, last].filter(Boolean).join(" ") || cleanName(search["name"]);
}