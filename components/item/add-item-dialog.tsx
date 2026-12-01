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
import { Button } from "@/components/ui/button";
import { DollarSignIcon, PlusIcon } from "lucide-react";
import { Dropzone } from "@/components/ui/dropzone";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ItemSchema } from "@/types/item-schema";
import { z } from "zod";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Switch } from "@/components/ui/switch";
import { useAction } from "next-safe-action/hooks";
import { addItem } from "@/server/actions/add-item";
import SuccessMessage from "@/components/ui/success-message";
import ErrorMessage from "@/components/ui/error-message";

export default function AddItemDialog({ userID }: { userID: string }) {
  const [file, setFile] = useState<string | undefined>("");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const form = useForm({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      name: "",
      favorite: false,
      imageID: "",
      imageURL: "",
      price: 0,
      sourceLink: "",
      userID,
    },
  });

  const { execute, status } = useAction(addItem, {
    onSuccess: (data) => {
      if (data.data.success) {
        setSuccess(data.data.success);
        setError("");
      }
      if (data.data.error) {
        setError(data.data.error);
        setSuccess("");
      }
    },
    onError: (err) => {
      console.log(err);
      setError("Something went wrong");
      setSuccess("");
    },
  });

  function onSubmit(values: z.infer<typeof ItemSchema>) {
    console.log(values);
  }

  return (
    <Dialog
      onOpenChangeComplete={(e) => {
        if (!e) {
          form.reset();
          form.setValue("userID", userID);
        }
      }}
    >
      <DialogTrigger
        render={
          <Button className="group h-10 w-10 justify-start gap-2 overflow-hidden rounded-full duration-300 hover:w-30">
            <PlusIcon className="scale-125" strokeWidth={2.5} />
            <span className="text-sm font-semibold opacity-0 duration-300 group-hover:opacity-100">
              Add Items
            </span>
          </Button>
        }
        className="absolute right-0 bottom-12"
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-semibold">Add a new item.</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="imageURL"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Item image</FieldLabel>
                  <Dropzone
                    value={field.value}
                    onChange={(e) => field.onChange(e)}
                    maxFileSize={1}
                    onError={setError}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="item-name">Item name</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="John Doe"
                    autoComplete="name"
                    id="item-name"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <div className="flex gap-12">
              <Controller
                name="price"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="item-price">Price</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        value={field.value as string}
                        aria-invalid={fieldState.invalid}
                        placeholder="John Doe"
                        autoComplete="name"
                        id="price"
                        type="number"
                        min={0}
                        className="[&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <InputGroupAddon>
                        <DollarSignIcon />
                      </InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="favorite"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="favorite">Favorite</FieldLabel>
                    <Switch
                      onCheckedChange={field.onChange}
                      checked={field.value}
                      id="favorite"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
            <Controller
              name="sourceLink"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="item-price">Source Link</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="https://amazon.com/item-xyz (optional)"
                    autoComplete="name"
                    id="source-link"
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
        <DialogFooter className="flex-row">
          <DialogClose
            render={
              <Button
                variant="outline"
                disabled={status === "executing"}
                className="flex-1 sm:flex-none"
              >
                Cancel
              </Button>
            }
          />
          <Button
            type="submit"
            onClick={form.handleSubmit(onSubmit)}
            disabled={status === "executing"}
            className="flex-1 sm:flex-none"
          >
            {status === "executing" ? "Adding item..." : "Submit"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
