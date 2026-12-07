"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DollarSignIcon,
  HeartIcon,
  SquareArrowUpRightExitIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { addToFavoriteHandler } from "@/server/actions/add-to-favorite-handler";
import EditItemDialog from "@/components/item/edit-item-dialog";
import DeleteItemDialog from "@/components/item/delete-item-dialog";
import { ButtonGroup } from "@/components/ui/button-group";
import { Checkbox } from "@/components/ui/checkbox";
import { checkItemHandler } from "@/server/actions/check-item-handler";
import { currencies } from "@/lib/common-variables";

export default function ItemCard({
  id,
  favorite,
  itemName,
  image,
  sourceLink,
  price,
  checked: purchased,
  currency,
}: {
  id: number;
  currency: string;
  favorite: boolean;
  price: number;
  itemName: string;
  image: string;
  checked: boolean;
  sourceLink: string | undefined | null;
}) {
  const [liked, setLiked] = useState(favorite);
  const [checked, setChecked] = useState(purchased);

  const selectedCurrency = currencies.find((a) => a.value === currency);

  useEffect(() => {
    (async function setState() {
      setLiked(favorite);
      setChecked(purchased);
    })();
  }, [favorite, purchased]);

  return (
    <Card
      className={cn(
        "flex-1 gap-2 pt-0 pb-3 duration-200 hover:scale-102",
        checked && "grayscale-100",
      )}
    >
      <div className="relative">
        <Image
          src={image}
          alt={itemName}
          width={400}
          height={400}
          loading="eager"
          className="pointer-events-none aspect-square w-full object-cover"
        />
        <Badge
          className={cn(
            "absolute bottom-1.25 left-1 gap-0",
            checked && "line-through",
          )}
        >
          {selectedCurrency ? (
            <selectedCurrency.icon size={12} />
          ) : (
            <DollarSignIcon size={12} />
          )}
          {price.toLocaleString()}
        </Badge>
        <Button
          className="absolute top-1.25 left-1 h-7 w-7"
          size="icon-sm"
          variant="outline"
        >
          <Checkbox
            checked={checked}
            onCheckedChange={async (e) => {
              setChecked(e);
              await checkItemHandler(id);
            }}
          />
        </Button>
        <ButtonGroup className="absolute top-1.25 right-1">
          <EditItemDialog
            itemID={id}
            price={price}
            sourceLink={sourceLink!}
            name={itemName}
            imageURL={image}
            currency={currency}
          />
          <DeleteItemDialog itemID={id} />
        </ButtonGroup>
        <Button
          className="absolute right-1 bottom-1.25 rounded-full"
          size="icon-sm"
          variant="outline"
          onClick={async () => {
            setLiked(!liked);
            await addToFavoriteHandler(id);
          }}
        >
          <HeartIcon
            className={cn(
              "fill-background duration-200",
              liked && "text-primary fill-primary",
            )}
          />
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        <CardHeader className="px-2">
          <CardTitle
            className={cn("text-sm font-bold", checked && "line-through")}
          >
            {itemName}
          </CardTitle>
          {sourceLink && (
            <CardDescription
              className={cn("line-clamp-1 text-sm", checked && "line-through")}
            >
              <Link
                target="_blank"
                href={sourceLink}
                className="text-muted-foreground flex items-center gap-2 text-xs hover:underline"
              >
                Shop this item <SquareArrowUpRightExitIcon size={12} />
              </Link>
            </CardDescription>
          )}
        </CardHeader>
      </div>
    </Card>
  );
}
