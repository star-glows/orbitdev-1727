"use client";

import { cn } from "@/lib/utils";
import { THEMES, type Theme } from "@/lib/theme";
import { useTheme } from "@/components/theme/theme-provider";
import { MoonIcon, MonitorIcon, SunIcon } from "@/components/ui/icons";
import { Tooltip } from "@/components/ui/tooltip";

const options: Record<Theme, { label: string; Icon: typeof SunIcon }> = {
  light: { label: "Light theme", Icon: SunIcon },
  system: { label: "System theme", Icon: MonitorIcon },
  dark: { label: "Dark theme", Icon: MoonIcon },
};

/**
 * Segmented dark / light / system switcher. The selected state is exposed with
 * `aria-pressed`; the visual tooltip is a duplicate affordance for pointer
 * users, never the only label.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-control border border-line bg-canvas-2 p-0.5",
        className,
      )}
    >
      {THEMES.map((value) => {
        const { label, Icon } = options[value];
        const isSelected = theme === value;

        return (
          <Tooltip key={value} content={label} side="bottom">
            <button
              type="button"
              aria-label={label}
              aria-pressed={isSelected}
              onClick={() => setTheme(value)}
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-[calc(var(--radius-control)-2px)]",
                "transition-colors duration-150 ease-soft",
                isSelected
                  ? "bg-elevated text-ink shadow-card"
                  : "text-ink-subtle hover:text-ink",
              )}
            >
              <Icon className="size-4" />
            </button>
          </Tooltip>
        );
      })}
    </div>
  );
}
