import { Payload } from "../types";

export function resolveUrl(
  url: string,
  payload?: Payload,
): { resolvedUrl: string; remainingPayload: Payload } {
  if (!payload || payload instanceof FormData) {
    return { resolvedUrl: url, remainingPayload: payload };
  }

  const remaining = { ...payload };
  const resolvedUrl = url.replace(/:([a-zA-Z_]+)/g, (_, key) => {
    if (key in remaining) {
      const value = String(remaining[key]);
      delete remaining[key];
      return value;
    }
    return `:${key}`; // leave untouched if key is missing
  });

  return { resolvedUrl, remainingPayload: remaining };
}
