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
import { HeartIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { addToFavoriteHandler } from "@/server/actions/add-to-favorite-handler";
import EditItemDialog from "@/components/item/edit-item-dialog";
import DeleteItemDialog from "@/components/item/delete-item-dialog";
import { ButtonGroup } from "@/components/ui/button-group";

export default function ItemCard({
  id,
  favorite,
  itemName,
  image,
  sourceLink,
  price,
}: {
  id: number;
  favorite: boolean;
  price: number;
  itemName: string;
  image: string;
  sourceLink: string | undefined | null;
}) {
  const [liked, setLiked] = useState(favorite);

  return (
    <Card className="flex-1 gap-2 pt-0 pb-3 duration-200 hover:scale-102">
      <div className="relative">
        <Image
          src={image}
          alt="illustration"
          width={400}
          height={400}
          loading="eager"
          className="pointer-events-none aspect-square w-full object-cover"
        />
        <Badge className="absolute bottom-1.25 left-1">${price}</Badge>
        <ButtonGroup className="absolute top-1.25 right-1">
          <EditItemDialog
            itemID={id}
            price={price}
            sourceLink={sourceLink!}
            name={itemName}
            imageURL={image}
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
          <CardTitle className="text-sm font-bold">{itemName}</CardTitle>
          {sourceLink && (
            <CardDescription className="line-clamp-1 text-sm">
              <Link
                href={sourceLink}
                className="hover:underline"
                target="_blank"
              >
                {sourceLink}
              </Link>
            </CardDescription>
          )}
        </CardHeader>
      </div>
    </Card>
  );
}
