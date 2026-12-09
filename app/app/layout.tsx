import { PropsWithChildren } from "react";
import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import AppNav from "@/components/nav/app-nav";
import { headers } from "next/headers";
import { Toaster } from "@/components/ui/toast";

export default async function AppLayout({ children }: PropsWithChildren) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/");

  return (
    <div className="flex min-h-screen flex-col gap-8">
      <AppNav
        image={session.user.image}
        name={session.user.name}
        currency={session.user.currency}
      />
      {children}
      <Toaster />
    </div>
  );
}
