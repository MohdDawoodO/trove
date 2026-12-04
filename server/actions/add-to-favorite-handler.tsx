"use server";

import { auth } from "@/server/auth";
import { db } from "@/server";
import { and, eq } from "drizzle-orm";
import { items, user } from "@/server/schema";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export async function addToFavoriteHandler(itemID: number) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) return;

    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, session.user.id),
    });

    if (!dbUser) return;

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
