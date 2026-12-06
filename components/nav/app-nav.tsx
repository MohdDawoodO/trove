"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowLeftIcon, LogOutIcon, SearchIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { signOut } from "@/server/auth-client";
import { Button } from "@/components/ui/button";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import {
  ChangeNameDialog,
  ChangeNameDialogTrigger,
} from "@/components/profile/name-dialog";
import { useRouter } from "next/navigation";
import { useAtom } from "jotai";
import { searchState } from "@/lib/states";

export default function AppNav({
  image,
  name,
}: {
  image: string | null | undefined;
  name: string;
}) {
  const [open, setOpen] = useState(false);
  const [searchInput, setSearchInput] = useAtom(searchState);

  const router = useRouter();

  useEffect(() => {
    function resizeFn() {
      if (window.innerWidth >= 640) {
        setOpen(false);
      }
    }
    window.addEventListener("resize", () => resizeFn());
    return () => window.removeEventListener("resize", () => resizeFn());
  }, []);

  return (
    <header>
      <div className="mt-2 flex min-h-[8vh] items-center justify-center sm:mt-0 sm:min-h-[10vh]">
        <h2 className="text-center text-xl sm:text-2xl">
          Welcome back, <span className="text-primary font-bold">{name}!</span>
        </h2>
      </div>

      <nav className="bg-background relative z-10 flex items-center justify-between">
        {!open && (
          <h1 className="cursor-pointer text-xl font-bold sm:text-2xl">
            Trove
          </h1>
        )}

        <div
          className={cn(
            "flex w-full items-center justify-center gap-1.5",
            open && "flex",
          )}
        >
          {open && (
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                setOpen(false);
                setSearchInput("");
              }}
            >
              <ArrowLeftIcon />
            </Button>
          )}
          <InputGroup
            className={cn(
              "hidden w-full sm:flex sm:max-w-sm md:max-w-md lg:max-w-xl",
              open && "flex",
            )}
          >
            <InputGroupInput
              placeholder="Search your items."
              value={searchInput}
              onInput={(e) => setSearchInput(e.currentTarget.value)}
            />
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>
        </div>
        {!open && (
          <div className="flex items-center gap-3">
            <Button
              size="icon-sm"
              variant="ghost"
              className="sm:hidden"
              onClick={() => setOpen(true)}
            >
              <SearchIcon />
            </Button>
            <ChangeNameDialog name={name}>
              <DropdownMenu>
                <DropdownMenuTrigger className="cursor-pointer">
                  <Avatar>
                    <AvatarImage src={image!} />
                    <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="relative z-20 min-w-36"
                >
                  <ChangeNameDialogTrigger />
                  <DropdownMenuItem
                    variant="destructive"
                    className="group cursor-pointer duration-200"
                    onClick={async () =>
                      await signOut({
                        fetchOptions: { onSuccess: () => router.push("/") },
                      })
                    }
                  >
                    <LogOutIcon className="group-hover:scale-90" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ChangeNameDialog>
          </div>
        )}
      </nav>
    </header>
  );
}
