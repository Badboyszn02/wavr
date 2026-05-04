export function newId(prefix = ""): string {
  const r = crypto.getRandomValues(new Uint8Array(12));
  let hex = "";
  for (const b of r) hex += b.toString(16).padStart(2, "0");
  return prefix ? `${prefix}_${hex}` : hex;
}
