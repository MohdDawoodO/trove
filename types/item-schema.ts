import { z } from "zod";

export const ItemSchema = z.object({
  name: z
    .string()
    .min(3, {
      error: "Please enter the item name with at least 3 characters.",
    })
    .max(24, { error: "Item name can be no longer than 24 characters." }),
  userID: z.string(),
  price: z.coerce.number().min(1, { error: "Price of an item can't be zero" }),
  favorite: z.boolean(),
  imageURL: z.string({ error: "Please add an image." }),
  imageID: z.string().optional(),
  sourceLink: z.url().optional(),
});
