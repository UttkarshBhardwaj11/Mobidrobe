interface Turn {
  role: "user" | "assistant";
  content: string;
}

// Time of day alone is not an occasion. Only the user's words supply context.
export function needsOccasion(messages: readonly Turn[]): boolean {
  const latest = messages.at(-1);
  if (latest?.role !== "user") return false;
  const genericRequest = /\b(?:what\s+(?:should|can|could)\s+i\s+wear|what\s+to\s+wear|(?:suggest|recommend|pick|choose)\s+(?:me\s+)?(?:an?\s+)?(?:outfit|look))\b/i;
  if (!genericRequest.test(latest.content)) return false;
  const occasion = /\b(?:casual|formal|party|wedding|sangeet|office|work|meeting|interview|date\s+night|dinner|brunch|college|school|outing|errands|gym|workout|festival|concert|ceremony|celebration|home|everyday|smart\s+casual)\b/i;
  return !messages.some((m) => m.role === "user" && occasion.test(m.content));
}