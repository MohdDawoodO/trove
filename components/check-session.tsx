"use client";

import { signOut } from "@/server/auth-client";
import { useRouter } from "next/navigation";

export default function HandleSignOut({ userExists }: { userExists: boolean }) {
  const router = useRouter();

  if (!userExists)
    (async function signOutHandler() {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/");
          },
        },
      });
    })();
  return null;
}
