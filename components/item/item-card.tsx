"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export default function ItemCard({
  itemName,
  image,
  sourceLink,
}: {
  itemName: string;
  image: string;
  sourceLink: string | undefined | null;
}) {
  return (
    <Card className="flex-1 gap-2 py-3 duration-200 hover:scale-102">
      <Image
        src={image}
        alt="illustration"
        width={400}
        height={400}
        loading="eager"
        className="pointer-events-none aspect-square w-full object-cover"
      />
      <div className="flex flex-col gap-2">
        <CardHeader className="px-2">
          <CardTitle className="text-sm font-bold">{itemName}</CardTitle>
          <CardDescription className="line-clamp-1 text-sm">
            {sourceLink}
          </CardDescription>
        </CardHeader>
      </div>
    </Card>
  );
}
