"use client";

import { useCountUp } from "@/lib/use-count-up";

const PATTERN = /^([^0-9.]*)(\d*\.?\d+)(.*)$/;

export function AnimatedNumber({ value, duration = 900 }: { value: React.ReactNode; duration?: number }) {
  const raw = typeof value === "number" ? String(value) : typeof value === "string" ? value : null;
  const match = raw?.match(PATTERN);

  const target = match ? parseFloat(match[2]) : null;
  const animated = useCountUp(target ?? 0, duration);

  if (!match || target === null) return <>{value}</>;

  const [, prefix, numStr, suffix] = match;
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

  return (
    <>
      {prefix}
      {animated.toFixed(decimals)}
      {suffix}
    </>
  );
}
