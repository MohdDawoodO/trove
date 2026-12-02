"use server";

import { auth } from "@/server/auth";
import { db } from "@/server";
import { and, eq } from "drizzle-orm";
import { items, users } from "@/server/schema";
import { revalidatePath } from "next/cache";

export async function addToFavoriteHandler(itemID: number) {
  try {
    const session = await auth();

    if (!session) return;

    const user = await db.query.users.findFirst({
      where: eq(users.id, session.user.id),
    });

    if (!user) return;

    const item = await db.query.items.findFirst({
      where: and(eq(items.id, itemID), eq(items.userID, session.user.id)),
      columns: { favorite: true },
    });

    if (!item) return;

    const liked = item.favorite;

    await db
      .update(items)
      .set({ favorite: !liked })
      .where(eq(items.id, itemID));

    revalidatePath("/app");
  } catch (err) {
    console.log(err);
    return;
  }
}
