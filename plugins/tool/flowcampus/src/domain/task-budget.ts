import type { CampusTask } from "../contracts/index.js";
import policy from "./vendor/task-budget.json" with { type: "json" };

const rank = new Map(policy.priorityOrder.map((value, index) => [value, index]));
const comparisons: Record<string, (a: CampusTask, b: CampusTask) => number> = {
  priority: (a, b) => rank.get(a.priority)! - rank.get(b.priority)!,
  minutes: (a, b) => a.estimatedMinutes - b.estimatedMinutes,
  id: (a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
};
const order = policy.orderBy.map(field => comparisons[field]!);

function compare(a: CampusTask, b: CampusTask): number {
  for (const by of order) {
    const difference = by(a, b);
    if (difference) return difference;
  }
  return 0;
}

export function recommendCampusTasks(tasks: readonly CampusTask[], availableMinutes: number): CampusTask[] {
  if (!Number.isSafeInteger(availableMinutes) || availableMinutes < 0) throw new Error("invalid_task_budget");
  const candidates = tasks.filter(task => task.status === policy.eligibleStatus).sort(compare);
  const chosen: CampusTask[] = [];
  let remaining = availableMinutes;
  for (const task of candidates) {
    if (task.estimatedMinutes > remaining) continue;
    chosen.push(task);
    remaining -= task.estimatedMinutes;
  }
  return chosen;
}
