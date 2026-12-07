"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DollarSignIcon,
  HeartIcon,
  SquareArrowUpRightExitIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";
import { addToFavoriteHandler } from "@/server/actions/add-to-favorite-handler";
import { Checkbox } from "@/components/ui/checkbox";
import { checkItemHandler } from "@/server/actions/check-item-handler";
import { currencies } from "@/lib/common-variables";

const months = [
  { number: 1, name: "January" },
  { number: 2, name: "February" },
  { number: 3, name: "March" },
  { number: 4, name: "April" },
  { number: 5, name: "May" },
  { number: 6, name: "June" },
  { number: 7, name: "July" },
  { number: 8, name: "August" },
  { number: 9, name: "September" },
  { number: 10, name: "October" },
  { number: 11, name: "November" },
  { number: 12, name: "December" },
];

export default function TimelineCard({
  currency,
  month,
  price,
  image,
  name,
  favorite,
  checked: purchased,
  id,
  sourceLink,
}: {
  currency: string;
  id: number;
  sourceLink: string | null;
  favorite: boolean;
  checked: boolean;
  name: string;
  image: string;
  month: number;
  price: number;
}) {
  const [liked, setLiked] = useState(favorite);
  const [checked, setChecked] = useState(purchased);

  const selectedCurrency = currencies.find((a) => a.value === currency);

  const monthName = months.filter(
    (a) => a.number === (month % 12 === 0 ? 12 : month % 12),
  )[0].name;

  const year = Math.floor(
    new Date().getFullYear() + (new Date().getMonth() + month) / 12,
  );

  const date = monthName + " " + year;

  useEffect(() => {
    (async function setState() {
      setLiked(favorite);
      setChecked(purchased);
    })();
  }, [favorite, purchased]);

  return (
    <Card className="relative">
      <CardContent>
        <div className="flex w-full flex-col gap-3">
          <div className="flex w-full items-center justify-between">
            <p className="text-muted-foreground text-sm">
              Month {month} • {date}
            </p>
            <Button className="h-6 w-6" size="icon-sm" variant="outline">
              <Checkbox
                checked={checked}
                onCheckedChange={async (e) => {
                  setChecked(e);
                  await checkItemHandler(id);
                }}
              />
            </Button>
          </div>
          <div className="flex items-stretch gap-4">
            <Image
              src={image}
              alt={name}
              width={100}
              height={100}
              loading="eager"
              className="aspect-square rounded-md object-cover"
            />
            <div className="flex flex-1 justify-between">
              <div className="flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <h2 className="text-base font-semibold">{name}</h2>
                  <Badge variant="secondary" className="gap-0">
                    {selectedCurrency ? (
                      <selectedCurrency.icon size={12} />
                    ) : (
                      <DollarSignIcon size={12} />
                    )}
                    {price.toLocaleString()}
                  </Badge>
                </div>
                {sourceLink && (
                  <Link
                    target="_blank"
                    href={sourceLink}
                    className="text-muted-foreground flex items-center gap-2 hover:underline"
                  >
                    Shop this item <SquareArrowUpRightExitIcon size={16} />
                  </Link>
                )}
              </div>
              <Button
                className="self-end rounded-full"
                size="icon-sm"
                variant={liked ? "secondary" : "outline"}
                onClick={async () => {
                  setLiked(!liked);
                  await addToFavoriteHandler(id);
                }}
              >
                <HeartIcon
                  className={cn("text-primary", liked && "fill-primary")}
                />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
