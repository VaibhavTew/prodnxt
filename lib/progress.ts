import "server-only";
import { getContent } from "./store";

export type ProgressData = {
  percent: number;
  label: string;
};

export async function getProgress(): Promise<ProgressData | null> {
  const content = await getContent();
  const cfg = content.progress;

  const count = Math.max(0, cfg.manualCount);
  if (count === 0) return null;
  const goal = Math.max(1, cfg.goal);
  const percent = Math.min(100, Math.floor((count / goal) * 100));
  const label = cfg.label === "{percent}% to launch" ? "{percent}% of registration goal" : cfg.label;

  return {
    percent,
    label: label.replace("{percent}", String(percent)),
  };
}
