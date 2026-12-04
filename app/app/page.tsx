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
import SavingsInputCard from "@/components/expense/savings-input-card";
import TimelineCard from "@/components/expense/timeline-card";
import { Card, CardContent } from "@/components/ui/card";
import { headers } from "next/headers";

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
        />
      </div>
    );
  }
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
      <ItemsGrid wishlistedItems={wishlistedItems} />
      <div className="flex flex-col gap-6 pb-12">
        <div>
          <h2 className="text-lg font-medium sm:text-xl">Savings Timeline</h2>
          <p className="text-muted-foreground text-sm">
            Track when your savings progress and see when you can get your
            wishlisted items.
          </p>
        </div>
        <div className="flex flex-col gap-12 md:flex-row-reverse md:gap-4">
          <SavingsInputCard monthlySavings={savings} />
          {!savings ? (
            <Card className="flex-2">
              <CardContent className="flex h-full items-center justify-center text-center">
                <p className="text-muted-foreground text-sm">
                  Please add your monthly savings to view a timeline.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-2 flex-col gap-4">
              {timeline.map((time) => (
                <TimelineCard
                  key={time.item.id}
                  month={time.month}
                  price={time.item.price}
                  image={time.item.imageURL}
                  name={time.item.name}
                  favorite={time.item.favorite}
                  id={time.item.id}
                  sourceLink={time.item.sourceLink}
                  checked={time.item.checked}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="pointer-events-none fixed top-0 left-1/2 h-full w-full max-w-7xl -translate-x-1/2">
        <AddItemDialog />
      </div>
    </div>
  );
}
