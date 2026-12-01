"use client";

import { Button } from "@/components/ui/button";
import { DownloadIcon, LogInIcon } from "lucide-react";
import AuthDialog from "@/components/auth/auth-dialog";
import { redirect } from "next/navigation";

export default function HomeNav({ loggedIn }: { loggedIn?: boolean }) {
  return (
    <nav className="flex items-center justify-between py-4">
      <h1 className="text-xl font-bold sm:text-2xl">Trove</h1>
      <ul className="flex gap-2">
        <li className="hidden sm:flex">
          <AuthDialog
            onClick={() => (loggedIn ? redirect("/app") : "")}
            className="group rounded-full sm:rounded-lg"
            secondary
          >
            Log In
            <LogInIcon className="duration-200 group-hover:translate-x-0.5 group-hover:scale-95" />
          </AuthDialog>
        </li>
        <li className="sm:hidden">
          <Button className="rounded-full sm:rounded-lg" size="sm">
            Download
            <DownloadIcon />
          </Button>
        </li>
      </ul>
    </nav>
  );
}
