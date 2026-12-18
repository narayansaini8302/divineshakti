export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ""));
}
export function isValidPhone(value) {
  return /^[0-9+\s()-]{7,20}$/.test(String(value || ""));
}
export function sanitizeText(value) {
  return String(value || "").replace(/[<>]/g, "").trim();
}
