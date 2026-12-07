"use client";

import ItemCard from "@/components/item/item-card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { useAtomValue } from "jotai";
import { searchState } from "@/lib/common-variables";
import FuzzySearch from "fuzzy-search";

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
  currency,
  wishlistedItems,
}: {
  currency: string;
  wishlistedItems: WishlistedItems;
}) {
  const searchInput = useAtomValue(searchState);
  const [searchedItems, setSearchedItems] = useState<WishlistedItems>([]);
  const [shownItemCount, setShownItemCount] = useState(10);

  useEffect(() => {
    const searcher = new FuzzySearch(wishlistedItems, ["name"], {
      caseSensitive: false,
    });

    const searchResult = searcher.search(searchInput);

    (async function setState() {
      setSearchedItems(searchResult);
    })();
  }, [searchInput, wishlistedItems]);

  return (
    <div className="flex flex-col gap-2 pb-24 sm:gap-2">
      {searchedItems.length ? (
        <>
          <h2 className="text-lg font-medium sm:text-xl">Your Wishlists!</h2>
          <div className="mobile:grid-cols-2 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
            {searchedItems.slice(0, shownItemCount).map((item) => (
              <ItemCard
                key={item.id}
                currency={currency}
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
        </>
      ) : (
        <div className="text-muted-foreground w-full text-center">
          <p>
            The item you searched for wasn&apos;t in the list. Try changing
            keywords.
          </p>
        </div>
      )}

      {searchedItems.length > 10 && (
        <div className="mt-8 flex w-full items-center gap-4">
          <Separator className="flex-1" />
          <Button
            className="w-fit self-center rounded-full font-semibold"
            onClick={() => {
              if (shownItemCount >= searchedItems.length) {
                setShownItemCount(10);
              } else {
                setShownItemCount(shownItemCount + 10);
              }
            }}
          >
            {shownItemCount >= searchedItems.length ? "View less" : "View more"}
          </Button>
          <Separator className="flex-1" />
        </div>
      )}
    </div>
  );
}
