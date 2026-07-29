import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  isBreak?: boolean;
  isRunning?: boolean;
  children?: ReactNode;
  className?: string;
}

export function ProgressRing({
  progress,
  size = 280,
  strokeWidth = 6,
  isBreak = false,
  isRunning = false,
  children,
  className,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(1, Math.max(0, progress));
  const offset = circumference * (1 - clamped);

  const trackColor = isBreak
    ? "var(--color-break-soft)"
    : "var(--color-primary-soft)";
  const progressColor = isBreak
    ? "var(--color-break)"
    : "var(--color-primary)";

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90"
        aria-hidden
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={progressColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn(
            isRunning && !isBreak && "drop-shadow-[0_0_8px_var(--color-primary-ring)]",
            isRunning && isBreak && "drop-shadow-[0_0_8px_var(--color-break-ring)]",
          )}
          style={{
            transitionProperty: "stroke-dashoffset",
            transitionDuration: isRunning ? "1s" : "0.3s",
            transitionTimingFunction: "linear",
          }}
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}
