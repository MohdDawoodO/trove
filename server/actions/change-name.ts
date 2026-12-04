"use server";

import { createSafeActionClient } from "next-safe-action";
import { ChangeNameSchema } from "@/types/change-name-schema";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { user } from "@/server/schema";
import { headers } from "next/headers";

const action = createSafeActionClient();

export const changeName = action
  .inputSchema(ChangeNameSchema)
  .action(async ({ parsedInput: { name } }) => {
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });

      if (!session) return { error: "Sign in to perform this action." };

      const dbUser = await db.query.user.findFirst({
        where: eq(user.id, session.user.id),
      });

      if (!dbUser) return { error: "User does not exist" };

      await db.update(user).set({ name }).where(eq(user.id, session.user.id));

      return { success: "Name Updated!" };
    } catch (err) {
      console.log(err);
      return { error: "Something went wrong!" };
    }
  });
