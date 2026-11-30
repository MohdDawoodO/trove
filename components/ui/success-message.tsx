import { CheckCircle2Icon } from "lucide-react";

import { Alert, AlertTitle } from "@/components/ui/alert";
import { PropsWithChildren } from "react";

export default function SuccessMessage({ children }: PropsWithChildren) {
  return (
    <Alert className="text-primary">
      <CheckCircle2Icon className="stroke-primary" />
      <AlertTitle>{children}</AlertTitle>
    </Alert>
  );
}
