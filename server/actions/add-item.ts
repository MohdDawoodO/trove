"use server";

import { createSafeActionClient } from "next-safe-action";
import { ItemSchema } from "@/types/item-schema";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { items, user } from "@/server/schema";
import { deleteImage } from "@/server/actions/delete-image";
import { headers } from "next/headers";

const action = createSafeActionClient();

export const addItem = action
  .inputSchema(ItemSchema)
  .action(
    async ({
      parsedInput: { name, favorite, price, imageID, imageURL, sourceLink },
    }) => {
      try {
        if (!name || !price || !imageID || !imageURL) {
          return { error: "Invalid Request" };
        }

        const session = await auth.api.getSession({
          headers: await headers(),
        });

        if (!session) {
          await deleteImage(imageID);
          return { error: "Sign in to perform this action." };
        }

        const dbUser = await db.query.user.findFirst({
          where: eq(user.id, session.user.id),
        });

        if (!dbUser) {
          await deleteImage(imageID);
          return { error: "User not found" };
        }

        await db.insert(items).values({
          name,
          imageURL,
          imageID,
          price,
          favorite,
          sourceLink,
          userID: session.user.id,
        });

        return { success: "Item added!" };
      } catch (err) {
        console.log(err);
      }
      return { error: "Something went wrong" };
    },
  );
