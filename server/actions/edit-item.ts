"use server";

import { createSafeActionClient } from "next-safe-action";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { items, user } from "@/server/schema";
import { deleteImage } from "@/server/actions/delete-image";
import { EditItemSchema } from "@/types/edit-item-schema";
import { headers } from "next/headers";

const action = createSafeActionClient();

export const editItem = action
  .inputSchema(EditItemSchema)
  .action(
    async ({
      parsedInput: { name, itemID, price, imageID, imageURL, sourceLink },
    }) => {
      try {
        if (!name || !price || !imageURL) {
          return { error: "Invalid Request." };
        }

        const session = await auth.api.getSession({
          headers: await headers(),
        });

        if (!session) {
          return { error: "Sign in to perform this action." };
        }

        const dbUser = await db.query.user.findFirst({
          where: eq(user.id, session.user.id),
        });

        if (!dbUser) {
          return { error: "User not found" };
        }

        const item = await db.query.items.findFirst({
          where: eq(items.id, itemID),
          columns: { id: true, imageURL: true, imageID: true },
        });

        if (!item) {
          return { error: "Item not found." };
        }

        if (item.imageURL !== imageURL && imageID && item.imageID !== imageID) {
          await deleteImage(item.imageID);

          await db
            .update(items)
            .set({
              name,
              imageURL,
              imageID,
              price,
              sourceLink,
              userID: session.user.id,
            })
            .where(eq(items.id, itemID));

          return { success: "Item Updated!" };
        }

        await db
          .update(items)
          .set({
            name,
            price,
            sourceLink,
            userID: session.user.id,
          })
          .where(eq(items.id, itemID));

        return { success: "Item Updated!" };
      } catch (err) {
        console.log(err);
      }
      return { error: "Something went wrong." };
    },
  );
