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
import { ReactElement, useState } from "react";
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
import { upload } from "@imagekit/next";
import { imageKitSignature } from "@/lib/image-kit-signature";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";
import { currencies } from "@/lib/common-variables";

export default function AddItemDialog({
  render,
  currency,
}: {
  render?: ReactElement;
  currency: string;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();

  const selectedCurrency = currencies.find((a) => a.value === currency);

  const form = useForm({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      name: "",
      favorite: false,
      imageID: "",
      imageURL: "",
      price: 0,
      sourceLink: undefined,
    },
  });

  const { execute } = useAction(addItem, {
    onSuccess: (data) => {
      setLoading(false);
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
    onError: (err) => {
      setLoading(false);
      console.log(err);
      setError("Something went wrong");
      setSuccess("");
    },
    onExecute: () => {
      setLoading(true);
      setError("");
      setSuccess("");
    },
  });

  async function onSubmit(values: z.infer<typeof ItemSchema>) {
    setLoading(true);

    const { imageURL, sourceLink, favorite, price, name } = values;

    const { signature, token, expire, publicKey } = await imageKitSignature();

    const result = await upload({
      expire,
      token,
      publicKey,
      signature,
      file: imageURL,
      fileName: name,
      onProgress: (e) => {
        setProgress((e.loaded * 100) / e.total);
      },
    });

    execute({
      name,
      price,
      favorite,
      sourceLink,
      imageID: result.fileId!,
      imageURL: result.url!,
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(e) => {
        if (!e) {
          form.reset();
          setProgress(0);
          setError("");
          setSuccess("");
        }
      }}
    >
      <DialogTrigger
        className={
          !render
            ? "pointer-events-auto fixed right-4 bottom-12 2xl:right-0"
            : ""
        }
        render={
          render ? (
            render
          ) : (
            <Button className="group h-10 w-10 justify-start gap-2 overflow-hidden rounded-full duration-300 hover:w-30">
              <PlusIcon className="scale-125" strokeWidth={2.5} />
              <span className="text-sm font-semibold opacity-0 duration-300 group-hover:opacity-100">
                Add Items
              </span>
            </Button>
          )
        }
      />
      <DialogContent className="max-h-[90vh] scrollbar-none overflow-y-scroll">
        <DialogHeader>
          <DialogTitle className="font-semibold">Add a new item.</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="max-h-[60vh] scrollbar-none overflow-y-scroll"
        >
          <FieldGroup>
            <Controller
              name="imageURL"
              control={form.control}
              disabled={loading}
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
              disabled={loading}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="item-name">Item name</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your item's name"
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
                disabled={loading}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="item-price">Price</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        value={field.value as string}
                        aria-invalid={fieldState.invalid}
                        placeholder="0"
                        autoComplete="name"
                        id="price"
                        type="number"
                        min={0}
                        className="[&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <InputGroupAddon>
                        {selectedCurrency ? (
                          <selectedCurrency.icon />
                        ) : (
                          <DollarSignIcon />
                        )}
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
                disabled={loading}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="favorite">Favorite</FieldLabel>
                    <Switch
                      onCheckedChange={field.onChange}
                      checked={field.value}
                      id="favorite"
                      className="cursor-pointer"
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
              disabled={loading}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="item-price">Source Link</FieldLabel>
                  <Input
                    {...field}
                    value={field.value || ""}
                    onChange={(e) => {
                      if (!e.target.value) {
                        form.setValue("sourceLink", undefined);
                        return;
                      }
                      form.setValue("sourceLink", e.target.value);
                    }}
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
        {progress > 0 && <Progress value={progress} />}

        {success && <SuccessMessage>{success}</SuccessMessage>}
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <DialogFooter className="flex-row">
          <DialogClose
            render={
              <Button
                variant="outline"
                disabled={loading}
                className="flex-1 sm:flex-none"
              >
                Cancel
              </Button>
            }
          />
          <Button
            type="submit"
            onClick={form.handleSubmit(onSubmit)}
            disabled={loading}
            className="flex-1 sm:flex-none"
          >
            {loading ? "Adding item..." : "Submit"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
