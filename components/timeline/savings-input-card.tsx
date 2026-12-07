"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DollarSignIcon, LoaderIcon, SaveIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useEffect, useState } from "react";
import { useAction } from "next-safe-action/hooks";
import { updateSavings } from "@/server/actions/update-savings";
import { Separator } from "@/components/ui/separator";
import { currencies } from "@/lib/common-variables";

export default function SavingsInputCard({
  currency,
  monthlySavings,
  totalPrice,
}: {
  currency: string;
  monthlySavings: number;
  totalPrice: number;
}) {
  const [savings, setSavings] = useState(monthlySavings);
  const [inputValue, setInputValue] = useState(String(savings));

  const selectedCurrency = currencies.find((a) => a.value === currency);

  useEffect(() => {
    (async function setState() {
      setInputValue(String(monthlySavings));
    })();
  }, [monthlySavings]);

  const { execute, status } = useAction(updateSavings);

  return (
    <Card className="h-fit flex-1">
      <CardHeader>
        <CardTitle>Monthly Savings</CardTitle>
        <CardDescription>
          Enter how much you save each month to track your timeline.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();

            if (status === "executing" || savings <= 0) return;
            execute({ savings });
          }}
        >
          <InputGroup>
            <InputGroupInput
              type="number"
              className="[&::-webkit-inner-spin-button]:appearance-none"
              min={0}
              placeholder="0"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setSavings(Number(e.target.value));
              }}
            />
            <InputGroupButton size="icon-sm" type="submit">
              {status === "executing" ? (
                <LoaderIcon className="animate-spin" />
              ) : (
                <SaveIcon className="text-muted-foreground" />
              )}
            </InputGroupButton>
            <InputGroupAddon>
              {selectedCurrency ? (
                <selectedCurrency.icon />
              ) : (
                <DollarSignIcon />
              )}
            </InputGroupAddon>
          </InputGroup>
        </form>
        <Separator />
        <div className="text-muted-foreground flex justify-between">
          <h2>Total wishlist value</h2>
          <p className="flex items-center">
            {selectedCurrency ? (
              <selectedCurrency.icon size={14} />
            ) : (
              <DollarSignIcon />
            )}
            {totalPrice.toLocaleString()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
