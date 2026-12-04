"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PropsWithChildren } from "react";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { signIn } from "@/server/auth-client";
import { useRouter } from "next/navigation";

export default function AuthDialog({
  children,
  secondary,
  className,
  onClick,
}: PropsWithChildren<{
  className?: string;
  secondary?: boolean;
  onClick?: () => void;
}>) {
  const router = useRouter();

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            className={className}
            variant={secondary ? "secondary" : "default"}
            onClick={onClick}
          >
            {children}
          </Button>
        }
      />
      <DialogContent className="gap-6">
        <DialogHeader>
          <DialogTitle className="text-base font-semibold">
            Access your wishlist.
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-2">
          <Button
            variant="outline"
            className="w-full gap-3 rounded-full p-4.5 text-sm"
            onClick={async () =>
              await signIn.social({
                provider: "google",
                fetchOptions: {
                  onSuccess: () => {
                    router.push("/app");
                  },
                },
              })
            }
          >
            <FcGoogle className="scale-120" /> Sign In with Google
          </Button>
          <Button
            variant="outline"
            className="w-full gap-3 rounded-full p-4.5 text-sm"
            onClick={async () =>
              await signIn.social({
                provider: "github",
                fetchOptions: {
                  onSuccess: () => {
                    router.push("/app");
                  },
                },
              })
            }
          >
            <FaGithub className="scale-120" />
            Sign In with Github
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
