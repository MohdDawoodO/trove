"use server";

import { auth } from "@/server/auth";
import { headers } from "next/headers";
import { db } from "@/server";
import { items, user } from "@/server/schema";
import { and, eq } from "drizzle-orm";
import axios from "axios";

export default async function changeCurrency(
  currency: "usd" | "inr" | "eur" | "gbp",
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) return;

    if (session.user.currency === currency) return;

    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, session.user.id),
    });

    if (!dbUser) return;

    const result = await axios.get(
      `https://api.frankfurter.dev/v2/rates?base=${dbUser.currency}&quotes=${currency}`,
    );

    const conversationRate: number = result.data[0].rate;

    if (!conversationRate) return;

    if (currency === "inr") {
      const convertedSavings = Math.round(
        dbUser.monthlySavings * conversationRate,
      );

      await db
        .update(user)
        .set({ currency, monthlySavings: convertedSavings })
        .where(eq(user.id, session.user.id));
    } else {
      const convertedSavings = Number(
        (dbUser.monthlySavings * conversationRate).toFixed(2),
      );

      await db
        .update(user)
        .set({ currency, monthlySavings: convertedSavings })
        .where(eq(user.id, session.user.id));
    }

    const userItems = await db.query.items.findMany({
      where: eq(items.userID, session.user.id),
    });

    if (!userItems.length) return;

    userItems.map(async (item) => {
      if (currency === "inr") {
        const convertedPrice = Math.round(item.price * conversationRate);
        await db
          .update(items)
          .set({ price: convertedPrice })
          .where(and(eq(items.userID, session.user.id), eq(items.id, item.id)));

        return;
      }

      const convertedPrice = Number((item.price * conversationRate).toFixed(2));

      await db
        .update(items)
        .set({ price: convertedPrice })
        .where(and(eq(items.userID, session.user.id), eq(items.id, item.id)));

      return;
    });
  } catch (err) {
    console.log(err);
    return;
  }
}
