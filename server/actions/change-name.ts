"use server";

import { createSafeActionClient } from "next-safe-action";
import { ChangeNameSchema } from "@/types/change-name-schema";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { users } from "@/server/schema";

const action = createSafeActionClient();

export const changeName = action
  .inputSchema(ChangeNameSchema)
  .action(async ({ parsedInput: { name } }) => {
    try {
      const session = await auth();

      if (!session) return { error: "Sign in to perform this action." };

      const user = await db.query.users.findFirst({
        where: eq(users.id, session.user.id),
      });

      if (!user) return { error: "User does not exist" };

      await db.update(users).set({ name }).where(eq(users.id, session.user.id));

      return { success: "Name Updated!" };
    } catch (err) {
      console.log(err);
      return { error: "Something went wrong!" };
    }
  });
