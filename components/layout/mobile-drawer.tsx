"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Button, buttonStyles } from "@/components/ui/button";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

export interface MobileDrawerProps {
  /** Visible title inside the panel, e.g. "Menu" or "Dashboard". */
  title: string;
  /** Accessible name for the trigger and the panel. */
  label: string;
  side?: "left" | "right";
  children: ReactNode;
  /** Pinned to the bottom of the panel (e.g. secondary links). */
  footer?: ReactNode;
  className?: string;
}

/**
 * Slide-over navigation panel built on the native `<dialog>` element, which
 * provides the focus trap, Escape-to-close and focus restoration to the
 * trigger. Only the open/closed state lives in React.
 */
export function MobileDrawer({
  title,
  label,
  side = "right",
  children,
  footer,
  className,
}: MobileDrawerProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;

    if (open && !element.open) {
      if (typeof element.showModal === "function") {
        element.showModal();
      } else {
        element.setAttribute("open", "");
      }
    } else if (!open && element.open) {
      element.close();
    }
  }, [open]);

  // Keep the page behind the drawer still while it is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={cn(buttonStyles({ variant: "ghost", size: "icon" }), className)}
      >
        <MenuIcon className="size-5" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={label}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // The backdrop click targets the dialog element itself.
          if (event.target === dialogRef.current) setOpen(false);
        }}
        className={cn(
          "drawer-panel fixed inset-y-0 m-0 h-dvh max-h-none w-[min(20rem,88vw)] max-w-none",
          "overscroll-contain rounded-none bg-surface p-0 text-ink shadow-elevated",
          side === "right"
            ? "right-0 left-auto border-l border-line"
            : "left-0 border-r border-line [--drawer-shift:-1.5rem]",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line px-4">
            <p className="text-sm font-semibold tracking-tight text-ink">{title}</p>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="size-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4">{children}</div>

          {footer ? (
            <div className="shrink-0 border-t border-line px-4 py-4">{footer}</div>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
