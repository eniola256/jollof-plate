// Fails closed: a missing or invalid UNLOCK_AT means "locked"
export function isUnlocked() {
  const at = new Date(process.env.UNLOCK_AT ?? "").getTime(); // NaN if missing
  return Date.now() >= at; // any comparison with NaN is false
}