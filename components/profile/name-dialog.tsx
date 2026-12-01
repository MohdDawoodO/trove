"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { EditIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { ChangeNameSchema } from "@/types/change-name-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PropsWithChildren, useState } from "react";
import { useAction } from "next-safe-action/hooks";
import { changeName } from "@/server/actions/change-name";
import SuccessMessage from "@/components/ui/success-message";
import ErrorMessage from "@/components/ui/error-message";
import { useRouter } from "next/navigation";

export function ChangeNameDialog({
  children,
  name,
}: PropsWithChildren & { name: string }) {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(ChangeNameSchema),
    defaultValues: {
      name: name,
    },
    mode: "onChange",
  });

  const { execute, status } = useAction(changeName, {
    onSuccess: (data) => {
      if (data.data?.error) {
        setError(data.data.error);
        setSuccess("");
      }
      if (data.data?.success) {
        setSuccess(data.data.success);
        setError("");

        router.refresh();
      }
    },

    onError: (error) => {
      console.log(error);
      setError("Something went wrong");
      setSuccess("");
    },
  });

  function onSubmit(values: z.infer<typeof ChangeNameSchema>) {
    execute(values);
  }

  return (
    <Dialog
      onOpenChangeComplete={(e) => {
        if (!e) {
          setError("");
          setSuccess("");
        }
      }}
    >
      {children}
      <DialogContent className="gap-6">
        <DialogHeader className="gap-4">
          <DialogTitle className="text-base font-semibold">
            Change your name.
          </DialogTitle>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                disabled={status === "executing"}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      aria-invalid={fieldState.invalid}
                      placeholder="John Doe"
                      autoComplete="name"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
          {success && <SuccessMessage>{success}</SuccessMessage>}
          {error && <ErrorMessage>{error}</ErrorMessage>}
        </DialogHeader>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="outline" disabled={status === "executing"}>
                Cancel
              </Button>
            }
          />
          <Button
            type="submit"
            onClick={form.handleSubmit(onSubmit)}
            disabled={status === "executing"}
          >
            {status === "executing" ? "Changing..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ChangeNameDialogTrigger() {
  return (
    <DialogTrigger
      render={
        <Button
          className="group w-full cursor-pointer justify-start p-1.25 duration-200"
          variant="ghost"
        >
          <EditIcon className="group-hover:scale-90" /> Change Name
        </Button>
      }
    />
  );
}
