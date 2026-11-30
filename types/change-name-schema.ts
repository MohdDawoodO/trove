import { z } from "zod";

export const ChangeNameSchema = z.object({
  name: z
    .string()
    .min(3, { error: "Name cannot be shorter than 3 characters." })
    .max(24, { error: "Name can be no more than 20 characters." }),
});
