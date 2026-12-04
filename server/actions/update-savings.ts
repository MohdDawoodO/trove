"use server";

import { createSafeActionClient } from "next-safe-action";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { user } from "@/server/schema";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

const action = createSafeActionClient();

export const updateSavings = action
  .inputSchema(
    z.object({
      savings: z.number(),
    }),
  )
  .action(async ({ parsedInput: { savings } }) => {
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });

      if (!session) return;

      const dbUser = await db.query.user.findFirst({
        where: eq(user.id, session.user.id),
      });

      if (!dbUser) return;

      await db
        .update(user)
        .set({
          monthlySavings: savings,
        })
        .where(eq(user.id, session.user.id));

      revalidatePath("/app");
    } catch (err) {
      console.log(err);
      return;
    }
  });
