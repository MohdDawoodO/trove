"use server";

import { createSafeActionClient } from "next-safe-action";
import { ItemSchema } from "@/types/item-schema";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { items, users } from "@/server/schema";
import { ImageKit } from "@imagekit/nodejs";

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

        const session = await auth();

        if (!session) {
          await deleteImage(imageID);
          return { error: "Sign in to perform this action." };
        }

        const user = await db.query.users.findFirst({
          where: eq(users.id, session.user.id),
        });

        if (!user) {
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

async function deleteImage(imageID: string) {
  const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  });

  await client.files.delete(imageID!);
}
