import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TimerMode = "work" | "shortBreak" | "longBreak";
export type TimerStatus = "idle" | "running" | "paused";

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
}

export interface PomodoroSettings {
  workMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  sessionsUntilLongBreak: number;
  soundEnabled: boolean;
}

interface PomodoroState {
  settings: PomodoroSettings;
  mode: TimerMode;
  status: TimerStatus;
  remainingSeconds: number;
  totalSeconds: number;
  completedSessions: number;
  sessionInCycle: number;
  tasks: Task[];
  activeTaskId: string | null;
  /** Bumps when a phase completes so UI can play sound */
  phaseCompleteCount: number;

  setSettings: (partial: Partial<PomodoroSettings>) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  skip: () => void;
  setMode: (mode: TimerMode) => void;

  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  setActiveTask: (id: string | null) => void;
  clearCompletedTasks: () => void;
}

function durationForMode(settings: PomodoroSettings, mode: TimerMode): number {
  switch (mode) {
    case "work":
      return settings.workMinutes * 60;
    case "shortBreak":
      return settings.shortBreakMinutes * 60;
    case "longBreak":
      return settings.longBreakMinutes * 60;
  }
}

const DEFAULT_SETTINGS: PomodoroSettings = {
  workMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  sessionsUntilLongBreak: 4,
  soundEnabled: true,
};

export const usePomodoroStore = create<PomodoroState>()(
  persist(
    (set, get) => {
      const initialTotal = durationForMode(DEFAULT_SETTINGS, "work");
      return {
        settings: DEFAULT_SETTINGS,
        mode: "work" as TimerMode,
        status: "idle" as TimerStatus,
        remainingSeconds: initialTotal,
        totalSeconds: initialTotal,
        completedSessions: 0,
        sessionInCycle: 0,
        tasks: [] as Task[],
        activeTaskId: null as string | null,
        phaseCompleteCount: 0,

        setSettings: (partial) => {
          const { settings, mode, status } = get();
          const next = { ...settings, ...partial };
          next.workMinutes = Math.min(90, Math.max(1, Math.round(next.workMinutes)));
          next.shortBreakMinutes = Math.min(
            30,
            Math.max(1, Math.round(next.shortBreakMinutes)),
          );
          next.longBreakMinutes = Math.min(
            60,
            Math.max(1, Math.round(next.longBreakMinutes)),
          );
          next.sessionsUntilLongBreak = Math.min(
            12,
            Math.max(1, Math.round(next.sessionsUntilLongBreak)),
          );

          if (status === "idle") {
            const total = durationForMode(next, mode);
            set({
              settings: next,
              totalSeconds: total,
              remainingSeconds: total,
            });
          } else {
            set({ settings: next });
          }
        },

        start: () => set({ status: "running" }),
        pause: () => set({ status: "paused" }),

        reset: () => {
          const { settings, mode } = get();
          const total = durationForMode(settings, mode);
          set({
            status: "idle",
            remainingSeconds: total,
            totalSeconds: total,
          });
        },

        setMode: (mode) => {
          const { settings } = get();
          const total = durationForMode(settings, mode);
          set({
            mode,
            status: "idle",
            remainingSeconds: total,
            totalSeconds: total,
          });
        },

        tick: () => {
          const state = get();
          if (state.status !== "running") return;

          if (state.remainingSeconds <= 1) {
            let nextMode: TimerMode;
            let sessionInCycle = state.sessionInCycle;
            let completedSessions = state.completedSessions;

            if (state.mode === "work") {
              completedSessions += 1;
              sessionInCycle += 1;
              if (sessionInCycle >= state.settings.sessionsUntilLongBreak) {
                nextMode = "longBreak";
                sessionInCycle = 0;
              } else {
                nextMode = "shortBreak";
              }
            } else {
              nextMode = "work";
            }

            const total = durationForMode(state.settings, nextMode);
            set({
              mode: nextMode,
              status: "idle",
              remainingSeconds: total,
              totalSeconds: total,
              sessionInCycle,
              completedSessions,
              phaseCompleteCount: state.phaseCompleteCount + 1,
            });
            return;
          }

          set({ remainingSeconds: state.remainingSeconds - 1 });
        },

        skip: () => {
          const state = get();
          let nextMode: TimerMode;
          let sessionInCycle = state.sessionInCycle;

          if (state.mode === "work") {
            // Skip work without counting a completed session
            if (sessionInCycle + 1 >= state.settings.sessionsUntilLongBreak) {
              nextMode = "longBreak";
            } else {
              nextMode = "shortBreak";
            }
          } else {
            nextMode = "work";
          }

          const total = durationForMode(state.settings, nextMode);
          set({
            mode: nextMode,
            status: "idle",
            remainingSeconds: total,
            totalSeconds: total,
            sessionInCycle,
          });
        },

        addTask: (title) => {
          const trimmed = title.trim();
          if (!trimmed) return;
          const task: Task = {
            id: crypto.randomUUID(),
            title: trimmed,
            done: false,
            createdAt: Date.now(),
          };
          set((s) => ({
            tasks: [...s.tasks, task],
            activeTaskId: s.activeTaskId ?? task.id,
          }));
        },

        toggleTask: (id) => {
          set((s) => ({
            tasks: s.tasks.map((t) =>
              t.id === id ? { ...t, done: !t.done } : t,
            ),
          }));
        },

        removeTask: (id) => {
          set((s) => ({
            tasks: s.tasks.filter((t) => t.id !== id),
            activeTaskId: s.activeTaskId === id ? null : s.activeTaskId,
          }));
        },

        setActiveTask: (id) => set({ activeTaskId: id }),

        clearCompletedTasks: () => {
          set((s) => {
            const remaining = s.tasks.filter((t) => !t.done);
            return {
              tasks: remaining,
              activeTaskId:
                s.activeTaskId && remaining.some((t) => t.id === s.activeTaskId)
                  ? s.activeTaskId
                  : null,
            };
          });
        },
      };
    },
    {
      name: "pomodoro-focus",
      partialize: (state) => ({
        settings: state.settings,
        mode: state.mode,
        remainingSeconds: state.remainingSeconds,
        totalSeconds: state.totalSeconds,
        completedSessions: state.completedSessions,
        sessionInCycle: state.sessionInCycle,
        tasks: state.tasks,
        activeTaskId: state.activeTaskId,
      }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<PomodoroState>;
        return {
          ...current,
          ...p,
          status: "idle" as TimerStatus,
          phaseCompleteCount: 0,
          settings: { ...current.settings, ...p.settings },
        };
      },
    },
  ),
);

export function modeLabel(mode: TimerMode): string {
  switch (mode) {
    case "work":
      return "Focus";
    case "shortBreak":
      return "Short break";
    case "longBreak":
      return "Long break";
  }
}

export function isBreakMode(mode: TimerMode): boolean {
  return mode === "shortBreak" || mode === "longBreak";
}
