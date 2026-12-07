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
import { DollarSignIcon, EditIcon } from "lucide-react";
import { Dropzone } from "@/components/ui/dropzone";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { useAction } from "next-safe-action/hooks";
import SuccessMessage from "@/components/ui/success-message";
import ErrorMessage from "@/components/ui/error-message";
import { upload } from "@imagekit/next";
import { imageKitSignature } from "@/lib/image-kit-signature";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";
import { EditItemSchema } from "@/types/edit-item-schema";
import { editItem } from "@/server/actions/edit-item";
import { currencies } from "@/lib/common-variables";

export default function EditItemDialog({
  currency,
  itemID,
  name,
  price,
  imageURL,
  sourceLink,
}: {
  currency: string;
  itemID: number;
  name: string;
  imageURL: string;
  sourceLink?: string;
  price: number;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();

  const selectedCurrency = currencies.find((a) => a.value === currency);

  const form = useForm({
    resolver: zodResolver(EditItemSchema),
    defaultValues: {
      name,
      imageURL,
      price,
      sourceLink: sourceLink || undefined,
      itemID,
    },
  });

  const { execute } = useAction(editItem, {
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

  async function onSubmit(values: z.infer<typeof EditItemSchema>) {
    setLoading(true);

    const { imageURL: editedImage, sourceLink, price, name } = values;

    if (imageURL !== editedImage) {
      const { signature, token, expire, publicKey } = await imageKitSignature();

      const result = await upload({
        expire,
        token,
        publicKey,
        signature,
        file: editedImage,
        fileName: name,
        onProgress: (e) => {
          setProgress((e.loaded * 100) / e.total);
        },
      });

      execute({
        name,
        price,
        sourceLink,
        imageID: result.fileId!,
        imageURL: result.url!,
        itemID,
      });
    }

    execute({
      name,
      price,
      sourceLink,
      imageURL,
      itemID,
    });
  }

  useEffect(() => {
    form.setValue("name", name);
    form.setValue("price", price);
    form.setValue("sourceLink", sourceLink);
    form.setValue("imageURL", imageURL);
  }, [name, price, sourceLink, imageURL, form]);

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
        render={
          <Button size="icon-sm" variant="outline">
            <EditIcon />
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-semibold">Edit your item.</DialogTitle>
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
              name="sourceLink"
              control={form.control}
              disabled={loading}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="item-price">Source Link</FieldLabel>
                  <Input
                    {...field}
                    value={field.value || ""}
                    onChange={field.onChange}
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
        <DialogFooter className="flex-row bg-[#141c16]">
          <DialogClose
            render={
              <Button
                variant="outline"
                disabled={loading}
                className="flex-1 sm:flex-none"
              >
                Close
              </Button>
            }
          />

          <Button
            type="submit"
            onClick={form.handleSubmit(onSubmit)}
            disabled={loading}
            className="flex-1 sm:flex-none"
          >
            {loading ? "Updating item..." : "Update"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
