"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function ExpenseTimelineCard({
  monthlySavings,
}: {
  monthlySavings: number;
}) {
  return (
    <Card className="flex-2">
      <CardContent
        className={cn(
          !monthlySavings &&
            "flex h-full items-center justify-center text-center",
        )}
      >
        {!monthlySavings ? (
          <p className="text-muted-foreground text-sm">
            Please add your monthly savings to view a timeline.
          </p>
        ) : (
          <p>so uh, u nub</p>
        )}
      </CardContent>
    </Card>
  );
}
