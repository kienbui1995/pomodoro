import { useEffect, useRef } from "react";
import { Leaf } from "lucide-react";
import { TimerDisplay } from "@/components/timer-display";
import { TaskList } from "@/components/task-list";
import { SettingsPanel } from "@/components/settings-panel";
import { isBreakMode, usePomodoroStore } from "@/lib/pomodoro-store";
import { playCompleteChime } from "@/lib/sound";
import { cn } from "@/lib/utils";

export function PomodoroApp() {
  const status = usePomodoroStore((s) => s.status);
  const mode = usePomodoroStore((s) => s.mode);
  const remainingSeconds = usePomodoroStore((s) => s.remainingSeconds);
  const soundEnabled = usePomodoroStore((s) => s.settings.soundEnabled);
  const phaseCompleteCount = usePomodoroStore((s) => s.phaseCompleteCount);
  const tick = usePomodoroStore((s) => s.tick);

  const prevPhaseComplete = useRef(phaseCompleteCount);
  const hydrated = useRef(false);

  useEffect(() => {
    hydrated.current = true;
  }, []);

  // Accurate interval tick
  useEffect(() => {
    if (status !== "running") return;
    const id = window.setInterval(() => tick(), 1000);
    return () => window.clearInterval(id);
  }, [status, tick]);

  // Document title
  useEffect(() => {
    const label =
      mode === "work"
        ? "Focus"
        : mode === "shortBreak"
          ? "Break"
          : "Long break";
    const mm = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
    const ss = String(remainingSeconds % 60).padStart(2, "0");
    document.title =
      status === "running" || status === "paused"
        ? `${mm}:${ss} · ${label}`
        : "Focus · Pomodoro";
  }, [remainingSeconds, mode, status]);

  // Play sound when a phase completes
  useEffect(() => {
    if (!hydrated.current) {
      prevPhaseComplete.current = phaseCompleteCount;
      return;
    }
    if (
      phaseCompleteCount > prevPhaseComplete.current &&
      soundEnabled
    ) {
      playCompleteChime();
    }
    prevPhaseComplete.current = phaseCompleteCount;
  }, [phaseCompleteCount, soundEnabled]);

  const isBreak = isBreakMode(mode);

  return (
    <div className="min-h-dvh bg-bg">
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden
      >
        <div
          className={cn(
            "absolute -top-32 left-1/2 -translate-x-1/2 h-[28rem] w-[36rem] rounded-full blur-3xl opacity-[0.12] transition-colors duration-700",
            isBreak ? "bg-break" : "bg-primary",
          )}
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12">
        <header className="flex items-center justify-between mb-10 sm:mb-12">
          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-300",
                isBreak
                  ? "bg-break-soft text-break"
                  : "bg-primary-soft text-primary",
              )}
            >
              <Leaf className="h-4 w-4" strokeWidth={2} />
            </div>
            <div>
              <h1 className="font-display text-lg font-medium tracking-tight text-fg leading-none">
                Focus
              </h1>
              <p className="text-xs text-fg-subtle mt-0.5">Pomodoro timer</p>
            </div>
          </div>
          <p className="hidden sm:block text-xs text-fg-subtle max-w-[12rem] text-right leading-relaxed">
            One thing at a time. Protect the quiet.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_22rem] gap-8 lg:gap-10 items-start">
          <div className="flex justify-center lg:justify-end lg:pr-4">
            <TimerDisplay />
          </div>

          <div className="flex flex-col gap-4 w-full max-w-md mx-auto lg:max-w-none lg:mx-0">
            <TaskList />
            <SettingsPanel />
          </div>
        </div>

        <footer className="mt-12 sm:mt-16 text-center text-xs text-fg-subtle">
          Work · break · repeat. Sessions stay in this browser.
        </footer>
      </div>
    </div>
  );
}
