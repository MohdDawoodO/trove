"use server";

import { createSafeActionClient } from "next-safe-action";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { users } from "@/server/schema";
import { z } from "zod";

const action = createSafeActionClient();

export const updateSavings = action
  .inputSchema(
    z.object({
      savings: z.number().min(1),
    }),
  )
  .action(async ({ parsedInput: { savings } }) => {
    try {
      const session = await auth();

      if (!session) return;

      const user = await db.query.users.findFirst({
        where: eq(users.id, session.user.id),
      });

      if (!user) return;

      await db.update(users).set({
        monthlySavings: savings,
      });
    } catch (err) {
      console.log(err);
      return;
    }
  });
