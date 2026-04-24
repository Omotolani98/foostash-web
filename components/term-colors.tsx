import type { ReactNode } from "react";

const span = (color: string) =>
  function ColorSpan({ children }: { children: ReactNode }) {
    return <span style={{ color }}>{children}</span>;
  };

export const C = {
  prompt: span("#FF715B"),
  success: span("#1EA896"),
  comment: span("#555"),
  key: span("#A8D8FF"),
  val: span("#FFD580"),
  add: span("#1EA896"),
  remove: span("#FF715B"),
  change: span("#FFD580"),
  neutral: span("#555"),
  text: span("#F5F5F5"),
};
