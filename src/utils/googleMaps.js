export function isGoogleMapsKeyConfigured(key) {
  if (!key || typeof key !== "string") return false;
  const trimmed = key.trim();
  if (trimmed.length < 20) return false;

  const invalidPatterns = [
    "your_google",
    "your_api",
    "api_key_here",
    "paste_your",
    "xxxxxxxx",
    "example",
  ];

  const lower = trimmed.toLowerCase();
  return !invalidPatterns.some((p) => lower.includes(p));
}
