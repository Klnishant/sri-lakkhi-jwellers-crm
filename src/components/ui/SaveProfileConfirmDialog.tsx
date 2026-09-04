"use client";

import { useEffect, useRef } from "react";

/**
 * SaveProfileConfirmDialog
 * ------------------------
 * Confirmation dialog for saving user-profile changes, styled to match
 * the Sri Lakkhi Jewellers brand world (heritage gold jewellery: warm
 * ivory surfaces, deep charcoal text, a single gold accent, serif
 * display type paired with a clean sans body face).
 *
 * NOTE ON COLORS/FONTS — these are inferred from the site's copy and
 * imagery (22k gold, heritage, bespoke luxury), not lifted from its
 * actual CSS. They're wired up as Tailwind arbitrary values below so
 * you can find-and-replace them in one pass once you share your real
 * tokens (or better: move them into tailwind.config.ts, see bottom
 * of file).
 *
 * Fonts: this assumes you're loading "Playfair Display" (display/serif)
 * and "Inter" (body/sans), e.g. via next/font. If your project uses
 * different faces, swap the font-[...] classes below.
 *
 * Usage:
 *   const [open, setOpen] = useState(false);
 *   const [isSaving, setIsSaving] = useState(false);
 *
 *   <SaveProfileConfirmDialog
 *     open={open}
 *     isSaving={isSaving}
 *     onCancel={() => setOpen(false)}
 *     onConfirm={async () => {
 *       setIsSaving(true);
 *       await saveProfile(formData);
 *       setIsSaving(false);
 *       setOpen(false);
 *     }}
 *   />
 */

export interface SaveProfileConfirmDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
  isSaving?: boolean;
  title?: string;
  description?: string;
}

export default function SaveProfileConfirmDialog({
  open,
  onCancel,
  onConfirm,
  isSaving = false,
  title = "Save changes to this profile?",
  description = "These updates will replace the current profile details. You can edit them again anytime.",
}: SaveProfileConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    confirmRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCancel();
        return;
      }
      if (e.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      aria-hidden={!open}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#211D19]/55 p-4"
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="save-profile-title"
        aria-describedby="save-profile-desc"
        className="w-full max-w-[420px] rounded-[4px] border border-[#E4D9C3] bg-[#F8F3E9] px-8 pb-6 pt-8 shadow-[0_20px_50px_rgba(33,29,25,0.35)]"
      >
        {/* Thin gold rule as a quiet brand mark instead of a logo image */}
        <div className="mb-5 h-[2px] w-10 bg-[#B8935A]" />

        <h2
          id="save-profile-title"
          className="mb-2.5 font-[\'Playfair_Display\',Georgia,serif] text-[22px] font-semibold leading-tight text-[#211D19]"
        >
          {title}
        </h2>

        <p
          id="save-profile-desc"
          className="mb-7 max-w-[36ch] text-[14.5px] leading-relaxed text-[#8A7F6D]"
        >
          {description}
        </p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="rounded-[3px] border border-[#E4D9C3] bg-transparent px-5 py-2.5 text-sm font-medium text-[#211D19] transition-colors hover:bg-[#EFE7D6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            ref={confirmRef}
            type="button"
            onClick={onConfirm}
            disabled={isSaving}
            className="rounded-[3px] border-none bg-[#B8935A] px-[22px] py-2.5 text-sm font-semibold tracking-wide text-[#F8F3E9] transition-colors hover:bg-[#8C6A3B] disabled:cursor-not-allowed disabled:bg-[#8C6A3B]"
          >
            {isSaving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * OPTIONAL — move the brand tokens into Tailwind config so you can use
 * bg-brand-ivory / text-brand-charcoal etc. instead of arbitrary hex
 * values, and so the palette lives in one place project-wide.
 *
 * // tailwind.config.ts
 * export default {
 *   theme: {
 *     extend: {
 *       colors: {
 *         brand: {
 *           ivory: "#F8F3E9",
 *           charcoal: "#211D19",
 *           gold: "#B8935A",
 *           "gold-deep": "#8C6A3B",
 *           maroon: "#5C1414",
 *           muted: "#8A7F6D",
 *           border: "#E4D9C3",
 *         },
 *       },
 *       fontFamily: {
 *         display: ["Playfair Display", "Georgia", "serif"],
 *       },
 *     },
 *   },
 * };
 */
