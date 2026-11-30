"use client";

import { UploadIcon, XIcon } from "lucide-react";
import { Card, CardContent } from "./card";
import { ChangeEvent, Dispatch, SetStateAction, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export function Dropzone({
  value,
  maxFileSize,
  onChange: setValue,
  onError: setError,
  className,
}: {
  value?: string | undefined;
  maxFileSize: number;
  onChange?: Dispatch<SetStateAction<string | undefined>> | undefined;
  onError?: Dispatch<SetStateAction<string>> | undefined;
  className?: string;
}) {
  const [currentFileURL, setCurrentFileURL] = useState(value ?? "");

  const setFileStatus = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;

    for (const file of e.target.files) {
      const fileSize = file.size / (1024 * 1024);

      if (fileSize > maxFileSize) {
        if (setError) setError(`Max file size is ${maxFileSize} MB`);
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.addEventListener("load", () => {
        if (setValue) {
          setValue(reader.result as string);
        }
        setCurrentFileURL(reader.result as string);
      });

      if (setError) setError("");
    }

    e.target.value = null!;
  };

  return (
    <Card className={cn(className)}>
      <CardContent>
        <div
          className={cn(
            "text-muted-foreground relative flex flex-col items-center justify-center gap-2 rounded-md p-4",
            currentFileURL
              ? "aspect-square"
              : "aspect-video border-2 border-dashed",
          )}
        >
          {!currentFileURL && (
            <>
              <input
                type="file"
                accept="image/*"
                className="absolute top-0 left-0 h-full w-full cursor-pointer opacity-0"
                onChange={setFileStatus}
              />
              <UploadIcon className="h-10 w-10" />
              <p className="text-xs md:text-sm">
                Max File Size: {maxFileSize} MB
              </p>
            </>
          )}
          {currentFileURL && (
            <>
              <FileDisplay currentFileURL={currentFileURL} />
              <Button
                size={"icon"}
                onClick={() => {
                  setCurrentFileURL("");
                  if (setValue) setValue(undefined);
                }}
                variant={"secondary"}
                className="bg-primary/75 hover:bg-primary/50 absolute -top-1 -right-1 h-5 w-5 cursor-pointer rounded-full text-white"
              >
                <XIcon size={12} className="scale-90" />
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function FileDisplay({ currentFileURL }: { currentFileURL: string }) {
  return (
    <Image
      src={currentFileURL}
      alt="image"
      width={400}
      height={400}
      className="absolute top-0 left-0 aspect-square w-full rounded-md object-cover"
    />
  );
}
