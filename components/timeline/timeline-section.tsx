"use client";

import SavingsInputCard from "@/components/timeline/savings-input-card";
import { Card, CardContent } from "@/components/ui/card";
import TimelineCard from "@/components/timeline/timeline-card";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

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
}[];

export default function TimelineSection({
  currency,
  savings,
  timeline,
  totalPrice,
}: {
  currency: string;
  savings: number;
  timeline: TimelineType;
  totalPrice: number;
}) {
  const [timelineToShow, setTimelineToShow] = useState<TimelineType>([]);

  useEffect(() => {
    (async function setState() {
      setTimelineToShow(timeline.slice(0, 10));
    })();
  }, [timeline]);

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div>
        <div className="flex w-full justify-between">
          <h2 className="text-lg font-medium sm:text-xl">Savings Timeline</h2>
          {/*<p>das</p>*/}
        </div>
        <p className="text-muted-foreground text-sm">
          Track when your savings progress and see when you can get your
          wishlisted items.
        </p>
      </div>
      <div className="flex flex-col gap-12 md:flex-row-reverse md:gap-4">
        <SavingsInputCard
          monthlySavings={savings}
          totalPrice={totalPrice}
          currency={currency}
        />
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
            {timelineToShow.map((time) => (
              <TimelineCard
                key={time.item.id}
                currency={currency}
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
            {timeline.length > 10 && (
              <div className="mt-8 flex w-full items-center gap-4">
                <Separator className="flex-1" />
                <Button
                  className="w-fit self-center rounded-full font-semibold"
                  onClick={() => {
                    if (timelineToShow.length === timeline.length) {
                      setTimelineToShow(timeline.slice(0, 10));
                    } else {
                      setTimelineToShow(
                        timeline.slice(0, timelineToShow.length + 10),
                      );
                    }
                  }}
                >
                  {timelineToShow.length === timeline.length
                    ? "View less"
                    : "View more"}
                </Button>
                <Separator className="flex-1" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
