"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowLeftIcon, LogOutIcon, SearchIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChangeNameDialog,
  ChangeNameDialogTrigger,
} from "@/components/profile/name-dialog";

export default function AppNav({
  image,
  name,
}: {
  image: string;
  name: string;
}) {
  const [open, setOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");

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
      <nav className="bg-background relative z-10 flex items-center justify-between p-4 2xl:px-0">
        {!open && (
          <Link href="/app">
            <h1 className="cursor-pointer text-xl font-bold hover:opacity-90 sm:text-2xl">
              Trove
            </h1>
          </Link>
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
                    <AvatarImage src={image} />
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
                    onClick={() => signOut()}
                  >
                    <LogOutIcon className="group-hover:scale-90" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ChangeNameDialog>
          </div>
        )}
      </nav>

      <AnimatePresence mode="popLayout">
        {!searchInput && (
          <motion.div
            initial={{ opacity: 0, y: "-100px" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100px" }}
            transition={{ duration: 0.2 }}

            className="flex min-h-[10vh] items-center justify-center"
          >
            <h2 className="text-center text-xl sm:text-2xl">
              Welcome back,{" "}
              <span className="text-primary font-bold">{name}!</span>
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
