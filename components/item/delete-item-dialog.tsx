"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { TrashIcon } from "lucide-react";
import { useState } from "react";
import { useAction } from "next-safe-action/hooks";
import { deleteItem } from "@/server/actions/delete-item";
import ErrorMessage from "@/components/ui/error-message";
import SuccessMessage from "@/components/ui/success-message";
import { useRouter } from "next/navigation";

export default function DeleteItemDialog({ itemID }: { itemID: number }) {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const { execute, status } = useAction(deleteItem, {
    onSuccess: (data) => {
      if (data.data.success) {
        setSuccess(data.data.success);
        setError("");

        setTimeout(() => {
          router.refresh();
          setOpen(false);
        }, 500);
      }
      if (data.data.error) {
        setError(data.data.error);
        setSuccess("");
      }
    },

    onError: () => {
      setError("Something went wrong.");
    },
  });

  return (
    <AlertDialog
      open={open}
      onOpenChangeComplete={(e) => {
        if (!e) {
          setError("");
          setSuccess("");
        }
      }}
    >
      <AlertDialogTrigger
        onClick={() => setOpen(true)}
        render={
          <Button size="icon-sm" variant="outline">
            <TrashIcon className="text-destructive" />
          </Button>
        }
      >
        Show Dialog
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            Do you really want to delete the wishlisted item?
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={status === "executing"}
            onClick={() => setOpen(false)}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={status === "executing"}
            onClick={() => {
              execute({ itemID });
            }}
          >
            {status === "executing" ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
