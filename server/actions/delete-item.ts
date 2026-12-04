"use server";

import { auth } from "@/server/auth";
import { db } from "@/server";
import { and, eq } from "drizzle-orm";
import { items, user } from "@/server/schema";
import { createSafeActionClient } from "next-safe-action";
import { z } from "zod";
import { deleteImage } from "@/server/actions/delete-image";
import { headers } from "next/headers";

const action = createSafeActionClient();

export const deleteItem = action
  .inputSchema(z.object({ itemID: z.number() }))
  .action(async ({ parsedInput: { itemID } }) => {
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });

      if (!session) return { error: "Sign in to perform this action." };

      const dbUser = await db.query.user.findFirst({
        where: eq(user.id, session.user.id),
      });

      if (!dbUser) return { error: "User not found." };

      const item = await db.query.items.findFirst({
        where: and(eq(items.id, itemID), eq(items.userID, session.user.id)),
        columns: { id: true, imageID: true },
      });

      if (!item) return { error: "Item not found." };

      await db.delete(items).where(eq(items.id, itemID));
      await deleteImage(item.imageID);

      return { success: "Item Deleted" };
    } catch (err) {
      console.log(err);
      return { error: "Something went wrong." };
    }
  });
