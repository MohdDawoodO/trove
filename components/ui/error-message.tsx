import { AlertCircleIcon } from "lucide-react";

import { Alert, AlertTitle } from "@/components/ui/alert";
import { PropsWithChildren } from "react";

export default function ErrorMessage({ children }: PropsWithChildren) {
  return (
    <Alert className="text-destructive">
      <AlertCircleIcon className="stroke-destructive" />
      <AlertTitle>{children}</AlertTitle>
    </Alert>
  );
}
