import { Volume2, VolumeX } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { usePomodoroStore } from "@/lib/pomodoro-store";
import { cn } from "@/lib/utils";

interface DurationFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (value: number) => void;
  disabled?: boolean;
}

function DurationField({
  label,
  value,
  min,
  max,
  unit = "min",
  onChange,
  disabled,
}: DurationFieldProps) {
  return (
    <label className="flex flex-col gap-1.5 min-w-0">
      <span className="text-xs font-medium text-fg-muted uppercase tracking-wider">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-bg-subtle px-3 h-11 focus-within:ring-2 focus-within:ring-ring focus-within:border-border-strong transition-[box-shadow,border-color] duration-150">
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          disabled={disabled}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw === "") return;
            const n = Number(raw);
            if (Number.isFinite(n)) onChange(n);
          }}
          onBlur={(e) => {
            const n = Number(e.target.value);
            if (!Number.isFinite(n) || n < min) onChange(min);
            else if (n > max) onChange(max);
          }}
          className="w-full min-w-0 bg-transparent text-sm font-mono tabular text-fg outline-none disabled:opacity-40"
          aria-label={`${label} duration`}
        />
        <span className="text-xs text-fg-subtle shrink-0">{unit}</span>
      </div>
    </label>
  );
}

export function SettingsPanel() {
  const settings = usePomodoroStore((s) => s.settings);
  const status = usePomodoroStore((s) => s.status);
  const setSettings = usePomodoroStore((s) => s.setSettings);
  const locked = status === "running";

  return (
    <section className="w-full rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6 shadow-soft">
      <div className="mb-4">
        <h2 className="font-display text-lg font-medium tracking-tight text-fg">
          Settings
        </h2>
        <p className="text-sm text-fg-muted mt-0.5">
          {locked
            ? "Pause the timer to change durations"
            : "Tune lengths for your rhythm"}
        </p>
      </div>

      <div
        className={cn(
          "grid grid-cols-2 gap-3",
          locked && "opacity-60",
        )}
      >
        <DurationField
          label="Focus"
          value={settings.workMinutes}
          min={1}
          max={90}
          disabled={locked}
          onChange={(workMinutes) => setSettings({ workMinutes })}
        />
        <DurationField
          label="Short break"
          value={settings.shortBreakMinutes}
          min={1}
          max={30}
          disabled={locked}
          onChange={(shortBreakMinutes) => setSettings({ shortBreakMinutes })}
        />
        <DurationField
          label="Long break"
          value={settings.longBreakMinutes}
          min={1}
          max={60}
          disabled={locked}
          onChange={(longBreakMinutes) => setSettings({ longBreakMinutes })}
        />
        <DurationField
          label="Long every"
          value={settings.sessionsUntilLongBreak}
          min={1}
          max={12}
          unit="sess"
          disabled={locked}
          onChange={(sessionsUntilLongBreak) =>
            setSettings({ sessionsUntilLongBreak })
          }
        />
      </div>

      <div className="mt-5 pt-4 border-t border-border flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
              settings.soundEnabled
                ? "bg-primary-soft text-primary"
                : "bg-bg-subtle text-fg-subtle",
            )}
          >
            {settings.soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-fg">Sound on complete</p>
            <p className="text-xs text-fg-muted">
              Soft chime when a phase ends
            </p>
          </div>
        </div>
        <Switch
          checked={settings.soundEnabled}
          onCheckedChange={(soundEnabled) => setSettings({ soundEnabled })}
          aria-label="Toggle completion sound"
        />
      </div>
    </section>
  );
}
