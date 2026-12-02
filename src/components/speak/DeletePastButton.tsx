"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Icon } from "@/components/Icon";

interface DeletePastButtonProps {
  // What is deleted, e.g. "conversation", for the button and the question.
  what: string;
  when: string;
  isDisabled: boolean;
  onDelete: () => Promise<boolean>;
}

// Deletes one past conversation or session, after asking.
export function DeletePastButton({ what, when, isDisabled, onDelete }: DeletePastButtonProps) {
  const [isAsking, setIsAsking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const confirm = async () => {
    setIsDeleting(true);
    setHasFailed(false);
    const isDeleted = await onDelete();
    setIsDeleting(false);
    if (isDeleted) setIsAsking(false);
    else setHasFailed(true);
  };

  const close = () => {
    if (isDeleting) return;
    setIsAsking(false);
    setHasFailed(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsAsking(true)}
        disabled={isDisabled}
        aria-label={`Delete the ${what} from ${when}`}
        className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-cream hover:text-red-600"
      >
        <Icon name="trash" className="size-5" />
      </button>
      {isAsking && (
        <ConfirmDialog
          title={`Delete this ${what}?`}
          message={`The ${what} from ${when} and its feedback are deleted for good. This can't be undone.${hasFailed ? " Couldn't delete it. Please try again." : ""}`}
          confirmLabel="Delete"
          tone="danger"
          isPending={isDeleting}
          onConfirm={() => void confirm()}
          onCancel={close}
        />
      )}
    </>
  );
}
