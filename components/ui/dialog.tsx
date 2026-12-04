"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { CloseIcon } from "@/components/ui/icons";

interface DialogContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
  descriptionId: string;
}

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext(component: string): DialogContextValue {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error(`<${component}> must be rendered inside <Dialog>`);
  }
  return context;
}

export interface DialogProps {
  /** Controlled open state. Omit for uncontrolled usage. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

/**
 * Built on the native `<dialog>` element, so the browser provides the focus
 * trap, Escape-to-close, inert background and the `::backdrop` layer. No
 * third-party primitive, no custom focus management to get wrong.
 */
export function Dialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;
  const titleId = useId();
  const descriptionId = useId();

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );

  return (
    <DialogContext.Provider value={{ open, setOpen, titleId, descriptionId }}>
      {children}
    </DialogContext.Provider>
  );
}

export function DialogTrigger({
  children,
  variant = "primary",
  size = "md",
  className,
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const { setOpen } = useDialogContext("DialogTrigger");

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      aria-haspopup="dialog"
      onClick={() => setOpen(true)}
    >
      {children}
    </Button>
  );
}

export interface DialogContentProps {
  title: string;
  description?: string;
  children?: ReactNode;
  /** Rendered in a bordered footer, typically action buttons. */
  footer?: ReactNode;
  className?: string;
}

export function DialogContent({
  title,
  description,
  children,
  footer,
  className,
}: DialogContentProps) {
  const { open, setOpen, titleId, descriptionId } = useDialogContext("DialogContent");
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

  // Stop the page behind the modal from scrolling while it is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={() => setOpen(false)}
      onClick={(event) => {
        // Clicking the backdrop lands on the dialog element itself.
        if (event.target === dialogRef.current) setOpen(false);
      }}
      className={cn(
        "m-auto w-[min(32rem,calc(100vw-2rem))] max-h-[85dvh] overflow-y-auto",
        "rounded-panel border border-line bg-surface p-0 text-ink shadow-elevated",
        className,
      )}
    >
      <div className="flex flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-1">
            <h2 id={titleId} className="text-base font-semibold tracking-tight text-ink">
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="text-sm leading-relaxed text-ink-muted">
                {description}
              </p>
            ) : null}
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close dialog"
            className="-mt-1 -mr-1"
            onClick={() => setOpen(false)}
          >
            <CloseIcon className="size-4" />
          </Button>
        </header>

        {children ? (
          <div className="px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6">
            {children}
          </div>
        ) : null}

        {footer ? (
          <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-4 sm:px-6">
            {footer}
          </footer>
        ) : null}
      </div>
    </dialog>
  );
}

/** Footer/general-purpose close button bound to the surrounding dialog. */
export function DialogClose({
  children = "Cancel",
  variant = "ghost",
  size = "md",
}: {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  const { setOpen } = useDialogContext("DialogClose");

  return (
    <Button variant={variant} size={size} onClick={() => setOpen(false)}>
      {children}
    </Button>
  );
}
