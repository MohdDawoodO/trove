import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import AddItemDialog from "@/components/item/add-item-dialog";
import { db } from "@/server";
import { eq } from "drizzle-orm";
import { items } from "@/server/schema";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import emptyBox from "@/public/media/empty box.json";
import { Button } from "@/components/ui/button";

export const instant = false;

export default async function AppPage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  const wishlistedItems = await db.query.items.findMany({
    where: eq(items.userID, session.user.id),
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

  return (
    <div className="relative flex-1">
      items <AddItemDialog />
    </div>
  );
}
