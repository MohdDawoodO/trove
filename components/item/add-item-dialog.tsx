"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

export default function AddItemDialog() {
  return (
    <Dialog>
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
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
