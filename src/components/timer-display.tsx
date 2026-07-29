import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/progress-ring";
import {
  isBreakMode,
  modeLabel,
  usePomodoroStore,
  type TimerMode,
} from "@/lib/pomodoro-store";
import { cn, formatTime } from "@/lib/utils";

const MODES: { id: TimerMode; label: string }[] = [
  { id: "work", label: "Focus" },
  { id: "shortBreak", label: "Short" },
  { id: "longBreak", label: "Long" },
];

export function TimerDisplay() {
  const mode = usePomodoroStore((s) => s.mode);
  const status = usePomodoroStore((s) => s.status);
  const remainingSeconds = usePomodoroStore((s) => s.remainingSeconds);
  const totalSeconds = usePomodoroStore((s) => s.totalSeconds);
  const completedSessions = usePomodoroStore((s) => s.completedSessions);
  const sessionInCycle = usePomodoroStore((s) => s.sessionInCycle);
  const sessionsUntilLongBreak = usePomodoroStore(
    (s) => s.settings.sessionsUntilLongBreak,
  );
  const activeTaskId = usePomodoroStore((s) => s.activeTaskId);
  const tasks = usePomodoroStore((s) => s.tasks);
  const start = usePomodoroStore((s) => s.start);
  const pause = usePomodoroStore((s) => s.pause);
  const reset = usePomodoroStore((s) => s.reset);
  const skip = usePomodoroStore((s) => s.skip);
  const setMode = usePomodoroStore((s) => s.setMode);

  const isBreak = isBreakMode(mode);
  const isRunning = status === "running";
  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const activeTask = tasks.find((t) => t.id === activeTaskId);

  return (
    <section className="flex flex-col items-center gap-6 w-full">
      {/* Mode tabs */}
      <div
        className="inline-flex p-1 rounded-xl bg-bg-elevated border border-border"
        role="tablist"
        aria-label="Timer mode"
      >
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              role="tab"
              aria-selected={active}
              onClick={() => setMode(m.id)}
              className={cn(
                "relative px-3.5 sm:px-4 h-9 rounded-lg text-sm font-medium transition-[background-color,color] duration-150",
                active
                  ? isBreakMode(m.id)
                    ? "bg-break-soft text-break"
                    : "bg-primary-soft text-primary"
                  : "text-fg-muted hover:text-fg",
              )}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {/* Ring + time */}
      <ProgressRing
        progress={progress}
        isBreak={isBreak}
        isRunning={isRunning}
        size={260}
        strokeWidth={5}
        className="sm:scale-100 scale-[0.92]"
      >
        <p
          className={cn(
            "text-xs font-medium uppercase tracking-[0.14em] mb-1 transition-colors duration-200",
            isBreak ? "text-break" : "text-primary",
          )}
        >
          {modeLabel(mode)}
          {isRunning ? " · running" : status === "paused" ? " · paused" : ""}
        </p>
        <p
          className="font-mono tabular text-[3.5rem] sm:text-6xl font-medium tracking-tight text-fg leading-none"
          aria-live="polite"
          aria-atomic="true"
        >
          {formatTime(remainingSeconds)}
        </p>
        {activeTask && !activeTask.done ? (
          <p className="mt-3 max-w-[11rem] text-center text-sm text-fg-muted truncate">
            {activeTask.title}
          </p>
        ) : (
          <p className="mt-3 text-sm text-fg-subtle">
            {isBreak ? "Rest and recharge" : "Stay with the work"}
          </p>
        )}
      </ProgressRing>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          size="icon"
          onClick={reset}
          aria-label="Reset timer"
          title="Reset"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        <Button
          size="lg"
          onClick={() => (isRunning ? pause() : start())}
          className={cn(
            "min-w-[8.5rem] rounded-xl",
            isBreak && "bg-break text-bg hover:opacity-90",
          )}
          aria-label={isRunning ? "Pause timer" : "Start timer"}
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" fill="currentColor" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" fill="currentColor" />
              {status === "paused" ? "Resume" : "Start"}
            </>
          )}
        </Button>

        <Button
          variant="secondary"
          size="icon"
          onClick={skip}
          aria-label="Skip to next phase"
          title="Skip"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      {/* Session dots + count */}
      <div className="flex flex-col items-center gap-2">
        <div
          className="flex items-center gap-2"
          role="status"
          aria-label={`${sessionInCycle} of ${sessionsUntilLongBreak} sessions until long break`}
        >
          {Array.from({ length: sessionsUntilLongBreak }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-2 w-2 rounded-full transition-colors duration-200",
                i < sessionInCycle
                  ? "bg-primary"
                  : i === sessionInCycle && mode === "work" && isRunning
                    ? "bg-primary/50 ring-2 ring-primary/30"
                    : "bg-bg-muted border border-border-strong",
              )}
            />
          ))}
        </div>
        <p className="text-sm text-fg-muted">
          <span className="font-mono tabular text-fg font-medium">
            {completedSessions}
          </span>{" "}
          {completedSessions === 1 ? "session" : "sessions"} completed today
        </p>
      </div>
    </section>
  );
}
