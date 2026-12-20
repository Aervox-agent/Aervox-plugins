import policy from "./vendor/departure.json" with { type: "json" };

/** Use epoch milliseconds throughout. Only the task budget rounds down. */
export function departureWindow(now: number, start: number, travelSeconds: number, bufferMinutes: number) {
  const durations: Record<string, number> = { travel: travelSeconds * 1000, buffer: bufferMinutes * 60000 };
  const cutoff = (parts: string[]) => parts.reduce((time, part) => time - durations[part]!, start);
  const departure = cutoff(policy.departureLead);
  const freeMinutes = Math.max(0, Math.floor((departure - now) / 60000));
  const isLate = now > cutoff(policy.lateLead);
  const departureStatus = isLate ? "late" : now >= departure ? "leave_now"
    : freeMinutes <= policy.soonThroughMinutes ? "soon" : "relaxed";
  return { departureAt: new Date(departure).toISOString(), freeMinutes, isLate, departureStatus } as const;
}
