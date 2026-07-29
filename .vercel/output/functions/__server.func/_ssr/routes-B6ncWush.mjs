import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as Slot } from "../_libs/@radix-ui/react-primitive+[...].mjs";
import { a as RotateCcw, c as Pause, d as Check, i as SkipForward, l as Leaf, n as Volume2, o as Plus, r as Trash2, s as Play, t as VolumeX, u as Circle } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/@radix-ui/react-switch+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B6ncWush.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function formatTime(totalSeconds) {
	const m = Math.floor(Math.max(0, totalSeconds) / 60);
	const s = Math.floor(Math.max(0, totalSeconds) % 60);
	return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[background-color,color,opacity,transform,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] select-none", {
	variants: {
		variant: {
			default: "bg-primary text-primary-fg hover:opacity-90 shadow-soft",
			secondary: "bg-bg-subtle text-fg border border-border hover:bg-bg-muted hover:border-border-strong",
			ghost: "text-fg-muted hover:text-fg hover:bg-bg-subtle",
			outline: "border border-border bg-transparent text-fg hover:bg-bg-subtle hover:border-border-strong",
			danger: "bg-danger-soft text-danger hover:opacity-90"
		},
		size: {
			default: "h-11 px-5",
			sm: "h-9 px-3 text-xs",
			lg: "h-12 px-6 text-base",
			icon: "h-11 w-11",
			"icon-sm": "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
function ProgressRing({ progress, size = 280, strokeWidth = 6, isBreak = false, isRunning = false, children, className }) {
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const offset = circumference * (1 - Math.min(1, Math.max(0, progress)));
	const trackColor = isBreak ? "var(--color-break-soft)" : "var(--color-primary-soft)";
	const progressColor = isBreak ? "var(--color-break)" : "var(--color-primary)";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("relative inline-flex items-center justify-center", className),
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: size,
			height: size,
			viewBox: `0 0 ${size} ${size}`,
			className: "absolute inset-0 -rotate-90",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: trackColor,
				strokeWidth
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: progressColor,
				strokeWidth,
				strokeLinecap: "round",
				strokeDasharray: circumference,
				strokeDashoffset: offset,
				className: cn(isRunning && !isBreak && "drop-shadow-[0_0_8px_var(--color-primary-ring)]", isRunning && isBreak && "drop-shadow-[0_0_8px_var(--color-break-ring)]"),
				style: {
					transitionProperty: "stroke-dashoffset",
					transitionDuration: isRunning ? "1s" : "0.3s",
					transitionTimingFunction: "linear"
				}
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative z-10 flex flex-col items-center justify-center",
			children
		})]
	});
}
function durationForMode(settings, mode) {
	switch (mode) {
		case "work": return settings.workMinutes * 60;
		case "shortBreak": return settings.shortBreakMinutes * 60;
		case "longBreak": return settings.longBreakMinutes * 60;
	}
}
var DEFAULT_SETTINGS = {
	workMinutes: 25,
	shortBreakMinutes: 5,
	longBreakMinutes: 15,
	sessionsUntilLongBreak: 4,
	soundEnabled: true
};
var usePomodoroStore = create()(persist((set, get) => {
	const initialTotal = durationForMode(DEFAULT_SETTINGS, "work");
	return {
		settings: DEFAULT_SETTINGS,
		mode: "work",
		status: "idle",
		remainingSeconds: initialTotal,
		totalSeconds: initialTotal,
		completedSessions: 0,
		sessionInCycle: 0,
		tasks: [],
		activeTaskId: null,
		phaseCompleteCount: 0,
		setSettings: (partial) => {
			const { settings, mode, status } = get();
			const next = {
				...settings,
				...partial
			};
			next.workMinutes = Math.min(90, Math.max(1, Math.round(next.workMinutes)));
			next.shortBreakMinutes = Math.min(30, Math.max(1, Math.round(next.shortBreakMinutes)));
			next.longBreakMinutes = Math.min(60, Math.max(1, Math.round(next.longBreakMinutes)));
			next.sessionsUntilLongBreak = Math.min(12, Math.max(1, Math.round(next.sessionsUntilLongBreak)));
			if (status === "idle") {
				const total = durationForMode(next, mode);
				set({
					settings: next,
					totalSeconds: total,
					remainingSeconds: total
				});
			} else set({ settings: next });
		},
		start: () => set({ status: "running" }),
		pause: () => set({ status: "paused" }),
		reset: () => {
			const { settings, mode } = get();
			const total = durationForMode(settings, mode);
			set({
				status: "idle",
				remainingSeconds: total,
				totalSeconds: total
			});
		},
		setMode: (mode) => {
			const { settings } = get();
			const total = durationForMode(settings, mode);
			set({
				mode,
				status: "idle",
				remainingSeconds: total,
				totalSeconds: total
			});
		},
		tick: () => {
			const state = get();
			if (state.status !== "running") return;
			if (state.remainingSeconds <= 1) {
				let nextMode;
				let sessionInCycle = state.sessionInCycle;
				let completedSessions = state.completedSessions;
				if (state.mode === "work") {
					completedSessions += 1;
					sessionInCycle += 1;
					if (sessionInCycle >= state.settings.sessionsUntilLongBreak) {
						nextMode = "longBreak";
						sessionInCycle = 0;
					} else nextMode = "shortBreak";
				} else nextMode = "work";
				const total = durationForMode(state.settings, nextMode);
				set({
					mode: nextMode,
					status: "idle",
					remainingSeconds: total,
					totalSeconds: total,
					sessionInCycle,
					completedSessions,
					phaseCompleteCount: state.phaseCompleteCount + 1
				});
				return;
			}
			set({ remainingSeconds: state.remainingSeconds - 1 });
		},
		skip: () => {
			const state = get();
			let nextMode;
			let sessionInCycle = state.sessionInCycle;
			if (state.mode === "work") if (sessionInCycle + 1 >= state.settings.sessionsUntilLongBreak) nextMode = "longBreak";
			else nextMode = "shortBreak";
			else nextMode = "work";
			const total = durationForMode(state.settings, nextMode);
			set({
				mode: nextMode,
				status: "idle",
				remainingSeconds: total,
				totalSeconds: total,
				sessionInCycle
			});
		},
		addTask: (title) => {
			const trimmed = title.trim();
			if (!trimmed) return;
			const task = {
				id: crypto.randomUUID(),
				title: trimmed,
				done: false,
				createdAt: Date.now()
			};
			set((s) => ({
				tasks: [...s.tasks, task],
				activeTaskId: s.activeTaskId ?? task.id
			}));
		},
		toggleTask: (id) => {
			set((s) => ({ tasks: s.tasks.map((t) => t.id === id ? {
				...t,
				done: !t.done
			} : t) }));
		},
		removeTask: (id) => {
			set((s) => ({
				tasks: s.tasks.filter((t) => t.id !== id),
				activeTaskId: s.activeTaskId === id ? null : s.activeTaskId
			}));
		},
		setActiveTask: (id) => set({ activeTaskId: id }),
		clearCompletedTasks: () => {
			set((s) => {
				const remaining = s.tasks.filter((t) => !t.done);
				return {
					tasks: remaining,
					activeTaskId: s.activeTaskId && remaining.some((t) => t.id === s.activeTaskId) ? s.activeTaskId : null
				};
			});
		}
	};
}, {
	name: "pomodoro-focus",
	partialize: (state) => ({
		settings: state.settings,
		mode: state.mode,
		remainingSeconds: state.remainingSeconds,
		totalSeconds: state.totalSeconds,
		completedSessions: state.completedSessions,
		sessionInCycle: state.sessionInCycle,
		tasks: state.tasks,
		activeTaskId: state.activeTaskId
	}),
	merge: (persisted, current) => {
		const p = persisted ?? {};
		return {
			...current,
			...p,
			status: "idle",
			phaseCompleteCount: 0,
			settings: {
				...current.settings,
				...p.settings
			}
		};
	}
}));
function modeLabel(mode) {
	switch (mode) {
		case "work": return "Focus";
		case "shortBreak": return "Short break";
		case "longBreak": return "Long break";
	}
}
function isBreakMode(mode) {
	return mode === "shortBreak" || mode === "longBreak";
}
var MODES = [
	{
		id: "work",
		label: "Focus"
	},
	{
		id: "shortBreak",
		label: "Short"
	},
	{
		id: "longBreak",
		label: "Long"
	}
];
function TimerDisplay() {
	const mode = usePomodoroStore((s) => s.mode);
	const status = usePomodoroStore((s) => s.status);
	const remainingSeconds = usePomodoroStore((s) => s.remainingSeconds);
	const totalSeconds = usePomodoroStore((s) => s.totalSeconds);
	const completedSessions = usePomodoroStore((s) => s.completedSessions);
	const sessionInCycle = usePomodoroStore((s) => s.sessionInCycle);
	const sessionsUntilLongBreak = usePomodoroStore((s) => s.settings.sessionsUntilLongBreak);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col items-center gap-6 w-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex p-1 rounded-xl bg-bg-elevated border border-border",
				role: "tablist",
				"aria-label": "Timer mode",
				children: MODES.map((m) => {
					const active = mode === m.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						role: "tab",
						"aria-selected": active,
						onClick: () => setMode(m.id),
						className: cn("relative px-3.5 sm:px-4 h-9 rounded-lg text-sm font-medium transition-[background-color,color] duration-150", active ? isBreakMode(m.id) ? "bg-break-soft text-break" : "bg-primary-soft text-primary" : "text-fg-muted hover:text-fg"),
						children: m.label
					}, m.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProgressRing, {
				progress,
				isBreak,
				isRunning,
				size: 260,
				strokeWidth: 5,
				className: "sm:scale-100 scale-[0.92]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: cn("text-xs font-medium uppercase tracking-[0.14em] mb-1 transition-colors duration-200", isBreak ? "text-break" : "text-primary"),
						children: [modeLabel(mode), isRunning ? " · running" : status === "paused" ? " · paused" : ""]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono tabular text-[3.5rem] sm:text-6xl font-medium tracking-tight text-fg leading-none",
						"aria-live": "polite",
						"aria-atomic": "true",
						children: formatTime(remainingSeconds)
					}),
					activeTask && !activeTask.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-[11rem] text-center text-sm text-fg-muted truncate",
						children: activeTask.title
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-fg-subtle",
						children: isBreak ? "Rest and recharge" : "Stay with the work"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "icon",
						onClick: reset,
						"aria-label": "Reset timer",
						title: "Reset",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						onClick: () => isRunning ? pause() : start(),
						className: cn("min-w-[8.5rem] rounded-xl", isBreak && "bg-break text-bg hover:opacity-90"),
						"aria-label": isRunning ? "Pause timer" : "Start timer",
						children: isRunning ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
							className: "h-4 w-4",
							fill: "currentColor"
						}), "Pause"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							className: "h-4 w-4",
							fill: "currentColor"
						}), status === "paused" ? "Resume" : "Start"] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "icon",
						onClick: skip,
						"aria-label": "Skip to next phase",
						title: "Skip",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "h-4 w-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					role: "status",
					"aria-label": `${sessionInCycle} of ${sessionsUntilLongBreak} sessions until long break`,
					children: Array.from({ length: sessionsUntilLongBreak }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-2 w-2 rounded-full transition-colors duration-200", i < sessionInCycle ? "bg-primary" : i === sessionInCycle && mode === "work" && isRunning ? "bg-primary/50 ring-2 ring-primary/30" : "bg-bg-muted border border-border-strong") }, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono tabular text-fg font-medium",
							children: completedSessions
						}),
						" ",
						completedSessions === 1 ? "session" : "sessions",
						" completed today"
					]
				})]
			})
		]
	});
}
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-11 w-full rounded-md border border-border bg-bg-subtle px-3 py-2 text-sm text-fg placeholder:text-fg-subtle transition-[border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-border-strong disabled:cursor-not-allowed disabled:opacity-40", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
function TaskList() {
	const tasks = usePomodoroStore((s) => s.tasks);
	const activeTaskId = usePomodoroStore((s) => s.activeTaskId);
	const addTask = usePomodoroStore((s) => s.addTask);
	const toggleTask = usePomodoroStore((s) => s.toggleTask);
	const removeTask = usePomodoroStore((s) => s.removeTask);
	const setActiveTask = usePomodoroStore((s) => s.setActiveTask);
	const clearCompletedTasks = usePomodoroStore((s) => s.clearCompletedTasks);
	const [draft, setDraft] = (0, import_react.useState)("");
	const openCount = tasks.filter((t) => !t.done).length;
	const doneCount = tasks.filter((t) => t.done).length;
	function handleSubmit(e) {
		e.preventDefault();
		if (!draft.trim()) return;
		addTask(draft);
		setDraft("");
	}
	function handleKeyDown(e) {
		if (e.key === "Escape") setDraft("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "w-full rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6 shadow-soft",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-medium tracking-tight text-fg",
					children: "Session tasks"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg-muted mt-0.5",
					children: openCount === 0 ? "Add what you want to focus on" : `${openCount} open${doneCount > 0 ? ` · ${doneCount} done` : ""}`
				})] }), doneCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: clearCompletedTasks,
					className: "text-xs text-fg-subtle hover:text-fg-muted transition-colors duration-150",
					children: "Clear done"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "flex gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: draft,
					onChange: (e) => setDraft(e.target.value),
					onKeyDown: handleKeyDown,
					placeholder: "Add a task…",
					"aria-label": "New task",
					maxLength: 120
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					size: "icon",
					variant: "secondary",
					"aria-label": "Add task",
					disabled: !draft.trim(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
				})]
			}),
			tasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-dashed border-border bg-bg-subtle/50 px-4 py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
						className: "h-5 w-5 text-fg-subtle mx-auto mb-2",
						strokeWidth: 1.5
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg-muted",
						children: "No tasks yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-fg-subtle mt-1",
						children: "Keep it short — one focus at a time"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-1.5 max-h-[18rem] overflow-y-auto pr-0.5",
				children: tasks.map((task) => {
					const isActive = task.id === activeTaskId && !task.done;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("group flex items-center gap-2 rounded-xl border px-2.5 py-2 transition-[background-color,border-color] duration-150", isActive ? "border-primary/40 bg-primary-soft" : "border-transparent bg-bg-subtle/60 hover:bg-bg-subtle", task.done && "opacity-55"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => toggleTask(task.id),
								className: cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-150", task.done ? "text-primary" : "text-fg-subtle hover:text-primary"),
								"aria-label": task.done ? "Mark incomplete" : "Mark complete",
								children: task.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "h-4 w-4",
									strokeWidth: 2.5
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
									className: "h-4 w-4",
									strokeWidth: 1.75
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => !task.done && setActiveTask(isActive ? null : task.id),
								className: cn("flex-1 min-w-0 text-left text-sm py-1.5 transition-colors duration-150", task.done ? "text-fg-subtle line-through" : isActive ? "text-fg font-medium" : "text-fg"),
								disabled: task.done,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate",
									children: task.title
								}), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[0.65rem] uppercase tracking-wider text-primary mt-0.5 font-medium",
									children: "Focusing"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => removeTask(task.id),
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-fg-subtle opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-danger hover:bg-danger-soft transition-[opacity,color,background-color] duration-150",
								"aria-label": `Remove ${task.title}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
							})
						]
					}) }, task.id);
				})
			})
		]
	});
}
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-40 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=unchecked]:bg-bg-muted", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-5 w-5 rounded-full bg-fg shadow-soft ring-0 transition-transform duration-150 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0.5 data-[state=checked]:bg-primary-fg") })
}));
Switch.displayName = Switch$1.displayName;
function DurationField({ label, value, min, max, unit = "min", onChange, disabled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1.5 min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium text-fg-muted uppercase tracking-wider",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 rounded-xl border border-border bg-bg-subtle px-3 h-11 focus-within:ring-2 focus-within:ring-ring focus-within:border-border-strong transition-[box-shadow,border-color] duration-150",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "number",
				min,
				max,
				value,
				disabled,
				onChange: (e) => {
					const n = Number(e.target.value);
					if (Number.isFinite(n)) onChange(n);
				},
				className: "w-full min-w-0 bg-transparent text-sm font-mono tabular text-fg outline-none disabled:opacity-40",
				"aria-label": label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-fg-subtle shrink-0",
				children: unit
			})]
		})]
	});
}
function SettingsPanel() {
	const settings = usePomodoroStore((s) => s.settings);
	const status = usePomodoroStore((s) => s.status);
	const setSettings = usePomodoroStore((s) => s.setSettings);
	const locked = status === "running";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "w-full rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6 shadow-soft",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-medium tracking-tight text-fg",
					children: "Settings"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg-muted mt-0.5",
					children: locked ? "Pause the timer to change durations" : "Tune lengths for your rhythm"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("grid grid-cols-2 sm:grid-cols-4 gap-3", locked && "opacity-60"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationField, {
						label: "Focus",
						value: settings.workMinutes,
						min: 1,
						max: 90,
						disabled: locked,
						onChange: (workMinutes) => setSettings({ workMinutes })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationField, {
						label: "Short break",
						value: settings.shortBreakMinutes,
						min: 1,
						max: 30,
						disabled: locked,
						onChange: (shortBreakMinutes) => setSettings({ shortBreakMinutes })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationField, {
						label: "Long break",
						value: settings.longBreakMinutes,
						min: 1,
						max: 60,
						disabled: locked,
						onChange: (longBreakMinutes) => setSettings({ longBreakMinutes })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationField, {
						label: "Long every",
						value: settings.sessionsUntilLongBreak,
						min: 1,
						max: 12,
						unit: "sess",
						disabled: locked,
						onChange: (sessionsUntilLongBreak) => setSettings({ sessionsUntilLongBreak })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 pt-4 border-t border-border flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", settings.soundEnabled ? "bg-primary-soft text-primary" : "bg-bg-subtle text-fg-subtle"),
						children: settings.soundEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-fg",
							children: "Sound on complete"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg-muted",
							children: "Soft chime when a phase ends"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: settings.soundEnabled,
					onCheckedChange: (soundEnabled) => setSettings({ soundEnabled }),
					"aria-label": "Toggle completion sound"
				})]
			})
		]
	});
}
/** Soft completion chime via Web Audio API — no external assets. */
function playCompleteChime() {
	try {
		const Ctx = window.AudioContext || window.webkitAudioContext;
		if (!Ctx) return;
		const ctx = new Ctx();
		const now = ctx.currentTime;
		for (const note of [
			{
				freq: 523.25,
				start: 0,
				dur: .35
			},
			{
				freq: 659.25,
				start: .18,
				dur: .4
			},
			{
				freq: 783.99,
				start: .36,
				dur: .55
			}
		]) {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.value = note.freq;
			gain.gain.setValueAtTime(0, now + note.start);
			gain.gain.linearRampToValueAtTime(.12, now + note.start + .04);
			gain.gain.exponentialRampToValueAtTime(.001, now + note.start + note.dur);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now + note.start);
			osc.stop(now + note.start + note.dur + .05);
		}
		window.setTimeout(() => {
			ctx.close();
		}, 1200);
	} catch {}
}
function PomodoroApp() {
	const status = usePomodoroStore((s) => s.status);
	const mode = usePomodoroStore((s) => s.mode);
	const remainingSeconds = usePomodoroStore((s) => s.remainingSeconds);
	const soundEnabled = usePomodoroStore((s) => s.settings.soundEnabled);
	const phaseCompleteCount = usePomodoroStore((s) => s.phaseCompleteCount);
	const tick = usePomodoroStore((s) => s.tick);
	const prevPhaseComplete = (0, import_react.useRef)(phaseCompleteCount);
	const hydrated = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		hydrated.current = true;
	}, []);
	(0, import_react.useEffect)(() => {
		if (status !== "running") return;
		const id = window.setInterval(() => tick(), 1e3);
		return () => window.clearInterval(id);
	}, [status, tick]);
	(0, import_react.useEffect)(() => {
		const label = mode === "work" ? "Focus" : mode === "shortBreak" ? "Break" : "Long break";
		const mm = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
		const ss = String(remainingSeconds % 60).padStart(2, "0");
		document.title = status === "running" || status === "paused" ? `${mm}:${ss} · ${label}` : "Focus · Pomodoro";
	}, [
		remainingSeconds,
		mode,
		status
	]);
	(0, import_react.useEffect)(() => {
		if (!hydrated.current) {
			prevPhaseComplete.current = phaseCompleteCount;
			return;
		}
		if (phaseCompleteCount > prevPhaseComplete.current && soundEnabled) playCompleteChime();
		prevPhaseComplete.current = phaseCompleteCount;
	}, [phaseCompleteCount, soundEnabled]);
	const isBreak = isBreakMode(mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none fixed inset-0 overflow-hidden",
			"aria-hidden": true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("absolute -top-32 left-1/2 -translate-x-1/2 h-[28rem] w-[36rem] rounded-full blur-3xl opacity-[0.12] transition-colors duration-700", isBreak ? "bg-break" : "bg-primary") })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between mb-10 sm:mb-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-300", isBreak ? "bg-break-soft text-break" : "bg-primary-soft text-primary"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
								className: "h-4 w-4",
								strokeWidth: 2
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-lg font-medium tracking-tight text-fg leading-none",
							children: "Focus"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg-subtle mt-0.5",
							children: "Pomodoro timer"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden sm:block text-xs text-fg-subtle max-w-[12rem] text-right leading-relaxed",
						children: "One thing at a time. Protect the quiet."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_22rem] gap-8 lg:gap-10 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center lg:justify-end lg:pr-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimerDisplay, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4 w-full max-w-md mx-auto lg:max-w-none lg:mx-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskList, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPanel, {})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "mt-12 sm:mt-16 text-center text-xs text-fg-subtle",
					children: "Work · break · repeat. Sessions stay in this browser."
				})
			]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PomodoroApp, {});
}
//#endregion
export { Home as component };
