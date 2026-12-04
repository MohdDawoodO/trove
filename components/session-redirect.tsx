"use client";

import { useEffect } from "react";
import { redirect } from "next/navigation";
import { Session, User } from "better-auth";

export default function SessionRedirect({
  session,
}: {
  session: { session: Session; user: User } | null;
}) {
  useEffect(() => {
    if (!session) return;

    if (window.innerWidth > 640) {
      redirect("/app");
    }
  }, [session]);

  return null;
}
