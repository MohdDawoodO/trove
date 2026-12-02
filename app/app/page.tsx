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
import ExpenseInputCard from "@/components/expense/expense-input-card";
import ExpenseTimelineCard from "@/components/expense/expense-timeline-card";

export const instant = false;

type TimelineType = {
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
};

export default async function AppPage() {
  let moneySaved = 0;
  const timeline: TimelineType[] = [];

  const session = await auth();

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

  const savings = session.user.monthlySavings;

  const itemsToPurchase = wishlistedItems.filter((a) => !a.checked);

  const totalCost = itemsToPurchase
    .map((a) => a.price)
    .reduce((acc, price) => acc + price);

  const sortedItemsByPrice = itemsToPurchase.sort((a, b) => a.price - b.price);

  let sortedItems = sortedItemsByPrice.sort(
    (a, b) => Number(b.favorite) - Number(a.favorite),
  );

  const avgMonths = Math.floor(totalCost / savings) + 1;

  function timelineMaker() {
    for (let i = 1; i <= avgMonths; i++) {
      let purchasedItem: TimelineType;

      moneySaved = moneySaved + savings;
      const nextItem = sortedItems.find((a) => !a.checked);

      if (!nextItem) return;

      if (nextItem.price < moneySaved) {
        moneySaved = moneySaved - nextItem.price;

        sortedItems = sortedItems.map((a) => {
          if (a.id === nextItem.id) {
            return { ...a, checked: true };
          }
          return a;
        });

        purchasedItem = { month: i, item: nextItem };

        timeline.push(purchasedItem);
      }
    }
  }

  timelineMaker();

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
        />
      </div>
    );
  }

  return (
    <div className="flex-1">
      <ItemsGrid wishlistedItems={wishlistedItems} />
      <div className="flex flex-col gap-4 pb-12">
        <h2 className="text-lg font-medium sm:text-xl">Savings Timeline</h2>
        <div className="flex flex-col gap-4 sm:flex-row-reverse">
          <ExpenseInputCard monthlySavings={session.user.monthlySavings} />
          <ExpenseTimelineCard monthlySavings={session.user.monthlySavings} />
        </div>
      </div>

      <div className="pointer-events-none fixed top-0 left-1/2 h-full w-full max-w-7xl -translate-x-1/2">
        <AddItemDialog />
      </div>
    </div>
  );
}
