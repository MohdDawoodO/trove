"use client";

import ItemCard from "@/components/item/item-card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";

type WishlistedItems = {
  id: number;
  name: string;
  price: number;
  favorite: boolean;
  imageURL: string;
  sourceLink: string | null;
  checked: boolean;
}[];

export default function ItemsGrid({
  wishlistedItems,
}: {
  wishlistedItems: WishlistedItems;
}) {
  const [itemsToShow, setItemsToShow] = useState<WishlistedItems>([]);

  useEffect(() => {
    (async function setState() {
      setItemsToShow(wishlistedItems.slice(0, 10));
    })();
  }, [wishlistedItems]);

  return (
    <div className="flex flex-col gap-2 pb-24 sm:gap-2">
      <h2 className="text-lg font-medium sm:text-xl">Your Wishlists!</h2>
      <div className="mobile:grid-cols-2 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
        {itemsToShow.map((item) => (
          <ItemCard
            key={item.id}
            id={item.id}
            favorite={item.favorite}
            itemName={item.name}
            price={item.price}
            image={item.imageURL}
            sourceLink={item.sourceLink}
            checked={item.checked}
          />
        ))}
      </div>

      {wishlistedItems.length > 10 && (
        <div className="mt-8 flex w-full items-center gap-4">
          <Separator className="flex-1" />
          <Button
            className="w-fit self-center rounded-full font-semibold"
            onClick={() => {
              if (itemsToShow.length === wishlistedItems.length) {
                setItemsToShow(wishlistedItems.slice(0, 10));
              } else {
                setItemsToShow(
                  wishlistedItems.slice(0, itemsToShow.length + 10),
                );
              }
            }}
          >
            {itemsToShow.length === wishlistedItems.length
              ? "View less"
              : "View more"}
          </Button>
          <Separator className="flex-1" />
        </div>
      )}
    </div>
  );
}
