"use client";

import { Button, Dialog, Portal, Text } from "@chakra-ui/react";
import { useRef } from "react";

import { COPY } from "@/data/copy";

type DeleteTrailButtonProps = {
  trailTitle: string;
  disabled: boolean;
  onConfirm: () => void;
};

/**
 * Delete, behind a confirmation. An alert dialog: focus moves into it and
 * stays there until it closes, Escape cancels, and it opens on "Keep it" so
 * pressing Enter right away never deletes anything.
 */
export const DeleteTrailButton = ({
  trailTitle,
  disabled,
  onConfirm,
}: DeleteTrailButtonProps) => {
  const keepButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <Dialog.Root
      role="alertdialog"
      placement="center"
      initialFocusEl={() => keepButtonRef.current}
    >
      <Dialog.Trigger asChild>
        <Button variant="outline" colorPalette="red" disabled={disabled}>
          {COPY.form.delete}
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner padding="4">
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontFamily="journal" fontSize="2xl" fontWeight="medium">
                {COPY.form.deleteConfirm.title(trailTitle)}
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Text color="fg.muted">{COPY.form.deleteConfirm.body}</Text>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button ref={keepButtonRef} variant="ghost">
                  {COPY.form.deleteConfirm.cancel}
                </Button>
              </Dialog.ActionTrigger>
              {/* Closes the dialog too, so if deleting fails the form and its
                  error toast aren't left behind an open dialog. */}
              <Dialog.ActionTrigger asChild>
                <Button colorPalette="red" onClick={onConfirm}>
                  {COPY.form.deleteConfirm.confirm}
                </Button>
              </Dialog.ActionTrigger>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
