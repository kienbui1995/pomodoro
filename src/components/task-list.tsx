import { useState, type FormEvent, type KeyboardEvent } from "react";
import { Check, Circle, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePomodoroStore } from "@/lib/pomodoro-store";
import { cn } from "@/lib/utils";

export function TaskList() {
  const tasks = usePomodoroStore((s) => s.tasks);
  const activeTaskId = usePomodoroStore((s) => s.activeTaskId);
  const addTask = usePomodoroStore((s) => s.addTask);
  const toggleTask = usePomodoroStore((s) => s.toggleTask);
  const removeTask = usePomodoroStore((s) => s.removeTask);
  const setActiveTask = usePomodoroStore((s) => s.setActiveTask);
  const clearCompletedTasks = usePomodoroStore((s) => s.clearCompletedTasks);

  const [draft, setDraft] = useState("");

  const openCount = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.filter((t) => t.done).length;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    addTask(draft);
    setDraft("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") setDraft("");
  }

  return (
    <section className="w-full rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6 shadow-soft">
      <div className="flex items-baseline justify-between gap-3 mb-4">
        <div>
          <h2 className="font-display text-lg font-medium tracking-tight text-fg">
            Session tasks
          </h2>
          <p className="text-sm text-fg-muted mt-0.5">
            {openCount === 0
              ? "Add what you want to focus on"
              : `${openCount} open${doneCount > 0 ? ` · ${doneCount} done` : ""}`}
          </p>
        </div>
        {doneCount > 0 && (
          <button
            type="button"
            onClick={clearCompletedTasks}
            className="text-xs text-fg-subtle hover:text-fg-muted transition-colors duration-150"
          >
            Clear done
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a task…"
          aria-label="New task"
          maxLength={120}
        />
        <Button
          type="submit"
          size="icon"
          variant="secondary"
          aria-label="Add task"
          disabled={!draft.trim()}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </form>

      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-bg-subtle/50 px-4 py-8 text-center">
          <Circle className="h-5 w-5 text-fg-subtle mx-auto mb-2" strokeWidth={1.5} />
          <p className="text-sm text-fg-muted">No tasks yet</p>
          <p className="text-xs text-fg-subtle mt-1">
            Keep it short — one focus at a time
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-1.5 max-h-[18rem] overflow-y-auto pr-0.5">
          {tasks.map((task) => {
            const isActive = task.id === activeTaskId && !task.done;
            return (
              <li key={task.id}>
                <div
                  className={cn(
                    "group flex items-center gap-2 rounded-xl border px-2.5 py-2 transition-[background-color,border-color] duration-150",
                    isActive
                      ? "border-primary/40 bg-primary-soft"
                      : "border-transparent bg-bg-subtle/60 hover:bg-bg-subtle",
                    task.done && "opacity-55",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-150",
                      task.done
                        ? "text-primary"
                        : "text-fg-subtle hover:text-primary",
                    )}
                    aria-label={
                      task.done ? "Mark incomplete" : "Mark complete"
                    }
                  >
                    {task.done ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      <Circle className="h-4 w-4" strokeWidth={1.75} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      !task.done &&
                      setActiveTask(isActive ? null : task.id)
                    }
                    className={cn(
                      "flex-1 min-w-0 text-left text-sm py-1.5 transition-colors duration-150",
                      task.done
                        ? "text-fg-subtle line-through"
                        : isActive
                          ? "text-fg font-medium"
                          : "text-fg",
                    )}
                    disabled={task.done}
                  >
                    <span className="block truncate">{task.title}</span>
                    {isActive && (
                      <span className="block text-[0.65rem] uppercase tracking-wider text-primary mt-0.5 font-medium">
                        Focusing
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => removeTask(task.id)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-fg-subtle opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-danger hover:bg-danger-soft transition-[opacity,color,background-color] duration-150"
                    aria-label={`Remove ${task.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
