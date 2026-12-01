"use server";

import { createSafeActionClient } from "next-safe-action";
import { ItemSchema } from "@/types/item-schema";

const action = createSafeActionClient();

export const addItem = action
  .inputSchema(ItemSchema)
  .action(
    async ({
      parsedInput: {
        name,
        userID,
        favorite,
        price,
        imageID,
        imageURL,
        sourceLink,
      },
    }) => {
      try {
        return { success: "Item added" };
      } catch (err) {
        console.log(err);
      }
      return { error: "Something went wrong" };
    },
  );
