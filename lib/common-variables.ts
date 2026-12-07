import { atom } from "jotai";
import {
  DollarSignIcon,
  EuroIcon,
  IndianRupeeIcon,
  PoundSterlingIcon,
} from "lucide-react";

export const searchState = atom("");

export const currencies = [
  { currency: "USD", value: "usd", icon: DollarSignIcon },
  { currency: "INR", value: "inr", icon: IndianRupeeIcon },
  { currency: "EUR", value: "eur", icon: EuroIcon },
  { currency: "GBP", value: "gbp", icon: PoundSterlingIcon },
];
