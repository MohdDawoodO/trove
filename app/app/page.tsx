import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import AddItemDialog from "@/components/item/add-item-dialog";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { items } from "@/server/schema";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import emptyBox from "@/public/media/empty box.json";
import { Button } from "@/components/ui/button";
import ItemsGrid from "@/components/item/items-grid";
import { headers } from "next/headers";
import TimelineSection from "@/components/timeline/timeline-section";

export const instant = false;

export default async function AppPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/");
  }

  const wishlistedItems = await db.query.items.findMany({
    where: eq(items.userID, session.user.id),
    columns: {
      userID: false,
      imageID: false,
    },
    orderBy: (items, { desc }) => [desc(items.id)],
  });

  if (!wishlistedItems.length) {
    return (
      <div className="relative mt-12 flex flex-1 flex-col items-center gap-8">
        <div className="flex w-full flex-col items-center justify-center gap-1">
          <DotLottieReact
            data={emptyBox}
            loop
            autoplay
            className="aspect-square w-full max-w-sm"
          />
          <p className="text-muted-foreground">Your wishlist is empty.</p>
        </div>
        <AddItemDialog
          render={<Button className="w-full max-w-md">Add an Item</Button>}
          currency={session.user.currency!}
        />
      </div>
    );
  }

  const checkedItems = wishlistedItems
    .filter((item) => item.checked)
    .sort((a, b) => Number(b.favorite) - Number(a.favorite));

  const uncheckedItems = wishlistedItems
    .filter((item) => !item.checked)
    .sort((a, b) => Number(b.favorite) - Number(a.favorite));

  const itemsToDisplay = [...uncheckedItems, ...checkedItems];

  let timeline: {
    month: number;
    item: {
      id: number;
      name: string;
      price: number;
      favorite: boolean;
      imageURL: string;
      sourceLink: string | null;
      checked: boolean;
    };
  }[] = [];

  let lastPurchasedMonth = 0;

  const savings = session.user.monthlySavings || 0;

  const itemsToPurchase = wishlistedItems.filter((a) => !a.checked);

  const sortedItems = itemsToPurchase
    .sort((a, b) => a.price - b.price)
    .sort((a, b) => Number(b.favorite) - Number(a.favorite));

  function timelineMaker() {
    if (!savings) return;

    timeline = sortedItems.map((item) => {
      const itemCosting = item.price;

      const timeTaken = itemCosting / savings;
      lastPurchasedMonth = lastPurchasedMonth + timeTaken;

      return { month: Math.ceil(lastPurchasedMonth), item };
    });
  }

  timelineMaker();

  const totalPrice = sortedItems
    .map((item) => item.price)
    .reduce((acc, price) => acc + price);

  return (
    <div className="flex-1">
      <ItemsGrid
        wishlistedItems={itemsToDisplay}
        currency={session.user.currency!}
      />
      <TimelineSection
        currency={session.user.currency!}
        timeline={timeline}
        savings={savings}
        totalPrice={totalPrice}
      />

      <div className="pointer-events-none fixed top-0 left-1/2 h-full w-full max-w-7xl -translate-x-1/2">
        <AddItemDialog currency={session.user.currency!} />
      </div>
    </div>
  );
}
