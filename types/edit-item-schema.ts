import { number, z } from "zod";

export const EditItemSchema = z.object({
  itemID: number(),
  name: z
    .string()
    .min(3, {
      error: "Please enter the item name with at least 3 characters.",
    })
    .max(24, { error: "Item name can be no longer than 24 characters." }),
  price: z.coerce.number().min(1, { error: "Price of an item can't be zero" }),
  imageURL: z.string({ error: "Please add an image." }),
  imageID: z.string().optional(),
  sourceLink: z.url().optional().or(z.literal("")),
});
